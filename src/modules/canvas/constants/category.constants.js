export const CATEGORY_LOOKUP_ATTRIBUTES = Object.freeze({
  ID: "id",
  CANVAS_ID: "canvasId",
});

export const CATEGORY_LOOKUP_COLUMNS = Object.freeze({
  [CATEGORY_LOOKUP_ATTRIBUTES.ID]: "id",
  [CATEGORY_LOOKUP_ATTRIBUTES.CANVAS_ID]: "canvas_id",
});

export const CATEGORY_POLICY = Object.freeze({
  MAX_CODE_LENGTH: 100,
  MAX_NAME_LENGTH: 100,
  CODE_PATTERN: /^[A-Z][A-Z0-9_]*$/,
});
