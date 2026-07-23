import { mysqlExecutor } from "../../db/mysql/mysql.executor.js";
import { HEALTH_QUERY } from "./queries/health.query.js";

export class HealthDbService {
  constructor() {
    this.mysqlExecutor = mysqlExecutor;
  }

  checkDatabaseConnection = async () => {
    await this.mysqlExecutor.execute({
      query: HEALTH_QUERY.checkDatabaseConnection,
    });
  };
}
