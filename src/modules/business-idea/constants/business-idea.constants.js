export const BUSINESS_IDEA_POLICY = Object.freeze({
  MIN_LENGTH: 20,
  MAX_LENGTH: 5000,
});

export const BUSINESS_IDEA_GENERATION_STATUS = Object.freeze({
  PENDING: "PENDING",
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
});

export const BUSINESS_IDEA_SELECTION_TYPE = Object.freeze({
  ORIGINAL: "ORIGINAL",
  AI_ENHANCED: "AI_ENHANCED",
});

export const BUSINESS_IDEA_LOOKUP_ATTRIBUTES = Object.freeze({
  ID: "id",
  USER_ID: "userId",
});

export const BUSINESS_IDEA_LOOKUP_COLUMNS = Object.freeze({
  [BUSINESS_IDEA_LOOKUP_ATTRIBUTES.ID]: "business_ideas.id",
  [BUSINESS_IDEA_LOOKUP_ATTRIBUTES.USER_ID]: "business_ideas.user_id",
});
