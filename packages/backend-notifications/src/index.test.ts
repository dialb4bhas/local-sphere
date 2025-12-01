import { notificationHandler } from './handlers';
import { NotificationService } from './notification-service';
import { RateLimiter } from './rate-limiter';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { SNSClient } from '@aws-sdk/client-sns';

// Mock dependencies
const mockDynamoClient = {} as DynamoDBDocumentClient;
const mockSnsClient = {} as SNSClient;
const mockFindNearbyDevices = jest.fn();
const mockRateLimiter = {
  canSendNotification: jest.fn(),
  recordNotification: jest.fn()
} as unknown as RateLimiter;

jest.mock('@home-business/backend-devices', () => ({
  findNearbyDevices: (...args: any[]) => mockFindNearbyDevices(...args)
}));

describe('Notification Handlers', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('notificationHandler', () => {
    it('should process event and send notifications to nearby devices', async () => {
      const event = {
        Records: [{
          body: JSON.stringify({
            eventType: 'listing_created',
            listingId: 'listing-123',
            lat: 37.7749,
            lon: -122.4194,
            radiusKm: 5,
            title: 'New Bakery Opened!',
            body: 'Fresh bread available nearby'
          })
        }]
      };

      const mockDevices = [
        { deviceId: 'device-1', pushToken: 'token-1', userId: 'user-1' },
        { deviceId: 'device-2', pushToken: 'token-2', userId: 'user-2' }
      ];

      mockFindNearbyDevices.mockResolvedValueOnce(mockDevices);
      (mockRateLimiter.canSendNotification as jest.Mock).mockResolvedValue(true);

      const notificationService = new NotificationService(
        mockSnsClient,
        mockRateLimiter
      );
      const sendNotificationSpy = jest.spyOn(notificationService, 'sendNotification')
        .mockResolvedValue(undefined);

      const result = await notificationHandler(
        event as any,
        mockDynamoClient,
        notificationService
      );

      expect(result.statusCode).toBe(200);
      expect(mockFindNearbyDevices).toHaveBeenCalledWith(
        37.7749, -122.4194, 5, mockDynamoClient
      );
      expect(sendNotificationSpy).toHaveBeenCalledTimes(2);
      expect(sendNotificationSpy).toHaveBeenCalledWith(
        'token-1',
        expect.objectContaining({
          title: 'New Bakery Opened!',
          body: 'Fresh bread available nearby',
          data: { listingId: 'listing-123' }
        })
      );
    });

    it('should skip rate-limited devices', async () => {
      const event = {
        Records: [{
          body: JSON.stringify({
            eventType: 'listing_created',
            listingId: 'listing-123',
            lat: 37.7749,
            lon: -122.4194,
            title: 'Test',
            body: 'Test'
          })
        }]
      };

      const mockDevices = [{ deviceId: 'device-1', pushToken: 'token-1' }];
      mockFindNearbyDevices.mockResolvedValueOnce(mockDevices);
      (mockRateLimiter.canSendNotification as jest.Mock).mockResolvedValue(false);

      const notificationService = new NotificationService(
        mockSnsClient,
        mockRateLimiter
      );
      const sendNotificationSpy = jest.spyOn(notificationService, 'sendNotification')
        .mockResolvedValue(undefined);

      await notificationHandler(event as any, mockDynamoClient, notificationService);

      expect(sendNotificationSpy).not.toHaveBeenCalled();
    });
  });

  describe('RateLimiter', () => {
    it('should allow notifications within limit', async () => {
      const rateLimiter = new RateLimiter(new Map());
      const canSend = await rateLimiter.canSendNotification('device-1');
      expect(canSend).toBe(true);
    });

    it('should block notifications after limit reached', async () => {
      const store = new Map();
      const rateLimiter = new RateLimiter(store);
      
      // Send 3 notifications (limit)
      for (let i = 0; i < 3; i++) {
        await rateLimiter.recordNotification('device-1');
      }
      
      const canSend = await rateLimiter.canSendNotification('device-1');
      expect(canSend).toBe(false);
    });
  });
});