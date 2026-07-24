export const USER_LOOKUP_ATTRIBUTES = Object.freeze({
  ID: "id",
  EMAIL: "email",
});

export const USER_LOOKUP_COLUMNS = Object.freeze({
  [USER_LOOKUP_ATTRIBUTES.ID]: "id",
  [USER_LOOKUP_ATTRIBUTES.EMAIL]: "email",
});

export const USER_POLICY = Object.freeze({
  MAX_NAME_LENGTH: 100,
  MAX_EMAIL_LENGTH: 255,
});
