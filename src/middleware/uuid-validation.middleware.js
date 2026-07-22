import { ERROR_CODE } from "../constants/error.constants.js";
import { HTTP_STATUS } from "../constants/http-status.constants.js";
import { AppError } from "../utils/app-error.util.js";
import { isValid } from "../utils/uuid.util.js";

export const validateUuidParams =
  (...parameterNames) =>
  (request, response, next) => {
    try {
      const invalidParameter = parameterNames.find(
        (parameterName) => !isValid(request.params[parameterName]),
      );

      if (invalidParameter) {
        throw new AppError(`Invalid UUID: ${invalidParameter}`, {
          statusCode: HTTP_STATUS.BAD_REQUEST,
          code: ERROR_CODE.INVALID_UUID,
        });
      }

      next();
    } catch (error) {
      next(error);
    }
  };
