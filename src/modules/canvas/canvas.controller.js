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

  getCanvasTypeById = async (req, res, next) => {
    try {
      const canvasType = await this.canvasService.getCanvasType(
        req.params.canvasTypeId,
      );
      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: canvasType,
      });
    } catch (error) {
      next(error);
    }
  };

  createCanvasType = async (req, res, next) => {
    try {
      const canvasType = await this.canvasService.createCanvasType({
        name: req.validatedBody.name,
        userId: req.user.id,
      });
      res.status(HTTP_STATUS.CREATED).json({
        success: true,
        data: canvasType,
      });
    } catch (error) {
      next(error);
    }
  };

  updateCanvasType = async (req, res, next) => {
    try {
      const canvasType = await this.canvasService.updateCanvasType({
        canvasTypeId: req.params.canvasTypeId,
        name: req.validatedBody.name,
        userId: req.user.id,
      });
      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: canvasType,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteCanvasType = async (req, res, next) => {
    try {
      const canvasType = await this.canvasService.deleteCanvasType({
        canvasTypeId: req.params.canvasTypeId,
        userId: req.user.id,
      });
      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: canvasType,
      });
    } catch (error) {
      next(error);
    }
  };
}
