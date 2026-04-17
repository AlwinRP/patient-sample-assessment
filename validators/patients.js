const validator = require("validator");

exports.validatePatient = (data) => {
  const {
    patient_id,
    patient_name,
    email
  } = data;

  if (!patient_id || !patient_name) {
    return "patient_id and patient_name are required";
  }

  if (email && !validator.isEmail(email)) {
    return "Invalid email format";
  }

  return null;
};