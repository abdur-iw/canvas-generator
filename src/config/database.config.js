import {
  getRequiredEnvironmentVariable,
  getRequiredNumberEnvironmentVariable,
} from "./environment.config.js";

export const databaseConfig = Object.freeze({
  host: getRequiredEnvironmentVariable("DB_HOST"),
  port: getRequiredNumberEnvironmentVariable("DB_PORT"),
  name: getRequiredEnvironmentVariable("DB_NAME"),
  user: getRequiredEnvironmentVariable("DB_USER"),
  password: getRequiredEnvironmentVariable("DB_PASSWORD"),
  connectionLimit: getRequiredNumberEnvironmentVariable("DB_CONNECTION_LIMIT"),
  queueLimit: getRequiredNumberEnvironmentVariable("DB_QUEUE_LIMIT"),
});
