import { Construct } from 'constructs';
import { RestApi, LambdaIntegration, Cors } from 'aws-cdk-lib/aws-apigateway';
import { Function } from 'aws-cdk-lib/aws-lambda';

interface ApiGatewayProps {
  createListingFunction: Function;
  getListingsFunction: Function;
  registerDeviceFunction: Function;
  waitlistFunction: Function;
}

export class ApiGatewayConstruct extends Construct {
  public readonly api: RestApi;

  constructor(scope: Construct, id: string, props: ApiGatewayProps) {
    super(scope, id);

    this.api = new RestApi(this, 'HomeBusinessAPI', {
      restApiName: 'HomeBusinessAPI',
      description: 'API for Home Business Marketplace',
      defaultCorsPreflightOptions: {
        allowOrigins: Cors.ALL_ORIGINS,
        allowMethods: Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'Authorization']
      }
    });

    // v1 API version
    const v1 = this.api.root.addResource('v1');

    // Listings endpoints
    const listings = v1.addResource('listings');
    listings.addMethod('POST', new LambdaIntegration(props.createListingFunction));
    listings.addMethod('GET', new LambdaIntegration(props.getListingsFunction));

    // Devices endpoints
    const devices = v1.addResource('devices');
    devices.addMethod('POST', new LambdaIntegration(props.registerDeviceFunction));

    // Waitlist endpoints
    const waitlist = v1.addResource('waitlist');
    waitlist.addMethod('POST', new LambdaIntegration(props.waitlistFunction));
  }
}