import { mysqlExecutor } from "../../../db/mysql/mysql.executor.js";
import { CATEGORY_QUERY } from "../queries/category.query.js";

export class CategoryDbService {
  constructor() {
    this.mysqlExecutor = mysqlExecutor;
  }

  findCategoriesBy = async ({ attribute, value }) => {
    const [rows] = await this.mysqlExecutor.execute({
      query: CATEGORY_QUERY.findByAttribute(attribute),
      parameters: [value],
    });

    return rows;
  };
}
