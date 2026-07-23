import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { HealthService } from "./health.service.js";

export class HealthController {
  constructor() {
    this.healthService = new HealthService();
  }

  getHealth = async (request, response, next) => {
    try {
      const health = await this.healthService.getHealthStatus();
      response.status(HTTP_STATUS.OK).json({ success: true, data: health });
    } catch (error) {
      next(error);
    }
  };
}
