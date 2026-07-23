import { getRequiredEnvironmentVariable } from "./environment.config.js";

export const jwtConfig = Object.freeze({
  secret: getRequiredEnvironmentVariable("JWT_SECRET"),
  expiresIn: getRequiredEnvironmentVariable("JWT_EXPIRES_IN"),
});
