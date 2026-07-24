import { CATEGORY_LOOKUP_COLUMNS } from "../constants/category.constants.js";

const findCategoriesByAttribute = ({ attribute, single = false }) => {
  const column = CATEGORY_LOOKUP_COLUMNS[attribute];

  if (!column) {
    throw new Error("Invalid category lookup attribute");
  }

  const orderAndLimitClause = single ? "LIMIT 1" : "ORDER BY name ASC";

  return `
    SELECT id, canvas_id, code, name
    FROM categories
    WHERE ${column} = ? AND deleted = FALSE
    ${orderAndLimitClause}
  `;
};

export const CATEGORY_QUERY = Object.freeze({
  create: `
    INSERT INTO categories (id, code, canvas_id, name, created_by, updated_by)
    VALUES (?, ?, ?, ?, ?, ?)
  `,
  findByAttribute: findCategoriesByAttribute,
  findConflictsByCanvasIncludingDeleted: `
    SELECT id, canvas_id, code, name
    FROM categories
    WHERE canvas_id = ?
      AND ((? IS NOT NULL AND code = ?) OR name = ?)
  `,
  updateName: `
    UPDATE categories
    SET name = ?, updated_by = ?
    WHERE id = ? AND deleted = FALSE
  `,
  softDelete: `
    UPDATE categories
    SET deleted = TRUE, updated_by = ?
    WHERE id = ? AND deleted = FALSE
  `,
});
