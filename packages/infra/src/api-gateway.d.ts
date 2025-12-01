import { Construct } from 'constructs';
import { RestApi } from 'aws-cdk-lib/aws-apigateway';
import { Function } from 'aws-cdk-lib/aws-lambda';
interface ApiGatewayProps {
    createListingFunction: Function;
    getListingsFunction: Function;
    registerDeviceFunction: Function;
}
export declare class ApiGatewayConstruct extends Construct {
    readonly api: RestApi;
    constructor(scope: Construct, id: string, props: ApiGatewayProps);
}
export {};
