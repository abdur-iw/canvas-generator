import { ERROR_CODE } from "../../../constants/error.constants.js";
import { HTTP_STATUS } from "../../../constants/http-status.constants.js";
import { AppError } from "../../../utils/app-error.util.js";
import { isValid } from "../../../utils/uuid.util.js";
import { CATEGORY_POLICY } from "../constants/category.constants.js";

const validateCategoryName = (value) => {
  if (typeof value !== "string") {
    throwValidationError("name is required");
  }

  const name = value.trim();
  if (!name || name.length > CATEGORY_POLICY.MAX_NAME_LENGTH) {
    throwValidationError(
      `name must be between 1 and ${CATEGORY_POLICY.MAX_NAME_LENGTH} characters`,
    );
  }

  return name;
};

const validateCategoryCode = (value) => {
  if (typeof value !== "string") {
    throwValidationError("code is required");
  }

  const code = value.trim().toUpperCase();
  if (
    !code ||
    code.length > CATEGORY_POLICY.MAX_CODE_LENGTH ||
    !CATEGORY_POLICY.CODE_PATTERN.test(code)
  ) {
    throwValidationError(
      `code must match ${CATEGORY_POLICY.CODE_PATTERN.source}`,
    );
  }

  return code;
};

const throwValidationError = (message) => {
  throw new AppError(message, {
    statusCode: HTTP_STATUS.BAD_REQUEST,
    code: ERROR_CODE.VALIDATION_ERROR,
  });
};

export const categoryCreateValidationMiddleware = (req, res, next) => {
  try {
    const canvasTypeId = req.body?.canvasTypeId;
    if (!isValid(canvasTypeId)) {
      throwValidationError("canvasTypeId must be a UUID");
    }

    req.validatedBody = {
      canvasTypeId,
      code: validateCategoryCode(req.body?.code),
      name: validateCategoryName(req.body?.name),
    };
    next();
  } catch (error) {
    next(error);
  }
};

export const categoryUpdateValidationMiddleware = (req, res, next) => {
  try {
    req.validatedBody = { name: validateCategoryName(req.body?.name) };
    next();
  } catch (error) {
    next(error);
  }
};

export const categoryQueryValidationMiddleware = (req, res, next) => {
  try {
    const canvasTypeId = req.query.canvasTypeId;
    if (!isValid(canvasTypeId)) {
      throwValidationError("canvasTypeId must be a UUID");
    }

    req.validatedQuery = { canvasTypeId };
    next();
  } catch (error) {
    next(error);
  }
};
