import { mysqlExecutor } from "../../../db/mysql/mysql.executor.js";
import { CREATE_USER, FIND_USER_BY_ATTRIBUTE } from "../queries/user.query.js";

export class UserDbService {
  constructor(executor = mysqlExecutor) {
    this.executor = executor;
  }

  findUserBy = async ({ attribute, value, connection = null }) => {
    const [rows] = await this.executor.execute({
      query: FIND_USER_BY_ATTRIBUTE(attribute),
      parameters: [value],
      connection,
    });

    return rows[0] ?? null;
  };

  createUser = async ({ id, name, email, password, connection = null }) => {
    await this.executor.execute({
      query: CREATE_USER,
      parameters: [id, name, email, password],
      connection,
    });
  };
}
