import { CATEGORY_LOOKUP_COLUMNS } from "../constants/category.constants.js";

const findCategoriesByAttribute = (attribute) => {
  const column = CATEGORY_LOOKUP_COLUMNS[attribute];

  if (!column) {
    throw new Error("Invalid category lookup attribute");
  }

  return `
    SELECT id, code, name
    FROM categories
    WHERE ${column} = ? AND deleted = FALSE
    ORDER BY name ASC
  `;
};

export const CATEGORY_QUERY = Object.freeze({
  findByAttribute: findCategoriesByAttribute,
});
