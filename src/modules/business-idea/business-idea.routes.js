import { Router } from "express";

import { authenticate } from "../../middleware/authentication.middleware.js";
import { validateUuidParams } from "../../middleware/uuid-validation.middleware.js";
import { BusinessIdeaController } from "./business-idea.controller.js";
import { businessIdeaOwnershipMiddleware } from "./middleware/business-idea-ownership.middleware.js";
import { businessIdeaValidationMiddleware } from "./middleware/business-idea-validation.middleware.js";

export const businessIdeaRouter = Router();
const businessIdeaController = new BusinessIdeaController();

businessIdeaRouter.post(
  "/",
  authenticate,
  businessIdeaValidationMiddleware,
  businessIdeaController.createBusinessIdea,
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
