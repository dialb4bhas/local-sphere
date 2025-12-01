import { Construct } from 'constructs';
import { Function } from 'aws-cdk-lib/aws-lambda';
import { Table } from 'aws-cdk-lib/aws-dynamodb';
interface CleanupLambdaProps {
    listingsTable: Table;
    deviceTable: Table;
}
export declare class CleanupLambdaConstruct extends Construct {
    readonly cleanupFunction: Function;
    constructor(scope: Construct, id: string, props: CleanupLambdaProps);
}
export {};
