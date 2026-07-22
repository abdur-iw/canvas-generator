import { getHealthStatus } from "./health.service.js";
import { HTTP_STATUS } from "../../constants/http-status.constants.js";

export const getHealth = async (request, response, next) => {
  try {
    const health = await getHealthStatus();
    response.status(HTTP_STATUS.OK).json({ success: true, data: health });
  } catch (error) {
    next(error);
  }
};
