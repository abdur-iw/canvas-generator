import { databasePool } from "./mysql.connection.js";

export class MySqlExecutor {
  execute = async ({ query, parameters = [], connection = null }) => {
    const executor = connection ?? databasePool;
    return executor.execute(query, parameters);
  };
}

export const mysqlExecutor = new MySqlExecutor();
