import { ERROR_CODE } from "../../../constants/error.constants.js";
import { HTTP_STATUS } from "../../../constants/http-status.constants.js";
import { AppError } from "../../../utils/app-error.util.js";
import { isValid } from "../../../utils/uuid.util.js";
import { BUSINESS_IDEA_POLICY } from "../constants/business-idea.constants.js";

const failValidation = (message) => {
  throw new AppError(message, {
    statusCode: HTTP_STATUS.BAD_REQUEST,
    code: ERROR_CODE.VALIDATION_ERROR,
  });
};

export const businessIdeaValidationMiddleware = (request, response, next) => {
  try {
    const { canvasTypeId, businessIdea } = request.body ?? {};

    if (!isValid(canvasTypeId)) failValidation("canvasTypeId must be a UUID");
    if (typeof businessIdea !== "string") {
      failValidation("businessIdea is required");
    }

    const originalIdea = businessIdea.trim();
    if (
      originalIdea.length < BUSINESS_IDEA_POLICY.MIN_LENGTH ||
      originalIdea.length > BUSINESS_IDEA_POLICY.MAX_LENGTH
    ) {
      failValidation(
        `businessIdea must be between ${BUSINESS_IDEA_POLICY.MIN_LENGTH} and ${BUSINESS_IDEA_POLICY.MAX_LENGTH} characters`,
      );
    }

    request.validatedBody = { canvasTypeId, originalIdea };
    next();
  } catch (error) {
    next(error);
  }
};
