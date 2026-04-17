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