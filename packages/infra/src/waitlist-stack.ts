import { Construct } from 'constructs';
import { Table, AttributeType, StreamViewType } from 'aws-cdk-lib/aws-dynamodb';
import { Topic } from 'aws-cdk-lib/aws-sns';
import { EmailSubscription, SmsSubscription } from 'aws-cdk-lib/aws-sns-subscriptions';
import { Function, Runtime, Code } from 'aws-cdk-lib/aws-lambda';
import { DynamoEventSource } from 'aws-cdk-lib/aws-lambda-event-sources';
import { PolicyStatement, Effect } from 'aws-cdk-lib/aws-iam';
import { RemovalPolicy } from 'aws-cdk-lib';
import * as path from 'path';

interface WaitlistStackProps {
  notificationEmail?: string;
  notificationPhone?: string;
}

export class WaitlistStack extends Construct {
  public readonly table: Table;
  public readonly topic: Topic;
  public readonly waitlistFunction: Function;

  constructor(scope: Construct, id: string, props?: WaitlistStackProps) {
    super(scope, id);

    // DynamoDB Table for waitlist
    this.table = new Table(this, 'WaitlistTable', {
      partitionKey: { name: 'entryId', type: AttributeType.STRING },
      tableName: 'WaitlistTable',
      removalPolicy: RemovalPolicy.DESTROY,
      stream: StreamViewType.NEW_IMAGE
    });

    // SNS Topic for notifications
    this.topic = new Topic(this, 'WaitlistTopic', {
      displayName: 'LocalSphere Waitlist Notifications',
      topicName: 'localsphere-waitlist'
    });

    // Subscribe email if provided
    if (props?.notificationEmail) {
      this.topic.addSubscription(new EmailSubscription(props.notificationEmail));
    }

    // Subscribe SMS if provided
    if (props?.notificationPhone) {
      this.topic.addSubscription(new SmsSubscription(props.notificationPhone));
    }

    // Lambda function for waitlist API
    this.waitlistFunction = new Function(this, 'WaitlistFunction', {
      runtime: Runtime.NODEJS_18_X,
      handler: 'index.handler',
      code: Code.fromAsset(path.join(__dirname, '../../backend-waitlist/dist')),
      environment: {
        WAITLIST_TABLE: this.table.tableName,
        SNS_TOPIC_ARN: this.topic.topicArn
      }
    });

    // Grant permissions
    this.table.grantWriteData(this.waitlistFunction);
    this.topic.grantPublish(this.waitlistFunction);

    // Lambda function to process DynamoDB stream (optional - for additional processing)
    const streamProcessor = new Function(this, 'WaitlistStreamProcessor', {
      runtime: Runtime.NODEJS_18_X,
      handler: 'index.handler',
      code: Code.fromInline(`
        exports.handler = async (event) => {
          console.log('New waitlist entries:', JSON.stringify(event.Records, null, 2));
          return { statusCode: 200 };
        };
      `)
    });

    // Add DynamoDB stream as event source
    streamProcessor.addEventSource(new DynamoEventSource(this.table, {
      startingPosition: 'LATEST',
      batchSize: 10
    }));
  }
}
