import express from "express";

import { REQUEST_BODY_LIMIT } from "./constants/app.constants.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
import { notFoundMiddleware } from "./middleware/not-found.middleware.js";
import { requestContextMiddleware } from "./middleware/request-context.middleware.js";
import { requestLoggingMiddleware } from "./middleware/request-logging.middleware.js";
import { authRouter } from "./modules/auth/auth.routes.js";
import { businessIdeaRouter } from "./modules/business-idea/business-idea.routes.js";
import { categoryRouter } from "./modules/canvas/category.routes.js";
import { canvasGenerationRouter } from "./modules/canvas-generation/canvas-generation.routes.js";
import { canvasRouter } from "./modules/canvas/canvas.routes.js";

export const app = express();

app.use(requestContextMiddleware);
app.use(requestLoggingMiddleware);
app.use(express.json({ limit: REQUEST_BODY_LIMIT }));
app.use("/api/auth", authRouter);
app.use("/api/canvas-types", canvasRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/business-ideas", businessIdeaRouter);
app.use("/api/canvas-generations", canvasGenerationRouter);
app.use(notFoundMiddleware);
app.use(errorMiddleware);
