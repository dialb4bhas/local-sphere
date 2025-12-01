import { cleanupOldDevices, cleanupOldListings } from './cleanup';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

const mockSend = jest.fn();
const mockDynamoClient = {
  send: mockSend
} as unknown as DynamoDBDocumentClient;

describe('Cleanup Functions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('cleanupOldDevices', () => {
    it('should delete devices older than retention period', async () => {
      const mockDevices = {
        Items: [
          {
            deviceId: 'device-1',
            lastSeen: '2023-01-01T00:00:00Z'
          },
          {
            deviceId: 'device-2', 
            lastSeen: '2023-06-01T00:00:00Z'
          }
        ]
      };

      mockSend.mockResolvedValueOnce(mockDevices);
      mockSend.mockResolvedValue({});

      const result = await cleanupOldDevices(mockDynamoClient, 90);

      expect(result.deletedCount).toBe(2);
      expect(mockSend).toHaveBeenCalledWith(
        expect.objectContaining({
          input: expect.objectContaining({
            TableName: 'DeviceTable'
          })
        })
      );
    });

    it('should not delete recent devices', async () => {
      const recentDate = new Date();
      recentDate.setDate(recentDate.getDate() - 30);

      const mockDevices = {
        Items: [
          {
            deviceId: 'device-recent',
            lastSeen: recentDate.toISOString()
          }
        ]
      };

      mockSend.mockResolvedValueOnce(mockDevices);

      const result = await cleanupOldDevices(mockDynamoClient, 90);

      expect(result.deletedCount).toBe(0);
    });
  });

  describe('cleanupOldListings', () => {
    it('should delete listings older than retention period', async () => {
      const mockListings = {
        Items: [
          {
            listingId: 'listing-1',
            createdAt: '2023-01-01T00:00:00Z'
          }
        ]
      };

      mockSend.mockResolvedValueOnce(mockListings);
      mockSend.mockResolvedValue({});

      const result = await cleanupOldListings(mockDynamoClient, 30);

      expect(result.deletedCount).toBe(1);
      expect(mockSend).toHaveBeenCalledWith(
        expect.objectContaining({
          input: expect.objectContaining({
            TableName: 'ListingsTable'
          })
        })
      );
    });
  });
});