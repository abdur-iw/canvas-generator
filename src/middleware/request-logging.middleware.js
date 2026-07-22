export const requestLoggingMiddleware = (request, response, next) => {
  const startedAt = process.hrtime.bigint();

  response.on("finish", () => {
    const durationMilliseconds =
      Number(process.hrtime.bigint() - startedAt) / 1e6;

    console.info({
      correlationId: request.correlationId,
      method: request.method,
      path: request.originalUrl,
      status: response.statusCode,
      durationMilliseconds: Number(durationMilliseconds.toFixed(2)),
      userId: request.user?.id,
    });
  });

  next();
};
