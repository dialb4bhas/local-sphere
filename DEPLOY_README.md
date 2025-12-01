# Deployment Guide

## Prerequisites

- Node.js 18+
- pnpm 8+
- AWS CLI v2
- AWS CDK v2

## Local Development

### 1. Setup

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build

# Run tests
pnpm test
```

### 2. Local Mock Servers

```bash
# Start listings mock server
cd packages/backend-listings
pnpm mock-server

# Start devices mock server (separate terminal)
cd packages/backend-devices  
pnpm mock-server

# Start frontend (separate terminal)
cd packages/web-frontend
pnpm dev
```

### 3. LocalStack Testing

```bash
# Start LocalStack
cd packages/backend-listings
pnpm localstack:up

# Run integration tests
pnpm test:integration

# Cleanup
pnpm localstack:down
```

## Environment Deployments

### Test AWS Account (dev/test/stage)

#### 1. Configure AWS Profile

```bash
# Configure test account profile
aws configure --profile test-account
# Enter test account credentials

# Set environment
export AWS_PROFILE=test-account
export CDK_DEFAULT_REGION=us-east-1
```

#### 2. Deploy Development Environment

```bash
cd packages/infra

# Bootstrap CDK (first time only)
cdk bootstrap --profile test-account

# Deploy dev stack
cdk deploy HomeBusinessStack-dev \
  --context environment=dev \
  --context budgetLimit=50 \
  --context alertEmail=dev-alerts@company.com \
  --profile test-account
```

#### 3. Deploy Test Environment

```bash
# Deploy test stack
cdk deploy HomeBusinessStack-test \
  --context environment=test \
  --context budgetLimit=75 \
  --context alertEmail=test-alerts@company.com \
  --profile test-account
```

#### 4. Deploy Staging Environment

```bash
# Deploy staging stack
cdk deploy HomeBusinessStack-stage \
  --context environment=stage \
  --context budgetLimit=100 \
  --context alertEmail=stage-alerts@company.com \
  --profile test-account
```

### Production AWS Account

#### 1. Configure Production Profile

```bash
# Configure production account profile
aws configure --profile production
# Enter production credentials

# Set environment
export AWS_PROFILE=production
export CDK_DEFAULT_REGION=us-east-1
```

#### 2. Deploy Production Stack

```bash
cd packages/infra

# Bootstrap CDK (first time only)
cdk bootstrap --profile production

# Deploy production stack
cdk deploy HomeBusinessStack-prod \
  --context environment=prod \
  --context budgetLimit=500 \
  --context alertEmail=prod-alerts@company.com \
  --require-approval never \
  --profile production
```

#### 3. Verify Production Deployment

```bash
# Check stack status
aws cloudformation describe-stacks \
  --stack-name HomeBusinessStack-prod \
  --profile production

# Test API endpoints
curl https://api-id.execute-api.us-east-1.amazonaws.com/prod/v1/listings

# Check CloudWatch dashboard
aws cloudwatch get-dashboard \
  --dashboard-name HomeBusinessMarketplace \
  --profile production
```

## Backup Stack (Different Region)

### 1. Deploy Backup in us-west-2

```bash
# Set backup region
export CDK_DEFAULT_REGION=us-west-2

# Bootstrap backup region
cdk bootstrap \
  --profile production \
  --region us-west-2

# Deploy backup stack
cdk deploy HomeBusinessStack-backup \
  --context environment=backup \
  --context budgetLimit=200 \
  --context alertEmail=backup-alerts@company.com \
  --region us-west-2 \
  --profile production
```

### 2. Configure Cross-Region Replication

```bash
# Enable DynamoDB Global Tables (manual step)
aws dynamodb create-global-table \
  --global-table-name ListingsTable \
  --replication-group RegionName=us-east-1 RegionName=us-west-2 \
  --profile production

aws dynamodb create-global-table \
  --global-table-name DeviceTable \
  --replication-group RegionName=us-east-1 RegionName=us-west-2 \
  --profile production
```

### 3. Setup Route 53 Health Checks

```bash
# Create health check for primary region
aws route53 create-health-check \
  --caller-reference primary-$(date +%s) \
  --health-check-config Type=HTTPS,ResourcePath=/v1/listings,FullyQualifiedDomainName=api-id.execute-api.us-east-1.amazonaws.com \
  --profile production

