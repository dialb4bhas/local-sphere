import { DynamoDBDocumentClient, ScanCommand, DeleteCommand } from '@aws-sdk/lib-dynamodb';

export interface CleanupResult {
  deletedCount: number;
  errors: string[];
}

export async function cleanupOldDevices(
  dynamoClient: DynamoDBDocumentClient,
  retentionDays: number
): Promise<CleanupResult> {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
  
  try {
    const scanResult = await dynamoClient.send(new ScanCommand({
      TableName: 'DeviceTable',
      FilterExpression: 'lastSeen < :cutoff',
      ExpressionAttributeValues: {
        ':cutoff': cutoffDate.toISOString()
      }
    }));

    const devices = scanResult.Items || [];
    let deletedCount = 0;
    const errors: string[] = [];

    for (const device of devices) {
      try {
        await dynamoClient.send(new DeleteCommand({
          TableName: 'DeviceTable',
          Key: { deviceId: device.deviceId }
        }));
        deletedCount++;
      } catch (error) {
        errors.push(`Failed to delete device ${device.deviceId}: ${error}`);
      }
    }

    return { deletedCount, errors };
  } catch (error) {
    return { deletedCount: 0, errors: [`Scan failed: ${error}`] };
  }
}

export async function cleanupOldListings(
  dynamoClient: DynamoDBDocumentClient,
  retentionDays: number
): Promise<CleanupResult> {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
  
  try {
    const scanResult = await dynamoClient.send(new ScanCommand({
      TableName: 'ListingsTable',
      FilterExpression: 'createdAt < :cutoff',
      ExpressionAttributeValues: {
        ':cutoff': cutoffDate.toISOString()
      }
    }));

    const listings = scanResult.Items || [];
    let deletedCount = 0;
    const errors: string[] = [];

    for (const listing of listings) {
      try {
        await dynamoClient.send(new DeleteCommand({
          TableName: 'ListingsTable',
          Key: { listingId: listing.listingId }
        }));
        deletedCount++;
      } catch (error) {
        errors.push(`Failed to delete listing ${listing.listingId}: ${error}`);
      }
    }

    return { deletedCount, errors };
  } catch (error) {
    return { deletedCount: 0, errors: [`Scan failed: ${error}`] };
  }
}