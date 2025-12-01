import { ScheduledEvent } from 'aws-lambda';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { cleanupOldDevices, cleanupOldListings } from './cleanup';

const dynamoClient = DynamoDBDocumentClient.from(new DynamoDBClient({}));

export const cleanupHandler = async (event: ScheduledEvent) => {
  console.log('Starting cleanup job:', event);
  
  const deviceRetentionDays = parseInt(process.env.DEVICE_RETENTION_DAYS || '90');
  const listingRetentionDays = parseInt(process.env.LISTING_RETENTION_DAYS || '30');

  try {
    // Cleanup old devices
    const deviceResult = await cleanupOldDevices(dynamoClient, deviceRetentionDays);
    console.log(`Cleaned up ${deviceResult.deletedCount} old devices`);
    
    if (deviceResult.errors.length > 0) {
      console.error('Device cleanup errors:', deviceResult.errors);
    }

    // Cleanup old listings
    const listingResult = await cleanupOldListings(dynamoClient, listingRetentionDays);
    console.log(`Cleaned up ${listingResult.deletedCount} old listings`);
    
    if (listingResult.errors.length > 0) {
      console.error('Listing cleanup errors:', listingResult.errors);
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        devicesDeleted: deviceResult.deletedCount,
        listingsDeleted: listingResult.deletedCount,
        errors: [...deviceResult.errors, ...listingResult.errors]
      })
    };
  } catch (error) {
    console.error('Cleanup job failed:', error);
    throw error;
  }
};

export { cleanupOldDevices, cleanupOldListings };