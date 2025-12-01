import { Construct } from 'constructs';
import { Table, AttributeType, BillingMode } from 'aws-cdk-lib/aws-dynamodb';
import { RemovalPolicy } from 'aws-cdk-lib';

export class DeviceTable extends Construct {
  public readonly table: Table;

  constructor(scope: Construct, id: string) {
    super(scope, id);

    this.table = new Table(this, 'DeviceTable', {
      tableName: 'DeviceTable',
      partitionKey: {
        name: 'deviceId',
        type: AttributeType.STRING
      },
      billingMode: BillingMode.PAY_PER_REQUEST,
      removalPolicy: RemovalPolicy.DESTROY // For development
    });

    // GSI for H3 cell queries to find nearby devices
    this.table.addGlobalSecondaryIndex({
      indexName: 'H3CellIndex',
      partitionKey: {
        name: 'h3Cell',
        type: AttributeType.STRING
      },
      sortKey: {
        name: 'lastSeen',
        type: AttributeType.STRING
      }
    });

    // GSI for user queries
    this.table.addGlobalSecondaryIndex({
      indexName: 'UserIndex',
      partitionKey: {
        name: 'userId',
        type: AttributeType.STRING
      },
      sortKey: {
        name: 'lastSeen',
        type: AttributeType.STRING
      }
    });
  }
}