# Create failover DNS records (manual Route 53 configuration required)
```

## Environment-Specific Configuration

### Development
- Budget: $50/month
- Retention: 7 days
- Monitoring: Basic
- Cleanup: Weekly

### Test  
- Budget: $75/month
- Retention: 14 days
- Monitoring: Standard
- Cleanup: Daily

### Staging
- Budget: $100/month
- Retention: 30 days
- Monitoring: Full
- Cleanup: Daily

### Production
- Budget: $500/month
- Retention: 90 days (devices), 30 days (listings)
- Monitoring: Full + alerts
- Cleanup: Daily

### Backup
- Budget: $200/month
- Retention: Same as production
- Monitoring: Health checks only
- Cleanup: Daily

## Stack Management Commands

### Deploy Specific Environment

```bash
# Deploy with environment context
cdk deploy --context environment=<env> --profile <profile>

# Deploy with custom parameters
cdk deploy \
  --parameters budgetLimit=100 \
  --parameters alertEmail=admin@company.com \
  --profile <profile>
```

### Update Existing Stack

```bash
# Show differences
cdk diff --profile <profile>

# Deploy changes
cdk deploy --profile <profile>
```

### Rollback Stack

```bash
# List stack events
aws cloudformation describe-stack-events \
  --stack-name HomeBusinessStack-<env> \
  --profile <profile>

# Rollback to previous version
aws cloudformation cancel-update-stack \
  --stack-name HomeBusinessStack-<env> \
  --profile <profile>
```

### Destroy Stack

```bash
# Destroy stack (careful!)
cdk destroy HomeBusinessStack-<env> --profile <profile>
```

## Monitoring & Troubleshooting

### Check Stack Status

```bash
# CloudFormation status
aws cloudformation describe-stacks \
  --stack-name HomeBusinessStack-<env> \
  --profile <profile>

# Lambda function logs
aws logs tail /aws/lambda/CreateListingFunction \
  --follow \
  --profile <profile>

# DynamoDB metrics
aws cloudwatch get-metric-statistics \
  --namespace AWS/DynamoDB \
  --metric-name ConsumedReadCapacityUnits \
  --dimensions Name=TableName,Value=ListingsTable \
  --start-time 2024-01-01T00:00:00Z \
  --end-time 2024-01-01T23:59:59Z \
  --period 3600 \
  --statistics Sum \
  --profile <profile>
```

### Access CloudWatch Dashboard

```bash
# Get dashboard URL
aws cloudwatch get-dashboard \
  --dashboard-name HomeBusinessMarketplace \
  --profile <profile>
```

### Budget Alerts

```bash
# Check budget status
aws budgets describe-budgets \
  --account-id $(aws sts get-caller-identity --query Account --output text --profile <profile>) \
  --profile <profile>
```

## Security Considerations

### IAM Permissions

Minimum required permissions for deployment:
- CloudFormation full access
- IAM role creation/management
- Lambda function management
- DynamoDB table management
- API Gateway management
- CloudWatch management
- SNS topic management
- Budgets management

### Secrets Management

```bash
# Store sensitive values in Parameter Store
aws ssm put-parameter \
  --name "/homebusiness/<env>/pinpoint-app-id" \
  --value "your-pinpoint-app-id" \
  --type SecureString \
  --profile <profile>
```

### Network Security

- API Gateway has CORS configured
- Lambda functions use VPC endpoints (if needed)
- DynamoDB uses IAM authentication
- All data encrypted in transit and at rest

## Disaster Recovery

### Backup Procedures

1. **Automated**: DynamoDB point-in-time recovery enabled
2. **Cross-region**: Global Tables for critical data
3. **Code**: Git repository with tagged releases
4. **Configuration**: CDK templates in version control

### Recovery Steps

1. Switch DNS to backup region
2. Verify backup stack health
3. Update application configuration
4. Monitor metrics and alerts
5. Plan primary region restoration

### RTO/RPO Targets

- **RTO**: 15 minutes (DNS failover)
- **RPO**: 1 minute (DynamoDB Global Tables)
- **Data Loss**: Minimal with cross-region replication