import { CANVAS_LOOKUP_COLUMNS } from "../constants/canvas.constants.js";

const findCanvasByAttribute = (attribute) => {
  const column = CANVAS_LOOKUP_COLUMNS[attribute];

  if (!column) {
    throw new Error("Invalid canvas lookup attribute");
  }

  return `
    SELECT id, name
    FROM canvas
    WHERE ${column} = ? AND deleted = FALSE
    LIMIT 1
  `;
};

export const CANVAS_QUERY = Object.freeze({
  create: `
    INSERT INTO canvas (id, name, created_by, updated_by)
    VALUES (?, ?, ?, ?)
  `,
  findAll: `
    SELECT id, name
    FROM canvas
    WHERE deleted = FALSE
    ORDER BY name ASC
  `,
  findByAttribute: findCanvasByAttribute,
  findByNameIncludingDeleted: `
    SELECT id, name
    FROM canvas
    WHERE name = ?
    LIMIT 1
  `,
  updateName: `
    UPDATE canvas
    SET name = ?, updated_by = ?
    WHERE id = ? AND deleted = FALSE
  `,
  softDelete: `
    UPDATE canvas
    SET deleted = TRUE, updated_by = ?
    WHERE id = ? AND deleted = FALSE
  `,
  countActiveCategories: `
    SELECT COUNT(*) AS total
    FROM categories
    WHERE canvas_id = ? AND deleted = FALSE
  `,
  countActiveBusinessIdeas: `
    SELECT COUNT(*) AS total
    FROM business_ideas
    WHERE canvas_id = ? AND deleted = FALSE
  `,
});
