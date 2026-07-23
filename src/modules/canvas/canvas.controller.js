import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { CanvasService } from "./canvas.service.js";

export class CanvasController {
  constructor() {
    this.canvasService = new CanvasService();
  }

  getCanvasTypes = async (request, response, next) => {
    try {
      const canvasTypes = await this.canvasService.findCanvasTypes();
      response.status(HTTP_STATUS.OK).json({
        success: true,
        data: canvasTypes,
      });
    } catch (error) {
      next(error);
    }
  };

  getCategories = async (request, response, next) => {
    try {
      const categories = await this.canvasService.findCategoriesByCanvasTypeId(
        request.params.canvasTypeId,
      );
      response.status(HTTP_STATUS.OK).json({
        success: true,
        data: categories,
      });
    } catch (error) {
      next(error);
    }
  };
}
