import { SQSEvent } from 'aws-lambda';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { SNSClient } from '@aws-sdk/client-sns';
import { notificationHandler } from './handlers';
import { NotificationService } from './notification-service';
import { RateLimiter } from './rate-limiter';

const dynamoClient = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const snsClient = new SNSClient({});
const rateLimiter = new RateLimiter(new Map());
const notificationService = new NotificationService(snsClient, rateLimiter);

export const processNotifications = async (event: SQSEvent) => {
  return notificationHandler(event, dynamoClient, notificationService);
};

export { NotificationService, RateLimiter };

// Legacy handler for backward compatibility
export const handler = processNotifications;