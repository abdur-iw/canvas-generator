import {
  email,
  password,
  requiredString,
  throwValidationError,
} from "../utils/auth-validation.util.js";

export const registrationValidationMiddleware = (req, res, next) => {
  try {
    const name = requiredString(req.body?.name, "Name").trim();
    if (!name || name.length > 100) {
      throwValidationError("Name must be between 1 and 100 characters");
    }
    req.validatedBody = {
      name,
      email: email(req.body?.email),
      password: password(req.body?.password),
    };
    next();
  } catch (error) {
    next(error);
  }
};
