import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';
import { DynamoDBClient, CreateTableCommand, DeleteTableCommand } from '@aws-sdk/client-dynamodb';

import { registerDeviceHandler } from './handlers';
import { findNearbyDevices } from './device-service';

describe('Devices Integration Tests', () => {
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
        TableName: 'DeviceTable',
        KeySchema: [{ AttributeName: 'deviceId', KeyType: 'HASH' }],
        AttributeDefinitions: [
          { AttributeName: 'deviceId', AttributeType: 'S' },
          { AttributeName: 'h3Cell', AttributeType: 'S' },
          { AttributeName: 'lastSeen', AttributeType: 'S' }
        ],
        BillingMode: 'PAY_PER_REQUEST',
        GlobalSecondaryIndexes: [{
          IndexName: 'H3CellIndex',
          KeySchema: [
            { AttributeName: 'h3Cell', KeyType: 'HASH' },
            { AttributeName: 'lastSeen', KeyType: 'RANGE' }
          ],
          Projection: { ProjectionType: 'ALL' }
        }]
      }));
      // Wait for table to be ready
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      // Table might already exist
    }
  });

  afterAll(async () => {
    try {
      await dynamoClient.send(new DeleteTableCommand({ TableName: 'DeviceTable' }));
    } catch (error) {
      // Ignore cleanup errors
    }
  });

  it('should register device and find nearby devices', async () => {
    // Register first device
    const device1Event = {
      body: JSON.stringify({
        deviceId: 'device-integration-1',
        userId: 'user-integration-1',
        pushToken: 'token-1',
        lat: 37.7749,
        lon: -122.4194,
        platform: 'ios'
      })
    };

    const result1 = await registerDeviceHandler(device1Event as any, dynamoClient);
    expect(result1.statusCode).toBe(200);
    
    const device1 = JSON.parse(result1.body);
    expect(device1.h3Cell).toBeDefined();

    // Register second device nearby
    const device2Event = {
      body: JSON.stringify({
        deviceId: 'device-integration-2',
        userId: 'user-integration-2',
        pushToken: 'token-2',
        lat: 37.7759, // Slightly north
        lon: -122.4184, // Slightly east
        platform: 'android'
      })
    };

    const result2 = await registerDeviceHandler(device2Event as any, dynamoClient);
    expect(result2.statusCode).toBe(200);

    // Wait for eventual consistency
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Find nearby devices
    const nearbyDevices = await findNearbyDevices(37.7749, -122.4194, 1.0, dynamoClient);
    
    expect(nearbyDevices.length).toBeGreaterThanOrEqual(1);
    const deviceIds = nearbyDevices.map(d => d.deviceId);
    expect(deviceIds).toContain('device-integration-1');
  });

  it('should seed multiple devices and query efficiently', async () => {
    // Seed multiple devices in different locations
    const devices = [
      { deviceId: 'seed-1', lat: 37.7749, lon: -122.4194 },
      { deviceId: 'seed-2', lat: 37.7849, lon: -122.4094 },
      { deviceId: 'seed-3', lat: 37.7649, lon: -122.4294 }
    ];

    for (const device of devices) {
      await dynamoClient.send(new PutCommand({
        TableName: 'DeviceTable',
        Item: {
          deviceId: device.deviceId,
          userId: `user-${device.deviceId}`,
          pushToken: `token-${device.deviceId}`,
          lat: device.lat,
          lon: device.lon,
          h3Cell: '89283082993ffff', // Mock H3 cell
          platform: 'ios',
          lastSeen: new Date().toISOString()
        }
      }));
    }

    // Wait for eventual consistency
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Query for nearby devices
    const nearbyDevices = await findNearbyDevices(37.7749, -122.4194, 2.0, dynamoClient);
    
    expect(nearbyDevices.length).toBeGreaterThanOrEqual(1);
  });
});