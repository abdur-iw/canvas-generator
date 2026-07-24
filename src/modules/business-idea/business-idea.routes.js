import { Router } from "express";

import { authenticate } from "../../middleware/authentication.middleware.js";
import { validateUuidParams } from "../../middleware/uuid-validation.middleware.js";
import { BusinessIdeaController } from "./business-idea.controller.js";
import { CanvasGenerationController } from "../canvas-generation/canvas-generation.controller.js";
import { businessIdeaOwnershipMiddleware } from "./middleware/business-idea-ownership.middleware.js";
import {
  businessIdeaSelectionValidationMiddleware,
  businessIdeaValidationMiddleware,
} from "./middleware/business-idea-validation.middleware.js";

export const businessIdeaRouter = Router();
const businessIdeaController = new BusinessIdeaController();
const canvasGenerationController = new CanvasGenerationController();

businessIdeaRouter.post(
  "/",
  authenticate,
  businessIdeaValidationMiddleware,
  businessIdeaController.createBusinessIdea,
);
businessIdeaRouter.patch(
  "/:businessIdeaId/select",
  authenticate,
  validateUuidParams("businessIdeaId"),
  businessIdeaOwnershipMiddleware,
  businessIdeaSelectionValidationMiddleware,
  businessIdeaController.selectBusinessIdeaVersion,
);
businessIdeaRouter.post(
  "/:businessIdeaId/canvas-generations",
  authenticate,
  validateUuidParams("businessIdeaId"),
  businessIdeaOwnershipMiddleware,
  canvasGenerationController.generateCanvas,
);
businessIdeaRouter.get(
  "/",
  authenticate,
  businessIdeaController.listBusinessIdeas,
);
businessIdeaRouter.post(
  "/:businessIdeaId/enhance",
  authenticate,
  validateUuidParams("businessIdeaId"),
  businessIdeaOwnershipMiddleware,
  businessIdeaController.enhanceBusinessIdea,
);
businessIdeaRouter.get(
  "/:businessIdeaId",
  authenticate,
  validateUuidParams("businessIdeaId"),
  businessIdeaOwnershipMiddleware,
  businessIdeaController.getBusinessIdeaById,
);
