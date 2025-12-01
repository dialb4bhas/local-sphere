import { SQSEvent } from 'aws-lambda';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { findNearbyDevices } from '@home-business/backend-devices';
import { NotificationEventSchema } from '@home-business/shared';
import { NotificationService } from './notification-service';

export async function notificationHandler(
  event: SQSEvent,
  dynamoClient: DynamoDBDocumentClient,
  notificationService: NotificationService
) {
  try {
    for (const record of event.Records) {
      const eventData = JSON.parse(record.body);
      const validation = NotificationEventSchema.safeParse(eventData);
      
      if (!validation.success) {
        console.error('Invalid event data:', validation.error);
        continue;
      }

      const { listingId, lat, lon, radiusKm = 5, title, body } = validation.data;

      // Find nearby devices
      const devices = await findNearbyDevices(lat, lon, radiusKm, dynamoClient);
      
      // Send notifications to each device (with rate limiting)
      interface Device {
        deviceId: string;
        pushToken: string;
      }

      const notificationPromises: Promise<void>[] = devices.map(async (device: Device) => {
        const canSend: boolean = await notificationService.canSendNotification(device.deviceId);
        if (!canSend) {
          console.log(`Rate limited: ${device.deviceId}`);
          return;
        }

        await notificationService.sendNotification(device.pushToken, {
          title,
          body,
          data: { listingId }
        });

        await notificationService.recordNotification(device.deviceId);
      });

      await Promise.all(notificationPromises);
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Notifications processed' })
    };
  } catch (error) {
    console.error('Error processing notifications:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
}