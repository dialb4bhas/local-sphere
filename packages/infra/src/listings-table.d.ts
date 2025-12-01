import { Construct } from 'constructs';
import { Table } from 'aws-cdk-lib/aws-dynamodb';
export declare class ListingsTable extends Construct {
    readonly table: Table;
    constructor(scope: Construct, id: string);
}
