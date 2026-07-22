import { generate } from "../utils/uuid.util.js";

export const requestContextMiddleware = (request, response, next) => {
  request.correlationId = generate();
  response.setHeader("X-Request-Id", request.correlationId);
  next();
};
