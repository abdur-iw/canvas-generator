import { USER_LOOKUP_COLUMNS } from "../constants/user.constants.js";

const USER_SELECT_FIELDS = `id, name, email, password, disabled, created_at, updated_at`;

export const CREATE_USER = `
  INSERT INTO users (id, name, email, password)
  VALUES (?, ?, ?, ?)
`;

export const FIND_USER_BY_ATTRIBUTE = (attribute) => {
  const column = USER_LOOKUP_COLUMNS[attribute];

  if (!column) {
    throw new Error("Invalid user lookup attribute");
  }

  return `
    SELECT ${USER_SELECT_FIELDS}
    FROM users
    WHERE ${column} = ? AND deleted = FALSE
    LIMIT 1
  `;
};
