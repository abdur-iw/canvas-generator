import { ERROR_CODE } from "../constants/error.constants.js";
import { HTTP_STATUS } from "../constants/http-status.constants.js";
import { AppError } from "../utils/app-error.util.js";

export const errorMiddleware = (error, request, response, next) => {
  const isAppError = error instanceof AppError;
  const isBadRequest = error.status === HTTP_STATUS.BAD_REQUEST;
  const statusCode = isAppError
    ? error.statusCode
    : isBadRequest
      ? HTTP_STATUS.BAD_REQUEST
      : HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const code = isAppError
    ? error.code
    : isBadRequest
      ? ERROR_CODE.VALIDATION_ERROR
      : ERROR_CODE.INTERNAL_SERVER_ERROR;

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
      statusCode === HTTP_STATUS.BAD_REQUEST && !isAppError
        ? "Request body is invalid"
        : statusCode === HTTP_STATUS.INTERNAL_SERVER_ERROR
          ? "An unexpected error occurred"
          : error.message,
    code,
  });
};
