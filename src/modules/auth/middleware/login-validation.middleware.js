import { email, requiredString } from "../utils/auth-validation.util.js";

export const loginValidationMiddleware = (req, res, next) => {
  try {
    req.validatedBody = {
      email: email(req.body?.email),
      password: requiredString(req.body?.password, "Password"),
    };
    next();
  } catch (error) {
    next(error);
  }
};
