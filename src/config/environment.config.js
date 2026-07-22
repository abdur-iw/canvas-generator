const REQUIRED_VARIABLES = [
  "PORT",
  "DB_HOST",
  "DB_PORT",
  "DB_NAME",
  "DB_USER",
  "DB_PASSWORD",
  "DB_CONNECTION_LIMIT",
  "DB_QUEUE_LIMIT",
  "JWT_SECRET",
  "JWT_EXPIRES_IN",
  "BCRYPT_SALT_ROUNDS",
  "PORTKEY_API_KEY",
  "BUSINESS_IDEA_PROMPT_ID",
  "CANVAS_GENERATION_PROMPT_ID",
];

const getRequiredEnvironmentVariable = (name) => {
  const value = process.env[name];

  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
};

const validateEnvironment = () => {
  REQUIRED_VARIABLES.forEach(getRequiredEnvironmentVariable);
};

validateEnvironment();

export const environmentConfig = Object.freeze({
  port: Number(getRequiredEnvironmentVariable("PORT")),
  database: Object.freeze({
    host: getRequiredEnvironmentVariable("DB_HOST"),
    port: Number(getRequiredEnvironmentVariable("DB_PORT")),
    name: getRequiredEnvironmentVariable("DB_NAME"),
    user: getRequiredEnvironmentVariable("DB_USER"),
    password: getRequiredEnvironmentVariable("DB_PASSWORD"),
    connectionLimit: Number(
      getRequiredEnvironmentVariable("DB_CONNECTION_LIMIT"),
    ),
    queueLimit: Number(getRequiredEnvironmentVariable("DB_QUEUE_LIMIT")),
  }),
  jwt: Object.freeze({
    secret: getRequiredEnvironmentVariable("JWT_SECRET"),
    expiresIn: getRequiredEnvironmentVariable("JWT_EXPIRES_IN"),
  }),
  bcryptSaltRounds: Number(
    getRequiredEnvironmentVariable("BCRYPT_SALT_ROUNDS"),
  ),
  portkey: Object.freeze({
    apiKey: getRequiredEnvironmentVariable("PORTKEY_API_KEY"),
    businessIdeaPromptId: getRequiredEnvironmentVariable(
      "BUSINESS_IDEA_PROMPT_ID",
    ),
    canvasGenerationPromptId: getRequiredEnvironmentVariable(
      "CANVAS_GENERATION_PROMPT_ID",
    ),
  }),
});
