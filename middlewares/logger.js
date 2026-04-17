const logger = require("../config/logger");
const { randomUUID } = require("crypto");

module.exports = (req, res, next) => {
  const requestId = randomUUID();  
  const start = Date.now();

  req.requestId = requestId;

  logger.info("Incoming Request", {
    requestId,
    method: req.method,
    url: req.originalUrl,
    body: req.body
  });

  res.on("finish", () => {
    const duration = Date.now() - start;

    logger.info("Request Completed", {
      requestId,
      status: res.statusCode,
      duration: `${duration}ms`
    });
  });

  next();
};