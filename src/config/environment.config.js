export const getRequiredEnvironmentVariable = (name) => {
  const value = process.env[name];

  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
};

export const getRequiredNumberEnvironmentVariable = (name) => {
  const value = Number(getRequiredEnvironmentVariable(name));

  if (!Number.isFinite(value)) {
    throw new Error(`Environment variable must be numeric: ${name}`);
  }

  return value;
};
