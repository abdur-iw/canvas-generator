import { mysqlExecutor } from "../../db/mysql/mysql.executor.js";

const HEALTH_CHECK_QUERY = "SELECT 1 AS connected";

export const checkDatabaseConnection = async () => {
  await mysqlExecutor.execute({ query: HEALTH_CHECK_QUERY });
};
