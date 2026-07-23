import { Router } from "express";

import { authenticate } from "../../middleware/authentication.middleware.js";
import { AuthController } from "./auth.controller.js";
import { authRateLimitMiddleware } from "./middleware/auth-rate-limit.middleware.js";
import { loginValidationMiddleware } from "./middleware/login-validation.middleware.js";
import { registrationValidationMiddleware } from "./middleware/registration-validation.middleware.js";

export const authRouter = Router();
const authController = new AuthController();

authRouter.post(
  "/register",
  authRateLimitMiddleware,
  registrationValidationMiddleware,
  authController.registerUser,
);
authRouter.post(
  "/login",
  authRateLimitMiddleware,
  loginValidationMiddleware,
  authController.loginUser,
);
authRouter.get("/me", authenticate, authController.getMe);
