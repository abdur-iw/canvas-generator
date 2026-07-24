import { ERROR_CODE } from "../../constants/error.constants.js";
import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { AppError } from "../../utils/app-error.util.js";
import { generate } from "../../utils/uuid.util.js";
import { CATEGORY_LOOKUP_ATTRIBUTES } from "./constants/category.constants.js";
import { CanvasService } from "./canvas.service.js";
import { CategoryDbService } from "./services/category-db.service.js";

export class CategoryService {
  constructor() {
    this.canvasService = new CanvasService();
    this.categoryDbService = new CategoryDbService();
  }

  findCategoriesByCanvasTypeId = async (canvasTypeId) => {
    await this.canvasService.getCanvasType(canvasTypeId);

    const categories = await this.categoryDbService.findCategoriesBy({
      attribute: CATEGORY_LOOKUP_ATTRIBUTES.CANVAS_ID,
      value: canvasTypeId,
    });

    return categories.map(this.toCategorySummary);
  };

  getCategory = async (categoryId) => {
    const category = await this.findCategoryById(categoryId);

    if (!category) {
      throw this.createCategoryNotFoundError();
    }

    return this.toCategoryDetail(category);
  };

  createCategory = async ({ canvasTypeId, code, name, userId }) => {
    await this.canvasService.getCanvasType(canvasTypeId);

    const categoryConflicts =
      await this.categoryDbService.findCategoryConflictsByCanvasIncludingDeleted(
        { canvasTypeId, code, name },
      );

    const existingCategory = categoryConflicts.find(
      (category) => category.code === code,
    );
    const existingCategoryName = categoryConflicts.find(
      (category) => category.name === name,
    );

    if (existingCategory) {
      throw new AppError("A category with this code already exists", {
        statusCode: HTTP_STATUS.CONFLICT,
        code: ERROR_CODE.CATEGORY_CODE_ALREADY_EXISTS,
      });
    }

    if (existingCategoryName) {
      throw new AppError("A category with this name already exists", {
        statusCode: HTTP_STATUS.CONFLICT,
        code: ERROR_CODE.CATEGORY_NAME_ALREADY_EXISTS,
      });
    }

    const id = generate();
    await this.categoryDbService.createCategory({
      id,
      canvasTypeId,
      code,
      name,
      userId,
    });

    return { id, canvasTypeId, code, name };
  };

  updateCategory = async ({ categoryId, name, userId }) => {
    const category = await this.findCategoryById(categoryId);

    if (!category) {
      throw this.createCategoryNotFoundError();
    }

    const categoryConflicts =
      await this.categoryDbService.findCategoryConflictsByCanvasIncludingDeleted(
        {
          canvasTypeId: category.canvas_id,
          name,
        },
      );
    const existingCategoryName = categoryConflicts.find(
      (existingCategory) => existingCategory.id !== categoryId,
    );

    if (existingCategoryName && existingCategoryName.id !== categoryId) {
      throw new AppError("A category with this name already exists", {
        statusCode: HTTP_STATUS.CONFLICT,
        code: ERROR_CODE.CATEGORY_NAME_ALREADY_EXISTS,
      });
    }

    await this.categoryDbService.updateCategoryName({
      categoryId,
      name,
      userId,
    });

    return {
      id: category.id,
      canvasTypeId: category.canvas_id,
      code: category.code,
      name,
    };
  };

  deleteCategory = async ({ categoryId, userId }) => {
    const category = await this.findCategoryById(categoryId);

    if (!category) {
      throw this.createCategoryNotFoundError();
    }

    await this.categoryDbService.softDeleteCategory({ categoryId, userId });

    return { id: categoryId };
  };

  findCategoryById = async (categoryId) => {
    const categories = await this.categoryDbService.findCategoriesBy({
      attribute: CATEGORY_LOOKUP_ATTRIBUTES.ID,
      value: categoryId,
      single: true,
    });

    return categories[0] ?? null;
  };

  toCategorySummary = (category) => ({
    id: category.id,
    code: category.code,
    name: category.name,
  });

  toCategoryDetail = (category) => ({
    id: category.id,
    canvasTypeId: category.canvas_id,
    code: category.code,
    name: category.name,
  });

  createCategoryNotFoundError = () =>
    new AppError("Category was not found", {
      statusCode: HTTP_STATUS.NOT_FOUND,
      code: ERROR_CODE.CATEGORY_NOT_FOUND,
    });
}
