import { ERROR_CODE } from "../../constants/error.constants.js";
import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { AppError } from "../../utils/app-error.util.js";
import { generate } from "../../utils/uuid.util.js";
import { CANVAS_LOOKUP_ATTRIBUTES } from "./constants/canvas.constants.js";
import { CanvasDbService } from "./services/canvas-db.service.js";

export class CanvasService {
  constructor() {
    this.canvasDbService = new CanvasDbService();
  }

  findCanvasTypes = async () => this.canvasDbService.findCanvasTypes();

  findCanvasTypeById = async (canvasTypeId) =>
    this.canvasDbService.findCanvasBy({
      attribute: CANVAS_LOOKUP_ATTRIBUTES.ID,
      value: canvasTypeId,
    });

  getCanvasType = async (canvasTypeId) => {
    const canvasType = await this.findCanvasTypeById(canvasTypeId);

    if (!canvasType) {
      throw this.createCanvasTypeNotFoundError();
    }

    return canvasType;
  };

  createCanvasType = async ({ name, userId }) => {
    const existingCanvasType =
      await this.canvasDbService.findCanvasByNameIncludingDeleted(name);

    if (existingCanvasType) {
      throw new AppError("A canvas type with this name already exists", {
        statusCode: HTTP_STATUS.CONFLICT,
        code: ERROR_CODE.CANVAS_TYPE_ALREADY_EXISTS,
      });
    }

    const id = generate();
    await this.canvasDbService.createCanvasType({ id, name, userId });

    return { id, name };
  };

  updateCanvasType = async ({ canvasTypeId, name, userId }) => {
    const canvasType = await this.getCanvasType(canvasTypeId);
    const existingCanvasType =
      await this.canvasDbService.findCanvasByNameIncludingDeleted(name);

    if (existingCanvasType && existingCanvasType.id !== canvasType.id) {
      throw new AppError("A canvas type with this name already exists", {
        statusCode: HTTP_STATUS.CONFLICT,
        code: ERROR_CODE.CANVAS_TYPE_ALREADY_EXISTS,
      });
    }

    await this.canvasDbService.updateCanvasTypeName({
      canvasTypeId,
      name,
      userId,
    });

    return { id: canvasTypeId, name };
  };

  deleteCanvasType = async ({ canvasTypeId, userId }) => {
    await this.getCanvasType(canvasTypeId);
    const [categoryCount, businessIdeaCount] = await Promise.all([
      this.canvasDbService.countActiveCategories(canvasTypeId),
      this.canvasDbService.countActiveBusinessIdeas(canvasTypeId),
    ]);

    if (categoryCount > 0 || businessIdeaCount > 0) {
      throw new AppError("The canvas type is still in use", {
        statusCode: HTTP_STATUS.CONFLICT,
        code: ERROR_CODE.CANVAS_TYPE_IN_USE,
      });
    }

    await this.canvasDbService.softDeleteCanvasType({ canvasTypeId, userId });

    return { id: canvasTypeId };
  };

  createCanvasTypeNotFoundError = () =>
    new AppError("Canvas type was not found", {
      statusCode: HTTP_STATUS.NOT_FOUND,
      code: ERROR_CODE.CANVAS_TYPE_NOT_FOUND,
    });
}
