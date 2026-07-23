import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { AuthService } from "./auth.service.js";

export class AuthController {
  constructor() {
    this.authService = new AuthService();
  }
  registerUser = async (req, res, next) => {
    try {
      const user = await this.authService.register(req.validatedBody);
      res.status(HTTP_STATUS.CREATED).json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  };
  loginUser = async (req, res, next) => {
    try {
      const session = await this.authService.login(req.validatedBody);
      res.status(HTTP_STATUS.OK).json({ success: true, data: session });
    } catch (error) {
      next(error);
    }
  };
  getMe = async (req, res, next) => {
    try {
      const user = await this.authService.getCurrentUser(req.user.id);
      res.status(HTTP_STATUS.OK).json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  };
}
