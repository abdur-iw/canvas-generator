import { ERROR_CODE } from "../../../constants/error.constants.js";
import { HTTP_STATUS } from "../../../constants/http-status.constants.js";
import { AppError } from "../../../utils/app-error.util.js";
import { PortkeyService } from "../../portkey/portkey.service.js";
import { BUSINESS_IDEA_POLICY } from "../constants/business-idea.constants.js";

export class BusinessIdeaAiService {
  constructor() {
    this.portkeyService = new PortkeyService();
  }

  enhanceIdea = async ({
    originalIdea,
    userId,
    businessIdeaId,
    correlationId,
  }) => {
    const response = await this.portkeyService.enhanceBusinessIdea({
      originalIdea,
      userId,
      businessIdeaId,
      correlationId,
    });
    const aiEnhancedIdea = this.validateEnhancedIdea(response.content);

    if (aiEnhancedIdea === originalIdea) {
      console.warn({
        correlationId,
        userId,
        businessIdeaId,
        event: "business_idea_enhancement_matches_original",
      });
    }

    return aiEnhancedIdea;
  };

  validateEnhancedIdea = (value) => {
    if (typeof value !== "string") {
      throw this.createInvalidResponseError();
    }

    const aiEnhancedIdea = value.trim();
    if (
      !aiEnhancedIdea ||
      aiEnhancedIdea.length > BUSINESS_IDEA_POLICY.MAX_LENGTH
    ) {
      throw this.createInvalidResponseError();
    }

    return aiEnhancedIdea;
  };

  createInvalidResponseError = () =>
    new AppError("The AI provider returned an invalid response", {
      statusCode: HTTP_STATUS.BAD_GATEWAY,
      code: ERROR_CODE.AI_RESPONSE_INVALID,
    });
}
