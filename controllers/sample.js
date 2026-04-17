const sampleService = require("../services/sample");

// Add Sample
exports.addSample = async (req, res, next) => {
  try {
    const data = await sampleService.addSample(req.body);

    res.status(201).json({
      success: true,
      data
    });
  } catch (err) {
    next(err);
  }
};

// Update Sample Status
exports.updateSampleStatus = async (req, res, next) => {
  try {
    const data = await sampleService.updateSampleStatus(
      req.params.id,
      req.body.sample_status
    );

    res.json({
      success: true,
      data
    });
  } catch (err) {
    next(err);
  }
};