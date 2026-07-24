import { BUSINESS_IDEA_LOOKUP_COLUMNS } from "../constants/business-idea.constants.js";

const BUSINESS_IDEA_SELECT_FIELDS = `
  business_ideas.id,
  business_ideas.user_id,
  business_ideas.canvas_id,
  canvas.name AS canvas_type_name,
  business_ideas.original_idea,
  business_ideas.ai_enhanced_idea,
  business_ideas.selected_idea,
  business_ideas.selection_type,
  business_ideas.generation_status,
  business_ideas.created_at,
  business_ideas.updated_at
`;

const findBusinessIdeasByAttribute = ({
  attribute,
  paginated = false,
  single = false,
}) => {
  const column = BUSINESS_IDEA_LOOKUP_COLUMNS[attribute];

  if (!column) {
    throw new Error("Invalid business-idea lookup attribute");
  }

  const orderAndPaginationClause = single
    ? "LIMIT 1"
    : `ORDER BY business_ideas.created_at DESC
    ${paginated ? "LIMIT ? OFFSET ?" : ""}`;

  return `
    SELECT ${BUSINESS_IDEA_SELECT_FIELDS}
    FROM business_ideas
    INNER JOIN canvas ON canvas.id = business_ideas.canvas_id
    WHERE ${column} = ? AND business_ideas.deleted = FALSE
    ${orderAndPaginationClause}
  `;
};

const countBusinessIdeasByAttribute = (attribute) => {
  const column = BUSINESS_IDEA_LOOKUP_COLUMNS[attribute];

  if (!column) {
    throw new Error("Invalid business-idea lookup attribute");
  }

  return `
    SELECT COUNT(*) AS total
    FROM business_ideas
    WHERE ${column} = ? AND business_ideas.deleted = FALSE
  `;
};

export const BUSINESS_IDEA_QUERY = Object.freeze({
  create: `
    INSERT INTO business_ideas (
      id,
      user_id,
      canvas_id,
      original_idea,
      created_by,
      updated_by
    )
    VALUES (?, ?, ?, ?, ?, ?)
  `,
  updateAiEnhancedIdea: `
    UPDATE business_ideas
    SET
      ai_enhanced_idea = ?,
      generation_status = ?,
      updated_by = ?
    WHERE id = ? AND deleted = FALSE
  `,
  markEnhancementFailed: `
    UPDATE business_ideas
    SET
      ai_enhanced_idea = NULL,
      generation_status = ?,
      updated_by = ?
    WHERE id = ? AND deleted = FALSE
  `,
  updateSelection: `
    UPDATE business_ideas
    SET
      selected_idea = ?,
      selection_type = ?,
      updated_by = ?
    WHERE id = ? AND deleted = FALSE
  `,
  findByAttribute: findBusinessIdeasByAttribute,
  countByAttribute: countBusinessIdeasByAttribute,
});
