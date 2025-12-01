import { App } from 'aws-cdk-lib';
import { HomeBusinessStack } from './home-business-stack';

export class InfraApp extends App {
  constructor() {
    super();
    
    new HomeBusinessStack(this, 'HomeBusinessStack', {
      env: {
        account: process.env.CDK_DEFAULT_ACCOUNT,
        region: process.env.CDK_DEFAULT_REGION || 'us-east-1'
      }
    });
  }
}

export * from './home-business-stack';
export * from './listings-table';
export * from './device-table';
export * from './monitoring';
export * from './budget';
export * from './cleanup-lambda';
export * from './lambda-functions';
export * from './api-gateway';
export * from './pinpoint';