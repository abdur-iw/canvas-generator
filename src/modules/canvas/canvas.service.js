import { ERROR_CODE } from "../../constants/error.constants.js";
import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { AppError } from "../../utils/app-error.util.js";
import { CANVAS_LOOKUP_ATTRIBUTES } from "./constants/canvas.constants.js";
import { CATEGORY_LOOKUP_ATTRIBUTES } from "./constants/category.constants.js";
import { CanvasDbService } from "./services/canvas-db.service.js";
import { CategoryDbService } from "./services/category-db.service.js";

export class CanvasService {
  constructor() {
    this.canvasDbService = new CanvasDbService();
    this.categoryDbService = new CategoryDbService();
  }

  findCanvasTypes = async () => this.canvasDbService.findCanvasTypes();

  findCanvasTypeById = async (canvasTypeId) =>
    this.canvasDbService.findCanvasBy({
      attribute: CANVAS_LOOKUP_ATTRIBUTES.ID,
      value: canvasTypeId,
    });

  findCategoriesByCanvasTypeId = async (canvasTypeId) => {
    const canvasType = await this.findCanvasTypeById(canvasTypeId);

    if (!canvasType) {
      throw new AppError("Canvas type was not found", {
        statusCode: HTTP_STATUS.NOT_FOUND,
        code: ERROR_CODE.CANVAS_TYPE_NOT_FOUND,
      });
    }

    return this.categoryDbService.findCategoriesBy({
      attribute: CATEGORY_LOOKUP_ATTRIBUTES.CANVAS_ID,
      value: canvasTypeId,
    });
  };
}
