import { generate } from "../utils/uuid.util.js";

export const requestContextMiddleware = (req, res, next) => {
  req.correlationId = generate();
  res.setHeader("X-Request-Id", req.correlationId);
  next();
};
