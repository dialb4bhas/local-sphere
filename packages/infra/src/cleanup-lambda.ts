import { Construct } from 'constructs';
import { Function, Runtime, Code } from 'aws-cdk-lib/aws-lambda';
import { Rule, Schedule } from 'aws-cdk-lib/aws-events';
import { LambdaFunction } from 'aws-cdk-lib/aws-events-targets';
import { Table } from 'aws-cdk-lib/aws-dynamodb';
import { Duration } from 'aws-cdk-lib';

interface CleanupLambdaProps {
  listingsTable: Table;
  deviceTable: Table;
}

export class CleanupLambdaConstruct extends Construct {
  public readonly cleanupFunction: Function;

  constructor(scope: Construct, id: string, props: CleanupLambdaProps) {
    super(scope, id);

    this.cleanupFunction = new Function(this, 'CleanupFunction', {
      functionName: 'DataCleanupFunction',
      runtime: Runtime.NODEJS_18_X,
      handler: 'index.cleanupHandler',
      code: Code.fromAsset('../backend-cleanup/dist'),
      timeout: Duration.minutes(15),
      environment: {
        DEVICE_RETENTION_DAYS: '90',
        LISTING_RETENTION_DAYS: '30'
      }
    });

    // Grant permissions to cleanup function
    props.listingsTable.grantReadWriteData(this.cleanupFunction);
    props.deviceTable.grantReadWriteData(this.cleanupFunction);

    // Schedule cleanup to run daily at 2 AM UTC
    const cleanupRule = new Rule(this, 'CleanupSchedule', {
      schedule: Schedule.cron({ minute: '0', hour: '2' })
    });

    cleanupRule.addTarget(new LambdaFunction(this.cleanupFunction));
  }
}