import { DynamoDBClient, CreateTableCommand, DeleteTableCommand } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { createListingHandler, getListingsHandler } from './handlers';

// Integration tests for LocalStack
describe('Listings Integration Tests', () => {
     let dynamoClient: DynamoDBDocumentClient;
     
     beforeAll(async () => {
        // Configure for LocalStack
        const client = new DynamoDBClient({
            endpoint: process.env.DYNAMODB_ENDPOINT || 'http://localhost:4566',
            region: 'us-east-1',
            credentials: {
                accessKeyId: 'test',
                secretAccessKey: 'test'
            }
        });

        dynamoClient = DynamoDBDocumentClient.from(client);

        // Create table for testing
        try {
            await client.send(new CreateTableCommand({
                TableName: 'ListingsTable',
                KeySchema: [{ AttributeName: 'listingId', KeyType: 'HASH' }],
                AttributeDefinitions: [{ AttributeName: 'listingId', AttributeType: 'S' }],
                BillingMode: 'PAY_PER_REQUEST'
            }));
            // Wait for table to be ready
            await new Promise(resolve => setTimeout(resolve, 1000));
        } catch (error) {
            // Table might already exist
        }
    });

    afterAll(async () => {
        try {
            await dynamoClient.send(new DeleteTableCommand({ TableName: 'ListingsTable' }));
        } catch (error) {
            // Ignore cleanup errors
        }
    });
  
    it('should store and retrieve listing in DynamoDB', async () => {
        const createEvent = {
            body: JSON.stringify({
                title: 'Integration Test Bakery',
                description: 'Fresh bread for integration testing',
                price: 15.99,
                lat: 37.7749,
                lon: -122.4194,
                images: ['https://example.com/test.jpg']
            })
        };
        // Create listing
        const createResult = await createListingHandler(createEvent as any, dynamoClient);
        expect(createResult.statusCode).toBe(201);
        const createdListing = JSON.parse(createResult.body);
        expect(createdListing).toHaveProperty('listingId');
        expect(createdListing.h3Cell).toBeDefined();
        // Retrieve listings
        const getEvent = {
                queryStringParameters: {
                    bbox: '-122.5194,37.7049,-122.3594,37.8349',
                    page: '1'
                    }
                };
            
        const getResult = await getListingsHandler(getEvent as any, dynamoClient);
        expect(getResult.statusCode).toBe(200);
        const response = JSON.parse(getResult.body);
        expect(response.listings).toHaveLength(1);
        expect(response.listings[0].listingId).toBe(createdListing.listingId);
     });
    });