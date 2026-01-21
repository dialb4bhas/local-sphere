import { SNSClient, PublishCommand, CreatePlatformEndpointCommand } from '@aws-sdk/client-sns';
import { NotificationPayload } from '@home-business/shared';
import { RateLimiter } from './rate-limiter';

export class NotificationService {
  constructor(
    private snsClient: SNSClient,
    private rateLimiter: RateLimiter,
    private topicArn: string = process.env.SNS_TOPIC_ARN!
  ) {
    if (!this.topicArn) {
      if (process.env.NODE_ENV === 'test') {
        this.topicArn = 'test-topic';
      } else {
        console.warn('SNS_TOPIC_ARN environment variable is not set. Notifications will fail.');
      }
    }
  }

  async sendNotification(pushToken: string, payload: NotificationPayload): Promise<void> {
    // For mobile push notifications, we'd typically create platform endpoints
    // For now, publishing to topic for demonstration
    const message = {
      default: JSON.stringify(payload),
      GCM: JSON.stringify({
        data: {
          title: payload.title,
          body: payload.body,
          ...payload.data
        }
      }),
      APNS: JSON.stringify({
        aps: {
          alert: {
            title: payload.title,
            body: payload.body
          }
        },
        ...payload.data
      })
    };

    if (!this.topicArn) {
       throw new Error('Cannot send notification: SNS_TOPIC_ARN is not configured.');
    }

    const command = new PublishCommand({
      TopicArn: this.topicArn,
      Message: JSON.stringify(message),
      MessageStructure: 'json',
      MessageAttributes: {
        pushToken: {
          DataType: 'String',
          StringValue: pushToken
        }
      }
    });

    await this.snsClient.send(command);
  }

  async canSendNotification(deviceId: string): Promise<boolean> {
    return this.rateLimiter.canSendNotification(deviceId);
  }

  async recordNotification(deviceId: string): Promise<void> {
    return this.rateLimiter.recordNotification(deviceId);
  }
}