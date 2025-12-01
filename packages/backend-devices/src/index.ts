import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { registerDeviceHandler } from './handlers';
import { findNearbyDevices } from './device-service';

const dynamoClient = DynamoDBDocumentClient.from(new DynamoDBClient({}));

export const registerDevice = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  return registerDeviceHandler(event, dynamoClient);
};

export { findNearbyDevices };

// Legacy handler for backward compatibility
export const handler = registerDevice;