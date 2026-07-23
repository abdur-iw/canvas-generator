import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { appConfig } from "../../config/app.config.js";
import { jwtConfig } from "../../config/jwt.config.js";
import { ERROR_CODE } from "../../constants/error.constants.js";
import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { AppError } from "../../utils/app-error.util.js";
import { generate } from "../../utils/uuid.util.js";
import { UserService } from "../user/user.service.js";

export class AuthService {
  constructor() {
    this.userService = new UserService();
  }

  register = async ({ name, email, password }) => {
    const existingUser = await this.userService.findUserBy({
      attribute: "email",
      value: email,
    });
    if (existingUser)
      throw new AppError("An account with this email already exists", {
        statusCode: HTTP_STATUS.CONFLICT,
        code: ERROR_CODE.EMAIL_ALREADY_EXISTS,
      });
    const id = generate();
    const passwordHash = await bcrypt.hash(
      password,
      appConfig.bcryptSaltRounds,
    );
    await this.userService.createUser({
      id,
      name,
      email,
      password: passwordHash,
    });
    return this.userService.toSafeUser(
      { id, name, email, created_at: new Date() },
      { includeCreatedAt: true },
    );
  };

  login = async ({ email, password }) => {
    const user = await this.userService.findUserBy({
      attribute: "email",
      value: email,
    });
    if (
      !user ||
      user.disabled ||
      !(await bcrypt.compare(password, user.password))
    ) {
      throw new AppError("Invalid email or password", {
        statusCode: HTTP_STATUS.UNAUTHORIZED,
        code: ERROR_CODE.INVALID_CREDENTIALS,
      });
    }
    return {
      token: jwt.sign({ sub: user.id, email: user.email }, jwtConfig.secret, {
        expiresIn: jwtConfig.expiresIn,
      }),
      user: this.userService.toSafeUser(user),
    };
  };

  getCurrentUser = async (userId) => {
    const user = await this.userService.findUserBy({
      attribute: "id",
      value: userId,
    });
    if (!user || user.disabled)
      throw new AppError("Authentication is no longer valid", {
        statusCode: HTTP_STATUS.UNAUTHORIZED,
        code: ERROR_CODE.INVALID_TOKEN,
      });
    return this.userService.toSafeUser(user);
  };
}
