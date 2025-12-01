import { Construct } from 'constructs';
import { CfnApp } from 'aws-cdk-lib/aws-pinpoint';
import { Function } from 'aws-cdk-lib/aws-lambda';
interface PinpointProps {
    notificationsFunction: Function;
}
export declare class PinpointConstruct extends Construct {
    readonly app: CfnApp;
    constructor(scope: Construct, id: string, props: PinpointProps);
}
export {};
