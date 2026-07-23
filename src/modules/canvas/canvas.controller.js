import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { CanvasService } from "./canvas.service.js";

export class CanvasController {
  constructor() {
    this.canvasService = new CanvasService();
  }

  getCanvasTypes = async (req, res, next) => {
    try {
      const canvasTypes = await this.canvasService.findCanvasTypes();
      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: canvasTypes,
      });
    } catch (error) {
      next(error);
    }
  };

  getCategories = async (req, res, next) => {
    try {
      const categories = await this.canvasService.findCategoriesByCanvasTypeId(
        req.params.canvasTypeId,
      );
      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: categories,
      });
    } catch (error) {
      next(error);
    }
  };
}
