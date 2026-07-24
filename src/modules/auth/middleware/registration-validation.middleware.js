import {
  email,
  password,
  requiredString,
  throwValidationError,
} from "../utils/auth-validation.util.js";
import { USER_POLICY } from "../../user/constants/user.constants.js";

export const registrationValidationMiddleware = (req, res, next) => {
  try {
    const name = requiredString(req.body?.name, "Name").trim();
    if (!name || name.length > USER_POLICY.MAX_NAME_LENGTH) {
      throwValidationError(
        `Name must be between 1 and ${USER_POLICY.MAX_NAME_LENGTH} characters`,
      );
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
