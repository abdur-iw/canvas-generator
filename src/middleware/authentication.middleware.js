import jwt from "jsonwebtoken";
import { jwtConfig } from "../config/jwt.config.js";
import { ERROR_CODE } from "../constants/error.constants.js";
import { HTTP_STATUS } from "../constants/http-status.constants.js";
import { AppError } from "../utils/app-error.util.js";

export const authenticate = (request, response, next) => {
  try {
    const match = /^Bearer ([^\s]+)$/.exec(request.get("Authorization") ?? "");
    if (!match)
      throw new AppError("A valid bearer token is required", {
        statusCode: HTTP_STATUS.UNAUTHORIZED,
        code: request.get("Authorization")
          ? ERROR_CODE.INVALID_TOKEN_FORMAT
          : ERROR_CODE.MISSING_TOKEN,
      });
    const payload = jwt.verify(match[1], jwtConfig.secret);
    if (typeof payload.sub !== "string" || typeof payload.email !== "string")
      throw new Error("Invalid token payload");
    request.user = { id: payload.sub, email: payload.email };
    next();
  } catch (error) {
    next(
      error.name === "TokenExpiredError"
        ? new AppError("The access token has expired", {
            statusCode: HTTP_STATUS.UNAUTHORIZED,
            code: ERROR_CODE.TOKEN_EXPIRED,
          })
        : error instanceof AppError
          ? error
          : new AppError("The access token is invalid", {
              statusCode: HTTP_STATUS.UNAUTHORIZED,
              code: ERROR_CODE.INVALID_TOKEN,
            }),
    );
  }
};
