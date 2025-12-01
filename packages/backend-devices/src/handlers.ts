import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';
import { DeviceRegistrationSchema } from '@home-business/shared';
import { getH3Index } from '@home-business/shared';

export async function registerDeviceHandler(
  event: APIGatewayProxyEvent,
  dynamoClient: DynamoDBDocumentClient
): Promise<APIGatewayProxyResult> {
  try {
    const body = JSON.parse(event.body || '{}');
    const validation = DeviceRegistrationSchema.safeParse(body);
    
    if (!validation.success) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          error: 'Validation failed',
          message: validation.error.errors.map(e => e.message).join(', ')
        })
      };
    }

    const { deviceId, userId, pushToken, lat, lon, platform } = validation.data;
    const h3Cell = getH3Index(lat, lon, 9);
    const lastSeen = new Date().toISOString();

    const device = {
      deviceId,
      userId,
      pushToken,
      lat,
      lon,
      h3Cell,
      platform,
      lastSeen
    };

    await dynamoClient.send(new PutCommand({
      TableName: 'DeviceTable',
      Item: device
    }));

    return {
      statusCode: 200,
      body: JSON.stringify(device)
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
}