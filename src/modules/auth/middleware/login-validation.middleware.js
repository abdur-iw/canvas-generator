import { email, requiredString } from "../utils/auth-validation.util.js";

export const loginValidationMiddleware = (request, response, next) => {
  try {
    request.validatedBody = {
      email: email(request.body?.email),
      password: requiredString(request.body?.password, "Password"),
    };
    next();
  } catch (error) {
    next(error);
  }
};
