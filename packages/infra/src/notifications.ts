import { Construct } from 'constructs';
import { Topic } from 'aws-cdk-lib/aws-sns';
import { Function } from 'aws-cdk-lib/aws-lambda';
import { PolicyStatement, Effect } from 'aws-cdk-lib/aws-iam';

interface NotificationProps {
  notificationsFunction: Function;
}

export class NotificationConstruct extends Construct {
  public readonly topic: Topic;

  constructor(scope: Construct, id: string, props: NotificationProps) {
    super(scope, id);

    // SNS Topic for push notifications
    this.topic = new Topic(this, 'NotificationTopic', {
      displayName: 'HomeBusinessNotifications',
      topicName: 'home-business-notifications'
    });

    // Grant SNS permissions to notifications function
    props.notificationsFunction.addToRolePolicy(new PolicyStatement({
      effect: Effect.ALLOW,
      actions: [
        'sns:Publish',
        'sns:CreatePlatformApplication',
        'sns:CreatePlatformEndpoint',
        'sns:DeleteEndpoint',
        'sns:GetEndpointAttributes',
        'sns:SetEndpointAttributes'
      ],
      resources: ['*'] // SNS mobile push requires wildcard for platform applications
    }));

    // Add SNS topic ARN to function environment
    props.notificationsFunction.addEnvironment('SNS_TOPIC_ARN', this.topic.topicArn);
  }
}