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
}
