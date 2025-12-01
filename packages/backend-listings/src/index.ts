import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { createListingHandler, getListingsHandler } from './handlers';

const dynamoClient = DynamoDBDocumentClient.from(new DynamoDBClient({}));

export const createListing = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  return createListingHandler(event, dynamoClient);
};

export const getListings = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  return getListingsHandler(event, dynamoClient);
};

// Legacy handler for backward compatibility
export const handler = createListing;