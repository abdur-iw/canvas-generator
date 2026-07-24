import { mysqlExecutor } from "../../../db/mysql/mysql.executor.js";
import { CANVAS_QUERY } from "../queries/canvas.query.js";

export class CanvasDbService {
  constructor() {
    this.mysqlExecutor = mysqlExecutor;
  }

  findCanvasTypes = async () => {
    const [rows] = await this.mysqlExecutor.execute({
      query: CANVAS_QUERY.findAll,
    });

    return rows;
  };

  findCanvasBy = async ({ attribute, value }) => {
    const [rows] = await this.mysqlExecutor.execute({
      query: CANVAS_QUERY.findByAttribute(attribute),
      parameters: [value],
    });

    return rows[0] ?? null;
  };

  findCanvasByNameIncludingDeleted = async (name) => {
    const [rows] = await this.mysqlExecutor.execute({
      query: CANVAS_QUERY.findByNameIncludingDeleted,
      parameters: [name],
    });

    return rows[0] ?? null;
  };

  createCanvasType = async ({ id, name, userId }) => {
    await this.mysqlExecutor.execute({
      query: CANVAS_QUERY.create,
      parameters: [id, name, userId, userId],
    });
  };

  updateCanvasTypeName = async ({ canvasTypeId, name, userId }) => {
    await this.mysqlExecutor.execute({
      query: CANVAS_QUERY.updateName,
      parameters: [name, userId, canvasTypeId],
    });
  };

  softDeleteCanvasType = async ({ canvasTypeId, userId }) => {
    await this.mysqlExecutor.execute({
      query: CANVAS_QUERY.softDelete,
      parameters: [userId, canvasTypeId],
    });
  };

  countActiveCategories = async (canvasTypeId) => {
    const [rows] = await this.mysqlExecutor.execute({
      query: CANVAS_QUERY.countActiveCategories,
      parameters: [canvasTypeId],
    });

    return rows[0].total;
  };

  countActiveBusinessIdeas = async (canvasTypeId) => {
    const [rows] = await this.mysqlExecutor.execute({
      query: CANVAS_QUERY.countActiveBusinessIdeas,
      parameters: [canvasTypeId],
    });

    return rows[0].total;
  };
}
