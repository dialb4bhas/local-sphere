import { Construct } from 'constructs';
import { CfnApp } from 'aws-cdk-lib/aws-pinpoint';
import { Function } from 'aws-cdk-lib/aws-lambda';
import { PolicyStatement, Effect } from 'aws-cdk-lib/aws-iam';

interface PinpointProps {
  notificationsFunction: Function;
}

export class PinpointConstruct extends Construct {
  public readonly app: CfnApp;

  constructor(scope: Construct, id: string, props: PinpointProps) {
    super(scope, id);

    // Pinpoint Application
    this.app = new CfnApp(this, 'PinpointApp', {
      name: 'HomeBusinessNotifications'
    });

    // Grant Pinpoint permissions to notifications function
    props.notificationsFunction.addToRolePolicy(new PolicyStatement({
      effect: Effect.ALLOW,
      actions: [
        'mobiletargeting:SendMessages',
        'mobiletargeting:GetApp',
        'mobiletargeting:GetApplicationSettings'
      ],
      resources: [this.app.attrArn]
    }));

    // Add Pinpoint app ID to function environment
    props.notificationsFunction.addEnvironment('PINPOINT_APP_ID', this.app.ref);
  }
}