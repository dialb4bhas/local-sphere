import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';
import { SNSClient, PublishCommand } from '@aws-sdk/client-sns';
import { WaitlistSchema } from '@home-business/shared';

export async function waitlistHandler(
  event: APIGatewayProxyEvent,
  dynamoClient: DynamoDBDocumentClient,
  snsClient: SNSClient
): Promise<APIGatewayProxyResult> {
  try {
    const body = JSON.parse(event.body || '{}');
    const validation = WaitlistSchema.safeParse({
      ...body,
      createdAt: new Date().toISOString()
    });
    
    if (!validation.success) {
      return {
        statusCode: 400,
        headers: { 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({
          error: 'Validation failed',
          message: validation.error.errors.map(e => e.message).join(', ')
        })
      };
    }

    const entry = validation.data;
    const entryId = `${entry.category}-${Date.now()}`;

    // Store in DynamoDB
    await dynamoClient.send(new PutCommand({
      TableName: process.env.WAITLIST_TABLE || 'WaitlistTable',
      Item: {
        entryId,
        ...entry
      }
    }));

    // Publish to SNS
    const message = `New waitlist signup!\n\nCategory: ${entry.category}\nName: ${entry.name || 'Not provided'}\nEmail: ${entry.email || 'Not provided'}\nPhone: ${entry.phone || 'Not provided'}\nTime: ${entry.createdAt}`;

    await snsClient.send(new PublishCommand({
      TopicArn: process.env.SNS_TOPIC_ARN,
      Subject: `New ${entry.category} waitlist signup`,
      Message: message
    }));

    return {
      statusCode: 201,
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ success: true, entryId })
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
}
