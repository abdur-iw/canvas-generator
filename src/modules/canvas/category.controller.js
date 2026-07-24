import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { CategoryService } from "./category.service.js";

export class CategoryController {
  constructor() {
    this.categoryService = new CategoryService();
  }

  createCategory = async (req, res, next) => {
    try {
      const category = await this.categoryService.createCategory({
        ...req.validatedBody,
        userId: req.user.id,
      });
      res.status(HTTP_STATUS.CREATED).json({ success: true, data: category });
    } catch (error) {
      next(error);
    }
  };

  listCategories = async (req, res, next) => {
    try {
      const categories =
        await this.categoryService.findCategoriesByCanvasTypeId(
          req.validatedQuery.canvasTypeId,
        );
      res.status(HTTP_STATUS.OK).json({ success: true, data: categories });
    } catch (error) {
      next(error);
    }
  };

  getCategoryById = async (req, res, next) => {
    try {
      const category = await this.categoryService.getCategory(
        req.params.categoryId,
      );
      res.status(HTTP_STATUS.OK).json({ success: true, data: category });
    } catch (error) {
      next(error);
    }
  };

  updateCategory = async (req, res, next) => {
    try {
      const category = await this.categoryService.updateCategory({
        categoryId: req.params.categoryId,
        name: req.validatedBody.name,
        userId: req.user.id,
      });
      res.status(HTTP_STATUS.OK).json({ success: true, data: category });
    } catch (error) {
      next(error);
    }
  };

  deleteCategory = async (req, res, next) => {
    try {
      const category = await this.categoryService.deleteCategory({
        categoryId: req.params.categoryId,
        userId: req.user.id,
      });
      res.status(HTTP_STATUS.OK).json({ success: true, data: category });
    } catch (error) {
      next(error);
    }
  };
}
