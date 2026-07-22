import { ERROR_CODE } from "../../constants/error.constants.js";
import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { AppError } from "../../utils/app-error.util.js";
import { checkDatabaseConnection } from "./health.db-service.js";

export const getHealthStatus = async () => {
  try {
    await checkDatabaseConnection();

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
