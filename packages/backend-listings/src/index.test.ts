import { createListingHandler, getListingsHandler } from './handlers';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

// Mock DynamoDB
const mockSend = jest.fn();
const mockDynamoClient = {
  send: mockSend
} as unknown as DynamoDBDocumentClient;

describe('Listings Handlers', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createListingHandler', () => {
    it('should create listing and return 201 with stored id', async () => {
      const event = {
        body: JSON.stringify({
          title: 'Test Bakery',
          description: 'Fresh bread daily',
          price: 25.99,
          lat: 37.7749,
          lon: -122.4194,
          images: ['https://example.com/bakery.jpg']
        })
      };

      mockSend.mockResolvedValueOnce({});

      const result = await createListingHandler(event as any, mockDynamoClient);

      expect(result.statusCode).toBe(201);
      const body = JSON.parse(result.body);
      expect(body).toHaveProperty('listingId');
      expect(body.title).toBe('Test Bakery');
      expect(body).toHaveProperty('h3Cell');
      expect(body).toHaveProperty('createdAt');
      expect(mockSend).toHaveBeenCalledWith(expect.objectContaining({
        TableName: 'ListingsTable'
      }));
    });

    it('should return 400 for invalid payload', async () => {
      const event = {
        body: JSON.stringify({ title: '' })
      };

      const result = await createListingHandler(event as any, mockDynamoClient);

      expect(result.statusCode).toBe(400);
      expect(mockSend).not.toHaveBeenCalled();
    });
  });

  describe('getListingsHandler', () => {
    it('should return listings within bbox', async () => {
      const event = {
        queryStringParameters: {
          bbox: '-122.5194,37.7049,-122.3594,37.8349',
          page: '1'
        }
      };

      const mockListings = {
        Items: [{
          listingId: 'test-id',
          title: 'Test Listing',
          lat: 37.7749,
          lon: -122.4194,
          h3Cell: '89283082993ffff',
          createdAt: '2024-01-01T00:00:00Z'
        }]
      };

      mockSend.mockResolvedValueOnce(mockListings);

      const result = await getListingsHandler(event as any, mockDynamoClient);

      expect(result.statusCode).toBe(200);
      const body = JSON.parse(result.body);
      expect(body).toHaveProperty('listings');
      expect(body.listings).toHaveLength(1);
      expect(mockSend).toHaveBeenCalled();
    });

    it('should return 400 for invalid bbox', async () => {
      const event = {
        queryStringParameters: {
          bbox: 'invalid'
        }
      };

      const result = await getListingsHandler(event as any, mockDynamoClient);

      expect(result.statusCode).toBe(400);
    });
  });
});