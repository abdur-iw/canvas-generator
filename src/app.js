import express from "express";

import { errorMiddleware } from "./middleware/error.middleware.js";
import { notFoundMiddleware } from "./middleware/not-found.middleware.js";
import { requestContextMiddleware } from "./middleware/request-context.middleware.js";
import { requestLoggingMiddleware } from "./middleware/request-logging.middleware.js";
import { authRouter } from "./modules/auth/auth.routes.js";
import { healthRouter } from "./modules/health/health.routes.js";

export const app = express();

app.use(express.json());
app.use(requestContextMiddleware);
app.use(requestLoggingMiddleware);
app.use("/api/auth", authRouter);
app.use("/api", healthRouter);
app.use(notFoundMiddleware);
app.use(errorMiddleware);
