export class AppError extends Error {
  constructor(message, { statusCode, code, cause } = {}) {
    super(message, { cause });
    this.name = "AppError";
    this.statusCode = statusCode;
    this.code = code;
  }
}
