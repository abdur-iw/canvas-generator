import { ERROR_CODE } from "../../../constants/error.constants.js";
import { HTTP_STATUS } from "../../../constants/http-status.constants.js";
import { AppError } from "../../../utils/app-error.util.js";
import { CanvasGenerationService } from "../canvas-generation.service.js";

const canvasGenerationService = new CanvasGenerationService();

export const canvasGenerationOwnershipMiddleware = async (req, res, next) => {
  try {
    const canvasGeneration = await canvasGenerationService.getCanvasGeneration(
      req.params.canvasGenerationId,
    );

    if (canvasGeneration.business_idea_user_id !== req.user.id) {
      throw new AppError("Canvas generation was not found", {
        statusCode: HTTP_STATUS.NOT_FOUND,
        code: ERROR_CODE.CANVAS_GENERATION_NOT_FOUND,
      });
    }

    req.canvasGeneration = canvasGeneration;
    next();
  } catch (error) {
    next(error);
  }
};
