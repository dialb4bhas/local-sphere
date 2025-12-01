# Backend Devices

Lambda functions for device registration and location-based device discovery using H3 geospatial indexing.

## Features

- Device registration with location tracking
- H3-based geospatial indexing for efficient proximity queries
- kRing algorithm for finding nearby devices within radius
- DynamoDB storage with optimized indexes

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

## API Endpoints

- `POST /v1/devices` - Register/update device with location

## Utility Functions

- `findNearbyDevices(lat, lon, radiusKm)` - Find devices within radius using H3 kRing
- `getH3Ring(lat, lon, radiusKm)` - Get H3 cells within radius

## Database Schema

**DeviceTable**
- Primary Key: `deviceId` (String)
- Attributes: `userId`, `pushToken`, `lat`, `lon`, `h3Cell`, `platform`, `lastSeen`
- GSI: `H3CellIndex` (h3Cell, lastSeen) for geospatial queries
- GSI: `UserIndex` (userId, lastSeen) for user device queries

## Usage by Notifications Service

```typescript
import { findNearbyDevices } from '@home-business/backend-devices';

// Find devices within 5km radius
const devices = await findNearbyDevices(37.7749, -122.4194, 5.0, dynamoClient);
const pushTokens = devices.map(d => d.pushToken);
```