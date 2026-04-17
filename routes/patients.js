const express = require("express");
const router = express.Router();

const patientController = require("../controllers/patients");
const { validatePatient } = require("../validators/patients");

// Create Patient
router.post("/", (req, res, next) => {
  const error = validatePatient(req.body);
  if (error) return res.status(400).json({ error });
  next();
}, patientController.createPatient);

// List Patients
router.get("/", patientController.listPatients);

// Get Patient Details
router.get("/:id", patientController.getPatient);

// List Samples for a Patient
router.get("/:id/samples", patientController.getPatientSamples);

module.exports = router;