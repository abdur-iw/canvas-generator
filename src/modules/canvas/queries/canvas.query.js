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
  findAll: `
    SELECT id, name
    FROM canvas
    WHERE deleted = FALSE
    ORDER BY name ASC
  `,
  findByAttribute: findCanvasByAttribute,
});
