const express = require("express");
const router = express.Router();

const sampleController = require("../controllers/sample");
const { validateSample, validateSampleStatusOnly } = require("../validators/sample");

// Add Sample
router.post("/", (req, res, next) => {
  const error = validateSample(req.body);
  if (error) return res.status(400).json({ error });
  next();
}, sampleController.addSample);

// Update Sample Status
router.put("/:id/status", (req, res, next) => {
  const error = validateSampleStatusOnly(req.body.sample_status);

  if (error) {
    return res.status(400).json({
      success: false,
      error
    });
  }

  next();
}, sampleController.updateSampleStatus);

module.exports = router;