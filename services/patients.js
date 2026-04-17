const patientModel = require("../models/patients");
const sampleModel = require("../models/sample");

// Create Patient
exports.createPatient = async (data) => {
  const exists = await patientModel.exists(data.patient_id);

  if (exists) {
    throw new Error("Duplicate patient_id");
  }

  return await patientModel.create(data);
};

// List Patients
exports.listPatients = async () => {
  return await patientModel.findAll();
};

// Get Patient by ID
exports.getPatientById = async (patientId) => {
  const patient = await patientModel.findById(patientId);

  if (!patient) {
    throw new Error("Patient not found");
  }

  return patient;
};

// Get Samples for Patient
exports.getPatientSamples = async (patientId) => {
  // Optional: check patient exists
  const exists = await patientModel.exists(patientId);
  if (!exists) {
    throw new Error("Patient not found");
  }

  return await sampleModel.findByPatientId(patientId);
};