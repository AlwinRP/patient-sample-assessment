const patientService = require("../services/patients");

// Create Patient
exports.createPatient = async (req, res, next) => {
  try {
    const data = await patientService.createPatient(req.body);

    res.status(201).json({
      success: true,
      data
    });
  } catch (err) {
    next(err);
  }
};

// List Patients
exports.listPatients = async (req, res, next) => {
  try {
    const data = await patientService.listPatients();

    res.json({
      success: true,
      data
    });
  } catch (err) {
    next(err);
  }
};

// Get Patient Details
exports.getPatient = async (req, res, next) => {
  try {
    const data = await patientService.getPatientById(req.params.id);

    res.json({
      success: true,
      data
    });
  } catch (err) {
    next(err);
  }
};

// Get Patient Samples
exports.getPatientSamples = async (req, res, next) => {
  try {
    const data = await patientService.getPatientSamples(req.params.id);

    res.json({
      success: true,
      data
    });
  } catch (err) {
    next(err);
  }
};