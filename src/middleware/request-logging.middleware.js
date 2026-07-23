export const requestLoggingMiddleware = (req, res, next) => {
  const startedAt = process.hrtime.bigint();

  res.on("finish", () => {
    const durationMilliseconds =
      Number(process.hrtime.bigint() - startedAt) / 1e6;

    console.info({
      correlationId: req.correlationId,
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      durationMilliseconds: Number(durationMilliseconds.toFixed(2)),
      userId: req.user?.id,
    });
  });

  next();
};
