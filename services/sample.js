const sampleModel = require("../models/sample");
const patientModel = require("../models/patients");

// Add Sample
exports.addSample = async (data) => {
  const sampleExists = await sampleModel.exists(data.sample_id);
  if (sampleExists) {
    throw new Error("Duplicate sample_id");
  }

  const patientExists = await patientModel.exists(data.patient_id);
  if (!patientExists) {
    throw new Error("Patient does not exist");
  }

  return await sampleModel.create(data);
};

// Update Sample Status
exports.updateSampleStatus = async (sampleId, status) => {
  const sample = await sampleModel.findById(sampleId);

  if (!sample) {
    throw new Error("Sample not found");
  }

  return await sampleModel.updateStatus(sampleId, status);
};

// Get Sample (optional helper)
exports.getSampleById = async (sampleId) => {
  const sample = await sampleModel.findById(sampleId);

  if (!sample) {
    throw new Error("Sample not found");
  }

  return sample;
};