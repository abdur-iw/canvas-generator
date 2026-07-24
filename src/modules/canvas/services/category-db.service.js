import { mysqlExecutor } from "../../../db/mysql/mysql.executor.js";
import { CATEGORY_QUERY } from "../queries/category.query.js";

export class CategoryDbService {
  constructor() {
    this.mysqlExecutor = mysqlExecutor;
  }

  findCategoriesBy = async ({ attribute, value, single = false }) => {
    const [rows] = await this.mysqlExecutor.execute({
      query: CATEGORY_QUERY.findByAttribute({ attribute, single }),
      parameters: [value],
    });

    return rows;
  };

  findCategoryConflictsByCanvasIncludingDeleted = async ({
    canvasTypeId,
    code = null,
    name,
  }) => {
    const [rows] = await this.mysqlExecutor.execute({
      query: CATEGORY_QUERY.findConflictsByCanvasIncludingDeleted,
      parameters: [canvasTypeId, code, code, name],
    });

    return rows;
  };

  createCategory = async ({ id, canvasTypeId, code, name, userId }) => {
    await this.mysqlExecutor.execute({
      query: CATEGORY_QUERY.create,
      parameters: [id, code, canvasTypeId, name, userId, userId],
    });
  };

  updateCategoryName = async ({ categoryId, name, userId }) => {
    await this.mysqlExecutor.execute({
      query: CATEGORY_QUERY.updateName,
      parameters: [name, userId, categoryId],
    });
  };

  softDeleteCategory = async ({ categoryId, userId }) => {
    await this.mysqlExecutor.execute({
      query: CATEGORY_QUERY.softDelete,
      parameters: [userId, categoryId],
    });
  };
}
