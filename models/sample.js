const db = require("../config/db");

const TABLE_NAME = "samples";

const sampleFields = [
  "sample_id",
  "patient_id",
  "barcode",
  "sample_type",
  "file_name",
  "upload_status",
  "sample_status",
  "created_at"
];

// Create sample
exports.create = async (data) => {
  const query = `
    INSERT INTO ${TABLE_NAME}
    (sample_id, patient_id, barcode, sample_type, file_name, upload_status, sample_status)
    VALUES ($1,$2,$3,$4,$5,$6,$7)
    RETURNING *;
  `;

  const values = [
    data.sample_id,
    data.patient_id,
    data.barcode || null,
    data.sample_type || null,
    data.file_name || null,
    data.upload_status || "pending",
    data.sample_status || "collected"
  ];

  const result = await db.query(query, values);
  return result.rows[0];
};

// Find by ID
exports.findById = async (sampleId) => {
  const result = await db.query(
    `SELECT * FROM ${TABLE_NAME} WHERE sample_id=$1`,
    [sampleId]
  );
  return result.rows[0];
};

// Get samples by patient
exports.findByPatientId = async (patientId) => {
  const result = await db.query(
    `SELECT * FROM ${TABLE_NAME} WHERE patient_id=$1 ORDER BY created_at DESC`,
    [patientId]
  );
  return result.rows;
};

// Update sample status
exports.updateStatus = async (sampleId, status) => {
  const result = await db.query(
    `UPDATE ${TABLE_NAME} 
     SET sample_status=$1 
     WHERE sample_id=$2 
     RETURNING *`,
    [status, sampleId]
  );
  return result.rows[0];
};

// Check existence
exports.exists = async (sampleId) => {
  const result = await db.query(
    `SELECT 1 FROM ${TABLE_NAME} WHERE sample_id=$1`,
    [sampleId]
  );
  return result.rows.length > 0;
};