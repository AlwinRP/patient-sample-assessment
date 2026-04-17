const VALID_SAMPLE_STATUS = ["collected", "processing", "completed", "rejected"];

module.exports = (req, res, next) => {
  const { sample_status } = req.body;

  if (!sample_status || !VALID_SAMPLE_STATUS.includes(sample_status)) {
    return res.status(400).json({
      success: false,
      error: "Invalid sample status",
    });
  }

  next();
};