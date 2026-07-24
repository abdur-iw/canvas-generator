import { PASSWORD_POLICY } from "../../../constants/app.constants.js";
import { ERROR_CODE } from "../../../constants/error.constants.js";
import { HTTP_STATUS } from "../../../constants/http-status.constants.js";
import { AppError } from "../../../utils/app-error.util.js";
import { USER_POLICY } from "../../user/constants/user.constants.js";
import { isValidEmail, normalizeEmail } from "../../user/utils/user.util.js";

export const throwValidationError = (message) => {
  throw new AppError(message, {
    statusCode: HTTP_STATUS.BAD_REQUEST,
    code: ERROR_CODE.VALIDATION_ERROR,
  });
};

export const requiredString = (value, name) => {
  if (typeof value !== "string") throwValidationError(`${name} is required`);
  return value;
};

export const email = (value) => {
  const normalized = normalizeEmail(requiredString(value, "Email"));

  if (
    normalized.length > USER_POLICY.MAX_EMAIL_LENGTH ||
    !isValidEmail(normalized)
  ) {
    throwValidationError("Email must be a valid email address");
  }

  return normalized;
};

export const password = (value) => {
  const result = requiredString(value, "Password");

  if (
    result.length < PASSWORD_POLICY.MIN_LENGTH ||
    result.length > PASSWORD_POLICY.MAX_LENGTH ||
    !/[a-z]/.test(result) ||
    !/[A-Z]/.test(result) ||
    !/\d/.test(result)
  ) {
    throwValidationError(
      "Password must contain uppercase, lowercase, and numeric characters",
    );
  }

  return result;
};
