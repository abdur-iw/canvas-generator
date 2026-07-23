import { ERROR_CODE } from "../constants/error.constants.js";
import { HTTP_STATUS } from "../constants/http-status.constants.js";
import { AppError } from "./app-error.util.js";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

const parsePositiveInteger = (value, fieldName, defaultValue) => {
  if (value === undefined) return defaultValue;

  if (!/^\d+$/.test(value) || Number(value) < 1) {
    throw new AppError(`${fieldName} must be a positive integer`, {
      statusCode: HTTP_STATUS.BAD_REQUEST,
      code: ERROR_CODE.VALIDATION_ERROR,
    });
  }

  return Number(value);
};

export const getPagination = (query) => {
  const page = parsePositiveInteger(query.page, "page", DEFAULT_PAGE);
  const requestedLimit = parsePositiveInteger(
    query.limit,
    "limit",
    DEFAULT_LIMIT,
  );

  return {
    page,
    limit: Math.min(requestedLimit, MAX_LIMIT),
    offset: (page - 1) * Math.min(requestedLimit, MAX_LIMIT),
  };
};
