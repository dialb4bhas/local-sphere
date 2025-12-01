# Infrastructure

AWS CDK infrastructure for the home business marketplace platform.

## Architecture

- **DynamoDB Tables**: ListingsTable, DeviceTable with H3 geospatial indexes
- **Lambda Functions**: Listings, Devices, Notifications handlers
- **API Gateway**: REST API with CORS support
- **Pinpoint**: Push notification application

## Development

### Install Dependencies

```bash
pnpm install
```

### Run Tests

```bash
# Unit tests with CDK assertions
pnpm test
```

### Synthesize CloudFormation

```bash
pnpm synth
```

### Deploy to AWS

```bash
# Deploy to default account/region
pnpm deploy

# Deploy with specific profile
AWS_PROFILE=myprofile pnpm deploy
```

### Destroy Stack

```bash
pnpm destroy
```

## CDK Constructs

- **HomeBusinessStack** - Main stack with all resources
- **ListingsTable** - DynamoDB table for business listings
- **DeviceTable** - DynamoDB table for device registration
- **LambdaFunctions** - All Lambda function definitions
- **ApiGatewayConstruct** - REST API with endpoints
- **PinpointConstruct** - Push notification setup

## Environment Variables

Lambda functions receive:
- `LISTINGS_TABLE_NAME` - DynamoDB listings table name
- `DEVICE_TABLE_NAME` - DynamoDB device table name
- `PINPOINT_APP_ID` - Pinpoint application ID

## Testing

Tests use CDK assertions to validate:
- DynamoDB table configurations
- Lambda function properties
- API Gateway endpoints
- IAM permissions
- Pinpoint application setup

## CI/CD

GitHub Actions workflow:
1. Run tests and build
2. Synthesize CDK templates
3. Deploy on main branch or release
4. Security and policy validation

## Security

- IAM policies follow least privilege principle
- DynamoDB tables use on-demand billing
- API Gateway has CORS configured
- Lambda functions have timeout limits