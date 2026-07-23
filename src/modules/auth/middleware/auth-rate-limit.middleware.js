import { appConfig } from "../../../config/app.config.js";
import { ERROR_CODE } from "../../../constants/error.constants.js";
import { HTTP_STATUS } from "../../../constants/http-status.constants.js";
import { AppError } from "../../../utils/app-error.util.js";
import { normalizeEmail } from "../../user/utils/user.util.js";

const attemptsByKey = new Map();

export const authRateLimitMiddleware = (request, response, next) => {
  try {
    const now = Date.now();
    const expiresAt = now + appConfig.authRateLimit.windowMilliseconds;
    const email = request.body?.email;
    const keys = [
      `ip:${request.ip}`,
      ...(typeof email === "string" && email.trim()
        ? [`email:${normalizeEmail(email)}`]
        : []),
    ];
    const attempt = keys
      .map((key) => attemptsByKey.get(key))
      .find((item) => item?.expiresAt > now);
    if (attempt && attempt.count >= appConfig.authRateLimit.maxAttempts) {
      response.setHeader(
        "Retry-After",
        Math.max(1, Math.ceil((attempt.expiresAt - now) / 1000)),
      );
      throw new AppError("Too many authentication attempts", {
        statusCode: HTTP_STATUS.TOO_MANY_REQUESTS,
        code: ERROR_CODE.RATE_LIMIT_EXCEEDED,
      });
    }
    keys.forEach((key) =>
      attemptsByKey.set(key, {
        count:
          attemptsByKey.get(key)?.expiresAt > now
            ? attemptsByKey.get(key).count + 1
            : 1,
        expiresAt:
          attemptsByKey.get(key)?.expiresAt > now
            ? attemptsByKey.get(key).expiresAt
            : expiresAt,
      }),
    );
    next();
  } catch (error) {
    next(error);
  }
};
