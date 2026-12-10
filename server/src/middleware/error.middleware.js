export const errorHandler = (err, req, res, next) => {
  void next;

  if (process.env.NODE_ENV !== 'production') {
    console.error({
      method: req.method,
      path: req.originalUrl,
      error: err,
    });
  }

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: statusCode === 500 ? 'Internal server error.' : err.message,
  });
};
