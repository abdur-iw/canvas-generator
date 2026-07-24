import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { CanvasGenerationService } from "./canvas-generation.service.js";

export class CanvasGenerationController {
  constructor() {
    this.canvasGenerationService = new CanvasGenerationService();
  }

  generateCanvas = async (req, res, next) => {
    try {
      const canvasGeneration =
        await this.canvasGenerationService.generateCanvas({
          businessIdea: req.businessIdea,
          userId: req.user.id,
          correlationId: req.correlationId,
        });
      res.status(HTTP_STATUS.CREATED).json({
        success: true,
        data: canvasGeneration,
      });
    } catch (error) {
      next(error);
    }
  };

  getCanvasGeneration = async (req, res, next) => {
    try {
      const canvasGeneration =
        this.canvasGenerationService.getCanvasGenerationDetail(
          req.canvasGeneration,
        );
      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: canvasGeneration,
      });
    } catch (error) {
      next(error);
    }
  };

  getEntries = async (req, res, next) => {
    try {
      const entries = await this.canvasGenerationService.getEntries(
        req.canvasGeneration.id,
      );
      res.status(HTTP_STATUS.OK).json({ success: true, data: entries });
    } catch (error) {
      next(error);
    }
  };
}
