import { Construct } from 'constructs';
import { Dashboard } from 'aws-cdk-lib/aws-cloudwatch';
import { Function } from 'aws-cdk-lib/aws-lambda';
import { Table } from 'aws-cdk-lib/aws-dynamodb';
import { Topic } from 'aws-cdk-lib/aws-sns';
interface MonitoringProps {
    lambdaFunctions: Function[];
    dynamoTables: Table[];
    alertTopic: Topic;
}
export declare class MonitoringConstruct extends Construct {
    readonly dashboard: Dashboard;
    constructor(scope: Construct, id: string, props: MonitoringProps);
}
export {};
