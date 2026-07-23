import { ERROR_CODE } from "../../constants/error.constants.js";
import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { AppError } from "../../utils/app-error.util.js";
import { HealthDbService } from "./health.db-service.js";

export class HealthService {
  constructor() {
    this.healthDbService = new HealthDbService();
  }

  getHealthStatus = async () => {
    try {
      await this.healthDbService.checkDatabaseConnection();

      return {
        status: "ok",
        database: "connected",
        uptime: process.uptime(),
      };
    } catch (error) {
      throw new AppError("Database is unavailable", {
        statusCode: HTTP_STATUS.SERVICE_UNAVAILABLE,
        code: ERROR_CODE.DATABASE_UNAVAILABLE,
        cause: error,
      });
    }
  };
}
