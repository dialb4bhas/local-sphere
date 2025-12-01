# Backend Notifications

Lambda function for processing notification events and sending push notifications via AWS Pinpoint with rate limiting.

## Features

- Event-driven notification processing (SQS/EventBridge)
- Location-based device targeting using H3 geospatial queries
- Push notifications via AWS Pinpoint (iOS/Android)
- Rate limiting (max 3 notifications per device per 24h)
- Deduplication and payload validation

## Development

### Unit Tests

```bash
# Run unit tests with mocked dependencies
pnpm test
```

### Integration Tests

```bash
# Run integration tests with mocked Pinpoint
pnpm test:integration
```

## Event Processing

The Lambda processes SQS events containing notification requests:

```json
{
  "eventType": "listing_created",
  "listingId": "listing-123",
  "lat": 37.7749,
  "lon": -122.4194,
  "radiusKm": 5,
  "title": "New Bakery Opened!",
  "body": "Fresh bread available nearby"
}
```

## Notification Flow

1. **Event Reception** - Lambda receives SQS event
2. **Device Discovery** - Find nearby devices using H3 kRing
3. **Rate Limiting** - Check per-device notification limits
4. **Push Delivery** - Send via Pinpoint to valid devices
5. **Tracking** - Record notification for rate limiting

## Rate Limiting

- **Limit**: 3 notifications per device per 24 hours
- **Storage**: In-memory Map (production would use DynamoDB with TTL)
- **TTL**: 24 hours automatic cleanup

## Notification Payload

```json
{
  "title": "New Bakery Opened!",
  "body": "Fresh bread available nearby",
  "data": {
    "listingId": "listing-123"
  }
}
```

## Dependencies

- `@home-business/backend-devices` - Device discovery service
- `@home-business/shared` - Shared types and validation
- `@aws-sdk/client-pinpoint` - Push notification delivery