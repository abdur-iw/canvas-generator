import { mysqlExecutor } from "../../../db/mysql/mysql.executor.js";
import { USER_QUERY } from "../queries/user.query.js";

export class UserDbService {
  constructor() {
    this.mysqlExecutor = mysqlExecutor;
  }

  findUserBy = async ({ attribute, value, connection = null }) => {
    const [rows] = await this.mysqlExecutor.execute({
      query: USER_QUERY.findByAttribute(attribute),
      parameters: [value],
      connection,
    });

    return rows[0] ?? null;
  };

  createUser = async ({ id, name, email, password, connection = null }) => {
    await this.mysqlExecutor.execute({
      query: USER_QUERY.create,
      parameters: [id, name, email, password],
      connection,
    });
  };
}
