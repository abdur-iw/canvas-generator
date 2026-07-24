export const CANVAS_GENERATION_ENTRY_POLICY = Object.freeze({
  MAX_LENGTH: 1000,
  MIN_DESCRIPTION_WORDS: 5,
  MAX_DESCRIPTION_WORDS: 10,
});

export const CANVAS_GENERATION_TEXT_PATTERN = /^[\x20-\x7E]+$/;

export const ENTRY_DEFAULTS = Object.freeze({
  DRAFT: true,
  VERSION: 0,
});

export const ENTRY_INSERTION_TYPE = Object.freeze({
  AI: "AI",
});

export const ENTRY_STATE = Object.freeze({
  HYPOTHESIS: "HYPOTHESIS",
});
