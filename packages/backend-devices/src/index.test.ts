import { registerDeviceHandler } from './handlers';
import { findNearbyDevices } from './device-service';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

// Mock DynamoDB
const mockSend = jest.fn();
const mockDynamoClient = {
  send: mockSend
} as unknown as DynamoDBDocumentClient;

describe('Device Handlers', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('registerDeviceHandler', () => {
    it('should register device and return 200 with h3Cell', async () => {
      const event = {
        body: JSON.stringify({
          deviceId: 'device-123',
          userId: 'user-456',
          pushToken: 'fcm-token-xyz',
          lat: 37.7749,
          lon: -122.4194,
          platform: 'ios'
        })
      };

      mockSend.mockResolvedValueOnce({});

      const result = await registerDeviceHandler(event as any, mockDynamoClient);

      expect(result.statusCode).toBe(200);
      const body = JSON.parse(result.body);
      expect(body.deviceId).toBe('device-123');
      expect(body).toHaveProperty('h3Cell');
      expect(body).toHaveProperty('lastSeen');
      expect(mockSend).toHaveBeenCalledWith(expect.objectContaining({
        TableName: 'DeviceTable'
      }));
    });

    it('should return 400 for invalid platform', async () => {
      const event = {
        body: JSON.stringify({
          deviceId: 'device-123',
          userId: 'user-456',
          pushToken: 'token',
          lat: 37.7749,
          lon: -122.4194,
          platform: 'invalid'
        })
      };

      const result = await registerDeviceHandler(event as any, mockDynamoClient);

      expect(result.statusCode).toBe(400);
      expect(mockSend).not.toHaveBeenCalled();
    });
  });

  describe('findNearbyDevices', () => {
    it('should find devices within radius using kRing', async () => {
      const mockDevices = {
        Items: [{
          deviceId: 'device-1',
          userId: 'user-1',
          h3Cell: '89283082993ffff',
          pushToken: 'token-1'
        }]
      };

      mockSend.mockResolvedValue(mockDevices);

      const devices = await findNearbyDevices(
        37.7749, -122.4194, 1.0, mockDynamoClient
      );

      expect(devices).toHaveLength(1);
      expect(devices[0].deviceId).toBe('device-1');
      expect(mockSend).toHaveBeenCalled();
    });

    it('should return empty array when no devices found', async () => {
      mockSend.mockResolvedValue({ Items: [] });

      const devices = await findNearbyDevices(
        37.7749, -122.4194, 1.0, mockDynamoClient
      );

      expect(devices).toHaveLength(0);
    });
  });
});