# Patient & Sample Intake Service


## Tech Stack

* Node.js (Express)
* PostgreSQL
* Docker & Docker Compose

---

## Setup Instructions

### 1. Clone the Repository

```
git clone https://github.com/your-username/patient-sample-service.git
cd patient-sample
```

---

### 2. Run Using Docker (Recommended)

Make sure Docker is installed, then run:

```
docker-compose up --build
```

This will start:

* Backend → http://localhost:3000
* PostgreSQL → port 5432

---

### 3. Environment Variables

Create a `.env` file (if not using docker env):

```
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=lab_db
```

---

### 4. Database Setup

Tables are automatically created using `init.sql` when the container starts.

---

## API Endpoints

| Method | Endpoint              | Description          |
| ------ | --------------------- | -------------------- |
| POST   | /patients             | Create patient       |
| GET    | /patients             | List patients        |
| GET    | /patients/:id         | Get patient details  |
| POST   | /samples              | Add sample           |
| GET    | /patients/:id/samples | List samples         |
| PUT    | /samples/:id/status   | Update sample status |

---

## Assumptions

1. Each sample is associated with a single file.
2. File storage is assumed to be handled via S3 (design-level, not implemented).
3. Sample status is restricted to:

   * collected
   * processing
   * completed
   * rejected
4. Delete APIs are not implemented as they were not part of requirements.
5. PostgreSQL runs inside Docker for consistency.
6. Backend includes retry logic to handle database readiness.

---

## Design Decisions

## 1. How uploaded files would be stored in s3

1. Client sends file to backend
2. Backend uploads file to S3
3. Backend stores metadata in database

### S3 object key structure
samples/{patient_id}/{sample_id}/{file_name}

## 2. IAM permissions
Access to S3 is controlled using AWS IAM with least-privilege principles.
### Example policy
{
    "Effect": "Allow", 
    "Action": [ "s3:PutObject", "s3:GetObject", "s3:DeleteObject" ],
}

Using IAM roles will restrict access to the s3 bucket. 

## 3. EC2 vs Lambda
### Use EC2 when:
1. Needed control over full server
2. It is a long running service

### Use lambda when:
1. Server management is not needed
2. Auto-scaling is needed
3. less cost because of pay-per-use

Lambda is preferred because:

- APIs are request-based
- Automatic scaling is beneficial
- Lower operational overhead

## How metadata would be stored

The metadata would be stored in postgresql

We can create a seperate table sample_metadata with example fields below:
- file_id
- sample_id
- file_name
- created_At
- file_size
- version
- storage_path(s3)

This supports:
- More files
- File versioning

## How dev and prod environments would be separated
Different environments are configured using environment variables.
- .env.development
- .env.production

This helps to seperate development-db and production-db configs

Benefits
- Isolation of environments
- Safer deployments
- Easier debugging

---

## How to Test

Use Postman or curl:

Example:

```
POST /patients
POST /samples
GET /patients
```

---

## Conclusion

The system is designed to be simple yet scalable, with clear separation of concerns and production-oriented practices such as containerization, structured logging, and environment configuration.
