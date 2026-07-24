import { Router } from "express";

import { authenticate } from "../../middleware/authentication.middleware.js";
import { validateUuidParams } from "../../middleware/uuid-validation.middleware.js";
import { CanvasGenerationController } from "./canvas-generation.controller.js";
import { canvasGenerationOwnershipMiddleware } from "./middleware/canvas-generation-ownership.middleware.js";

export const canvasGenerationRouter = Router();
const canvasGenerationController = new CanvasGenerationController();

canvasGenerationRouter.get(
  "/:canvasGenerationId",
  authenticate,
  validateUuidParams("canvasGenerationId"),
  canvasGenerationOwnershipMiddleware,
  canvasGenerationController.getCanvasGeneration,
);
canvasGenerationRouter.get(
  "/:canvasGenerationId/entries",
  authenticate,
  validateUuidParams("canvasGenerationId"),
  canvasGenerationOwnershipMiddleware,
  canvasGenerationController.getEntries,
);
