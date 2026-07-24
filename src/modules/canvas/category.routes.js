import { Router } from "express";

import { authenticate } from "../../middleware/authentication.middleware.js";
import { validateUuidParams } from "../../middleware/uuid-validation.middleware.js";
import { CategoryController } from "./category.controller.js";
import {
  categoryCreateValidationMiddleware,
  categoryQueryValidationMiddleware,
  categoryUpdateValidationMiddleware,
} from "./middleware/category-validation.middleware.js";

export const categoryRouter = Router();
const categoryController = new CategoryController();

categoryRouter.post(
  "/",
  authenticate,
  categoryCreateValidationMiddleware,
  categoryController.createCategory,
);
categoryRouter.get(
  "/",
  authenticate,
  categoryQueryValidationMiddleware,
  categoryController.listCategories,
);
categoryRouter.get(
  "/:categoryId",
  authenticate,
  validateUuidParams("categoryId"),
  categoryController.getCategoryById,
);
categoryRouter.patch(
  "/:categoryId",
  authenticate,
  validateUuidParams("categoryId"),
  categoryUpdateValidationMiddleware,
  categoryController.updateCategory,
);
categoryRouter.delete(
  "/:categoryId",
  authenticate,
  validateUuidParams("categoryId"),
  categoryController.deleteCategory,
);
