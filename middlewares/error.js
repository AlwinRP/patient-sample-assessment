const logger = require("../config/logger");

module.exports = (err, req, res, next) => {
  logger.error("Error Occurred", {
    requestId: req.requestId,
    message: err.message,
    stack: err.stack,
    url: req.originalUrl,
    method: req.method
  });

  let statusCode = 500;
  let message = "Internal Server Error";

  if (err.message.includes("not found")) {
    statusCode = 404;
    message = err.message;
  } else if (
    err.message.includes("Duplicate") ||
    err.message.includes("Invalid") ||
    err.message.includes("required") ||
    err.message.includes("exist")
  ) {
    statusCode = 400;
    message = err.message;
  }

  res.status(statusCode).json({
    success: false,
    error: message,
    requestId: req.requestId // 🔥 helpful for debugging
  });
};