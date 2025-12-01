import { Construct } from 'constructs';
import { Function } from 'aws-cdk-lib/aws-lambda';
import { Table } from 'aws-cdk-lib/aws-dynamodb';
interface LambdaFunctionsProps {
    listingsTable: Table;
    deviceTable: Table;
}
export declare class LambdaFunctions extends Construct {
    readonly createListingFunction: Function;
    readonly getListingsFunction: Function;
    readonly registerDeviceFunction: Function;
    readonly processNotificationsFunction: Function;
    constructor(scope: Construct, id: string, props: LambdaFunctionsProps);
}
export {};
