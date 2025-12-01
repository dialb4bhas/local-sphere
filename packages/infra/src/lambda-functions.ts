import { Construct } from 'constructs';
import { Function, Runtime, Code } from 'aws-cdk-lib/aws-lambda';
import { Table } from 'aws-cdk-lib/aws-dynamodb';
import { Duration } from 'aws-cdk-lib';

interface LambdaFunctionsProps {
  listingsTable: Table;
  deviceTable: Table;
}

export class LambdaFunctions extends Construct {
  public readonly createListingFunction: Function;
  public readonly getListingsFunction: Function;
  public readonly registerDeviceFunction: Function;
  public readonly processNotificationsFunction: Function;

  constructor(scope: Construct, id: string, props: LambdaFunctionsProps) {
    super(scope, id);

    const commonProps = {
      runtime: Runtime.NODEJS_18_X,
      timeout: Duration.seconds(30),
      environment: {
        LISTINGS_TABLE_NAME: props.listingsTable.tableName,
        DEVICE_TABLE_NAME: props.deviceTable.tableName,
        PINPOINT_APP_ID: '${PINPOINT_APP_ID}' // Placeholder for environment variable
      }
    };

    // Listings Functions
    this.createListingFunction = new Function(this, 'CreateListingFunction', {
      ...commonProps,
      functionName: 'CreateListingFunction',
      handler: 'index.createListing',
      code: Code.fromAsset('../backend-listings/dist')
    });

    this.getListingsFunction = new Function(this, 'GetListingsFunction', {
      ...commonProps,
      functionName: 'GetListingsFunction',
      handler: 'index.getListings',
      code: Code.fromAsset('../backend-listings/dist')
    });

    // Device Function
    this.registerDeviceFunction = new Function(this, 'RegisterDeviceFunction', {
      ...commonProps,
      functionName: 'RegisterDeviceFunction',
      handler: 'index.registerDevice',
      code: Code.fromAsset('../backend-devices/dist')
    });

    // Notifications Function
    this.processNotificationsFunction = new Function(this, 'ProcessNotificationsFunction', {
      ...commonProps,
      functionName: 'ProcessNotificationsFunction',
      handler: 'index.processNotifications',
      code: Code.fromAsset('../backend-notifications/dist')
    });

    // Grant DynamoDB permissions
    props.listingsTable.grantReadWriteData(this.createListingFunction);
    props.listingsTable.grantReadData(this.getListingsFunction);
    props.deviceTable.grantReadWriteData(this.registerDeviceFunction);
    props.deviceTable.grantReadData(this.processNotificationsFunction);
  }
}