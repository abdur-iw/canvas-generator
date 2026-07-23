import { ERROR_CODE } from "../constants/error.constants.js";
import { HTTP_STATUS } from "../constants/http-status.constants.js";

export const notFoundMiddleware = (req, res) => {
  res.status(HTTP_STATUS.NOT_FOUND).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} was not found`,
    code: ERROR_CODE.ROUTE_NOT_FOUND,
  });
};
