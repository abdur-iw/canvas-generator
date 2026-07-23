import { getRequiredNumberEnvironmentVariable } from "./environment.config.js";

export const appConfig = Object.freeze({
  port: getRequiredNumberEnvironmentVariable("PORT"),
  bcryptSaltRounds: getRequiredNumberEnvironmentVariable("BCRYPT_SALT_ROUNDS"),
  authRateLimit: Object.freeze({
    windowMilliseconds: getRequiredNumberEnvironmentVariable(
      "AUTH_RATE_LIMIT_WINDOW_MS",
    ),
    maxAttempts: getRequiredNumberEnvironmentVariable(
      "AUTH_RATE_LIMIT_MAX_ATTEMPTS",
    ),
  }),
});
