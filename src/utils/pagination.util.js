import { ERROR_CODE } from "../constants/error.constants.js";
import { HTTP_STATUS } from "../constants/http-status.constants.js";
import { PAGINATION_POLICY } from "../constants/pagination.constants.js";
import { AppError } from "./app-error.util.js";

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
  const page = parsePositiveInteger(
    query.page,
    "page",
    PAGINATION_POLICY.DEFAULT_PAGE,
  );
  const requestedLimit = parsePositiveInteger(
    query.limit,
    "limit",
    PAGINATION_POLICY.DEFAULT_LIMIT,
  );
  const limit = Math.min(requestedLimit, PAGINATION_POLICY.MAX_LIMIT);

  return {
    page,
    limit,
    offset: (page - 1) * limit,
  };
};
