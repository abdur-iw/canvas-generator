import { Router } from "express";

import { authenticate } from "../../middleware/authentication.middleware.js";
import { validateUuidParams } from "../../middleware/uuid-validation.middleware.js";
import { CanvasController } from "./canvas.controller.js";

export const canvasRouter = Router();
const canvasController = new CanvasController();

canvasRouter.get("/", authenticate, canvasController.getCanvasTypes);
canvasRouter.get(
  "/:canvasTypeId/categories",
  authenticate,
  validateUuidParams("canvasTypeId"),
  canvasController.getCategories,
);
