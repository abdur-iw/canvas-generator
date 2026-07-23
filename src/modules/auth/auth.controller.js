import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { AuthService } from "./auth.service.js";

export class AuthController {
  constructor() {
    this.authService = new AuthService();
  }
  registerUser = async (request, response, next) => {
    try {
      const user = await this.authService.register(request.validatedBody);
      response.status(HTTP_STATUS.CREATED).json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  };
  loginUser = async (request, response, next) => {
    try {
      const session = await this.authService.login(request.validatedBody);
      response.status(HTTP_STATUS.OK).json({ success: true, data: session });
    } catch (error) {
      next(error);
    }
  };
  getMe = async (request, response, next) => {
    try {
      const user = await this.authService.getCurrentUser(request.user.id);
      response.status(HTTP_STATUS.OK).json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  };
}
