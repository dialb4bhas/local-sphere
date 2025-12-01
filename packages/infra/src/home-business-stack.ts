import { Stack, StackProps } from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { ListingsTable } from './listings-table';
import { DeviceTable } from './device-table';
import { ApiGatewayConstruct } from './api-gateway';
import { LambdaFunctions } from './lambda-functions';
import { NotificationConstruct } from './notifications';
import { MonitoringConstruct } from './monitoring';
import { BudgetConstruct } from './budget';
import { CleanupLambdaConstruct } from './cleanup-lambda';
import { WaitlistStack } from './waitlist-stack';

interface HomeBusinessStackProps extends StackProps {
  budgetLimit?: number;
  alertEmail?: string;
  notificationPhone?: string;
}

export class HomeBusinessStack extends Stack {
  constructor(scope: Construct, id: string, props?: HomeBusinessStackProps) {
    super(scope, id, props);

    // DynamoDB Tables
    const listingsTable = new ListingsTable(this, 'ListingsTable');
    const deviceTable = new DeviceTable(this, 'DeviceTable');

    // Lambda Functions
    const lambdaFunctions = new LambdaFunctions(this, 'LambdaFunctions', {
      listingsTable: listingsTable.table,
      deviceTable: deviceTable.table
    });

    // Cleanup Lambda
    const cleanupLambda = new CleanupLambdaConstruct(this, 'CleanupLambda', {
      listingsTable: listingsTable.table,
      deviceTable: deviceTable.table
    });

    // Waitlist
    const waitlistStack = new WaitlistStack(this, 'Waitlist', {
      notificationEmail: props?.alertEmail,
      notificationPhone: props?.notificationPhone
    });

    // API Gateway
    new ApiGatewayConstruct(this, 'ApiGateway', {
      createListingFunction: lambdaFunctions.createListingFunction,
      getListingsFunction: lambdaFunctions.getListingsFunction,
      registerDeviceFunction: lambdaFunctions.registerDeviceFunction,
      waitlistFunction: waitlistStack.waitlistFunction
    });

    // SNS Notifications
    new NotificationConstruct(this, 'Notifications', {
      notificationsFunction: lambdaFunctions.processNotificationsFunction
    });

    // Budget and Alerts
    const budget = new BudgetConstruct(this, 'Budget', {
      monthlyBudgetLimit: props?.budgetLimit || 100,
      alertEmail: props?.alertEmail || 'admin@homebusiness.local'
    });

    // Monitoring Dashboard
    new MonitoringConstruct(this, 'Monitoring', {
      lambdaFunctions: [
        lambdaFunctions.createListingFunction,
        lambdaFunctions.getListingsFunction,
        lambdaFunctions.registerDeviceFunction,
        lambdaFunctions.processNotificationsFunction,
        cleanupLambda.cleanupFunction
      ],
      dynamoTables: [listingsTable.table, deviceTable.table],
      alertTopic: budget.alertTopic
    });
  }
}