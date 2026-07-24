import { ERROR_CODE } from "../constants/error.constants.js";
import { HTTP_STATUS } from "../constants/http-status.constants.js";
import { AppError } from "../utils/app-error.util.js";

export const errorMiddleware = (error, req, res, next) => {
  const isAppError = error instanceof AppError;
  const isBadRequest = error.status === HTTP_STATUS.BAD_REQUEST;
  const isPayloadTooLarge = error.status === HTTP_STATUS.PAYLOAD_TOO_LARGE;
  const statusCode = isAppError
    ? error.statusCode
    : isBadRequest
      ? HTTP_STATUS.BAD_REQUEST
      : isPayloadTooLarge
        ? HTTP_STATUS.PAYLOAD_TOO_LARGE
        : HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const code = isAppError
    ? error.code
    : isBadRequest
      ? ERROR_CODE.VALIDATION_ERROR
      : isPayloadTooLarge
        ? ERROR_CODE.PAYLOAD_TOO_LARGE
        : ERROR_CODE.INTERNAL_SERVER_ERROR;

  console.error({
    correlationId: req.correlationId,
    method: req.method,
    path: req.originalUrl,
    statusCode,
    error: error.message,
    stack: error.stack,
  });

  res.status(statusCode).json({
    success: false,
    message:
      statusCode === HTTP_STATUS.BAD_REQUEST && !isAppError
        ? "Request body is invalid"
        : statusCode === HTTP_STATUS.PAYLOAD_TOO_LARGE
          ? "Request body is too large"
          : statusCode === HTTP_STATUS.INTERNAL_SERVER_ERROR
            ? "An unexpected error occurred"
            : error.message,
    code,
  });
};
