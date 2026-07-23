import {
  email,
  password,
  requiredString,
  throwValidationError,
} from "../utils/auth-validation.util.js";

export const registrationValidationMiddleware = (request, response, next) => {
  try {
    const name = requiredString(request.body?.name, "Name").trim();
    if (!name || name.length > 100) {
      throwValidationError("Name must be between 1 and 100 characters");
    }
    request.validatedBody = {
      name,
      email: email(request.body?.email),
      password: password(request.body?.password),
    };
    next();
  } catch (error) {
    next(error);
  }
};
