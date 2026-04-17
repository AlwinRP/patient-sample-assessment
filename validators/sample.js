const VALID_SAMPLE_STATUS = ["collected", "processing", "completed", "rejected"];

exports.validateSample = (data) => {
  const {
    sample_id,
    patient_id,
    sample_status
  } = data;

  if (!sample_id || !patient_id) {
    return "sample_id and patient_id are required";
  }

  if (sample_status && !VALID_SAMPLE_STATUS.includes(sample_status)) {
    return "Invalid sample status";
  }

  return null;
};

exports.validateSampleStatusOnly = (status) => {
  if (!VALID_SAMPLE_STATUS.includes(status)) {
    return "Invalid sample status";
  }
  return null;
};
