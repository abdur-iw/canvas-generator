import { Router } from "express";

import { authenticate } from "../../middleware/authentication.middleware.js";
import { validateUuidParams } from "../../middleware/uuid-validation.middleware.js";
import { CanvasController } from "./canvas.controller.js";
import { canvasValidationMiddleware } from "./middleware/canvas-validation.middleware.js";

export const canvasRouter = Router();
const canvasController = new CanvasController();

canvasRouter.post(
  "/",
  authenticate,
  canvasValidationMiddleware,
  canvasController.createCanvasType,
);
canvasRouter.get("/", authenticate, canvasController.getCanvasTypes);
canvasRouter.get(
  "/:canvasTypeId",
  authenticate,
  validateUuidParams("canvasTypeId"),
  canvasController.getCanvasTypeById,
);
canvasRouter.patch(
  "/:canvasTypeId",
  authenticate,
  validateUuidParams("canvasTypeId"),
  canvasValidationMiddleware,
  canvasController.updateCanvasType,
);
canvasRouter.delete(
  "/:canvasTypeId",
  authenticate,
  validateUuidParams("canvasTypeId"),
  canvasController.deleteCanvasType,
);
