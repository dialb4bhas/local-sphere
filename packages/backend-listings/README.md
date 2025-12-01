# Backend Listings

Lambda functions for business listings management with DynamoDB storage and H3 geospatial indexing.

## Features

- Create business listings with validation
- Query listings by bounding box
- H3 geospatial indexing for efficient location queries
- DynamoDB storage with on-demand billing

## Development

### Unit Tests

```bash
# Run unit tests with mocked DynamoDB
pnpm test
```

### Integration Tests

```bash
# Start LocalStack
pnpm localstack:up

# Run integration tests
pnpm test:integration

# Stop LocalStack
pnpm localstack:down
```

### Mock Server

```bash
# Start mock server for API testing
pnpm mock-server
```

## API Endpoints

- `POST /v1/listings` - Create new listing
- `GET /v1/listings?bbox=minLon,minLat,maxLon,maxLat&page=1` - Get listings by bounding box

## Database Schema

**ListingsTable**
- Primary Key: `listingId` (String)
- Attributes: `title`, `description`, `price`, `lat`, `lon`, `h3Cell`, `images[]`, `createdAt`
- GSI: `H3CellIndex` (h3Cell, createdAt) for geospatial queries

## Dependencies

- `@home-business/shared` - Shared types and utilities
- `@aws-sdk/client-dynamodb` - DynamoDB client
- `h3-js` - H3 geospatial indexing