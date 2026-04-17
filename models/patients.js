const db = require("../config/db");

const TABLE_NAME = "patients";

// Schema reference (for clarity)
const patientFields = [
  "patient_id",
  "patient_name",
  "clinic_name",
  "doctor_name",
  "case_type",
  "contact_number",
  "email",
  "created_at"
];

// Create patient
exports.create = async (data) => {
  const query = `
    INSERT INTO ${TABLE_NAME}
    (patient_id, patient_name, clinic_name, doctor_name, case_type, contact_number, email)
    VALUES ($1,$2,$3,$4,$5,$6,$7)
    RETURNING *;
  `;

  const values = [
    data.patient_id,
    data.patient_name,
    data.clinic_name || null,
    data.doctor_name || null,
    data.case_type || null,
    data.contact_number || null,
    data.email || null
  ];

  const result = await db.query(query, values);
  return result.rows[0];
};

// Find by ID
exports.findById = async (patientId) => {
  const result = await db.query(
    `SELECT * FROM ${TABLE_NAME} WHERE patient_id=$1`,
    [patientId]
  );
  return result.rows[0];
};

// Get all patients
exports.findAll = async () => {
  const result = await db.query(
    `SELECT * FROM ${TABLE_NAME} ORDER BY created_at DESC`
  );
  return result.rows;
};

// Check existence
exports.exists = async (patientId) => {
  const result = await db.query(
    `SELECT 1 FROM ${TABLE_NAME} WHERE patient_id=$1`,
    [patientId]
  );
  return result.rows.length > 0;
};