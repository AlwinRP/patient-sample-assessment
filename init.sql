CREATE TABLE IF NOT EXISTS patients (
    patient_id VARCHAR(50) PRIMARY KEY,
    patient_name VARCHAR(100) NOT NULL,
    clinic_name VARCHAR(100),
    doctor_name VARCHAR(100),
    case_type VARCHAR(50),
    contact_number VARCHAR(15),
    email VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS samples (
    sample_id VARCHAR(50) PRIMARY KEY,
    patient_id VARCHAR(50),
    barcode VARCHAR(100),
    sample_type VARCHAR(50),
    file_name VARCHAR(255),
    upload_status VARCHAR(20),
    sample_status VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_patient
      FOREIGN KEY(patient_id)
      REFERENCES patients(patient_id)
      ON DELETE CASCADE
);