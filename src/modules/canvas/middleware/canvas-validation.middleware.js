import { ERROR_CODE } from "../../../constants/error.constants.js";
import { HTTP_STATUS } from "../../../constants/http-status.constants.js";
import { AppError } from "../../../utils/app-error.util.js";
import { CANVAS_POLICY } from "../constants/canvas.constants.js";

const validateCanvasName = (value) => {
  if (typeof value !== "string") {
    throwValidationError("name is required");
  }

  const name = value.trim();
  if (!name || name.length > CANVAS_POLICY.MAX_NAME_LENGTH) {
    throwValidationError(
      `name must be between 1 and ${CANVAS_POLICY.MAX_NAME_LENGTH} characters`,
    );
  }

  return name;
};

const throwValidationError = (message) => {
  throw new AppError(message, {
    statusCode: HTTP_STATUS.BAD_REQUEST,
    code: ERROR_CODE.VALIDATION_ERROR,
  });
};

export const canvasValidationMiddleware = (req, res, next) => {
  try {
    req.validatedBody = { name: validateCanvasName(req.body?.name) };
    next();
  } catch (error) {
    next(error);
  }
};
