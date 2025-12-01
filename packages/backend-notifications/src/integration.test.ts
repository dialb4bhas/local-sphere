import { SNSClient, PublishCommand } from '@aws-sdk/client-sns';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { notificationHandler } from './handlers';
import { NotificationService } from './notification-service';
import { RateLimiter } from './rate-limiter';

// Mock SNS client
const mockSend = jest.fn();
const mockSnsClient = {
  send: mockSend
} as unknown as SNSClient;

const mockDynamoClient = {} as DynamoDBDocumentClient;

// Mock findNearbyDevices
const mockFindNearbyDevices = jest.fn();
jest.mock('@home-business/backend-devices', () => ({
  findNearbyDevices: (...args: any[]) => mockFindNearbyDevices(...args)
}));

describe('Notifications Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should process event and send SNS notifications with correct payload', async () => {
    const event = {
      Records: [{
        body: JSON.stringify({
          eventType: 'listing_created',
          listingId: 'listing-integration-123',
          lat: 37.7749,
          lon: -122.4194,
          radiusKm: 2,
          title: 'New Coffee Shop!',
          body: 'Great coffee just opened nearby'
        })
      }]
    };

    const mockDevices = [
      {
        deviceId: 'device-integration-1',
        pushToken: 'fcm-token-integration-1',
        userId: 'user-1',
        platform: 'android'
      },
      {
        deviceId: 'device-integration-2', 
        pushToken: 'apns-token-integration-2',
        userId: 'user-2',
        platform: 'ios'
      }
    ];

    mockFindNearbyDevices.mockResolvedValueOnce(mockDevices);
    mockSend.mockResolvedValue({});

    const rateLimiter = new RateLimiter(new Map());
    const notificationService = new NotificationService(mockSnsClient, rateLimiter);

    const result = await notificationHandler(event as any, mockDynamoClient, notificationService);

    expect(result.statusCode).toBe(200);
    expect(mockFindNearbyDevices).toHaveBeenCalledWith(37.7749, -122.4194, 2, mockDynamoClient);
    
    // Verify SNS calls
    expect(mockSend).toHaveBeenCalledTimes(2);
    
    // Check notification payloads
    const firstCall = mockSend.mock.calls[0][0];
    expect(firstCall).toBeInstanceOf(PublishCommand);
    expect(firstCall.input.MessageAttributes.pushToken.StringValue).toBe('fcm-token-integration-1');
    
    const secondCall = mockSend.mock.calls[1][0];
    expect(secondCall.input.MessageAttributes.pushToken.StringValue).toBe('apns-token-integration-2');
  });

  it('should respect rate limiting across multiple events', async () => {
    const rateLimiter = new RateLimiter(new Map());
    const notificationService = new NotificationService(mockSnsClient, rateLimiter);

    const mockDevices = [{
      deviceId: 'rate-limit-device',
      pushToken: 'rate-limit-token',
      userId: 'user-rate-limit'
    }];

    mockFindNearbyDevices.mockResolvedValue(mockDevices);
    mockSend.mockResolvedValue({});

    // Send 4 events (should only send 3 notifications due to rate limit)
    for (let i = 0; i < 4; i++) {
      const event = {
        Records: [{
          body: JSON.stringify({
            eventType: 'listing_created',
            listingId: `listing-${i}`,
            lat: 37.7749,
            lon: -122.4194,
            title: `Event ${i}`,
            body: `Body ${i}`
          })
        }]
      };

      await notificationHandler(event as any, mockDynamoClient, notificationService);
    }

    // Should only send 3 notifications (rate limit)
    expect(mockSend).toHaveBeenCalledTimes(3);
  });
});