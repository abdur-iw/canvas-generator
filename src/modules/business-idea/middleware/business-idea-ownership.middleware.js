import { ERROR_CODE } from "../../../constants/error.constants.js";
import { HTTP_STATUS } from "../../../constants/http-status.constants.js";
import { AppError } from "../../../utils/app-error.util.js";
import { BusinessIdeaService } from "../business-idea.service.js";

const businessIdeaService = new BusinessIdeaService();

export const businessIdeaOwnershipMiddleware = async (
  request,
  response,
  next,
) => {
  try {
    const businessIdea = await businessIdeaService.findBusinessIdeaById(
      request.params.businessIdeaId,
    );

    if (!businessIdea || businessIdea.user_id !== request.user.id) {
      throw new AppError("Business idea was not found", {
        statusCode: HTTP_STATUS.NOT_FOUND,
        code: ERROR_CODE.BUSINESS_IDEA_NOT_FOUND,
      });
    }

    request.businessIdea = businessIdea;
    next();
  } catch (error) {
    next(error);
  }
};
