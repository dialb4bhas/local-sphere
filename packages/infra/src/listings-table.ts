import { Construct } from 'constructs';
import { Table, AttributeType, BillingMode } from 'aws-cdk-lib/aws-dynamodb';
import { RemovalPolicy } from 'aws-cdk-lib';

export class ListingsTable extends Construct {
  public readonly table: Table;

  constructor(scope: Construct, id: string) {
    super(scope, id);

    this.table = new Table(this, 'ListingsTable', {
      tableName: 'ListingsTable',
      partitionKey: {
        name: 'listingId',
        type: AttributeType.STRING
      },
      billingMode: BillingMode.PAY_PER_REQUEST,
      removalPolicy: RemovalPolicy.DESTROY // For development
    });

    // GSI for geospatial queries using H3 cells
    this.table.addGlobalSecondaryIndex({
      indexName: 'H3CellIndex',
      partitionKey: {
        name: 'h3Cell',
        type: AttributeType.STRING
      },
      sortKey: {
        name: 'createdAt',
        type: AttributeType.STRING
      }
    });
  }
}