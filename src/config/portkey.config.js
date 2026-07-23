import { getRequiredEnvironmentVariable } from "./environment.config.js";

export const portkeyConfig = Object.freeze({
  apiKey: getRequiredEnvironmentVariable("PORTKEY_API_KEY"),
  businessIdeaPromptId: getRequiredEnvironmentVariable(
    "BUSINESS_IDEA_PROMPT_ID",
  ),
  canvasGenerationPromptId: getRequiredEnvironmentVariable(
    "CANVAS_GENERATION_PROMPT_ID",
  ),
});
