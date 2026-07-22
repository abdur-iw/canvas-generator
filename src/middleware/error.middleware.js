import { ERROR_CODE } from "../constants/error.constants.js";
import { HTTP_STATUS } from "../constants/http-status.constants.js";

export const errorMiddleware = (error, request, response, next) => {
  const statusCode = error.statusCode ?? HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const code = error.code ?? ERROR_CODE.INTERNAL_SERVER_ERROR;

  console.error({
    correlationId: request.correlationId,
    method: request.method,
    path: request.originalUrl,
    statusCode,
    error: error.message,
    stack: error.stack,
  });

  response.status(statusCode).json({
    success: false,
    message:
      statusCode === HTTP_STATUS.INTERNAL_SERVER_ERROR
        ? "An unexpected error occurred"
        : error.message,
    code,
  });
};
