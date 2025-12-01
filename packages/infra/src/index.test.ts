import { App } from 'aws-cdk-lib';
import { Template } from 'aws-cdk-lib/assertions';
import { HomeBusinessStack } from './home-business-stack';

describe('Infrastructure Tests', () => {
  let app: App;
  let stack: HomeBusinessStack;
  let template: Template;

  beforeEach(() => {
    app = new App();
    stack = new HomeBusinessStack(app, 'TestStack', {
      env: { account: '123456789012', region: 'us-east-1' }
    });
    template = Template.fromStack(stack);
  });

  describe('DynamoDB Tables', () => {
    it('should create ListingsTable with correct configuration', () => {
      template.hasResourceProperties('AWS::DynamoDB::Table', {
        TableName: 'ListingsTable',
        BillingMode: 'PAY_PER_REQUEST',
        KeySchema: [{
          AttributeName: 'listingId',
          KeyType: 'HASH'
        }]
      });

      template.hasResourceProperties('AWS::DynamoDB::Table', {
        GlobalSecondaryIndexes: [{
          IndexName: 'H3CellIndex',
          KeySchema: [
            { AttributeName: 'h3Cell', KeyType: 'HASH' },
            { AttributeName: 'createdAt', KeyType: 'RANGE' }
          ]
        }]
      });
    });

    it('should create DeviceTable with correct configuration', () => {
      template.hasResourceProperties('AWS::DynamoDB::Table', {
        TableName: 'DeviceTable',
        BillingMode: 'PAY_PER_REQUEST',
        KeySchema: [{
          AttributeName: 'deviceId',
          KeyType: 'HASH'
        }]
      });

      template.hasResourceProperties('AWS::DynamoDB::Table', {
        GlobalSecondaryIndexes: [{
          IndexName: 'H3CellIndex',
          KeySchema: [
            { AttributeName: 'h3Cell', KeyType: 'HASH' },
            { AttributeName: 'lastSeen', KeyType: 'RANGE' }
          ]
        }]
      });
    });
  });

  describe('Lambda Functions', () => {
    it('should create listings Lambda functions', () => {
      template.hasResourceProperties('AWS::Lambda::Function', {
        FunctionName: 'CreateListingFunction',
        Runtime: 'nodejs18.x',
        Handler: 'index.createListing'
      });

      template.hasResourceProperties('AWS::Lambda::Function', {
        FunctionName: 'GetListingsFunction',
        Runtime: 'nodejs18.x',
        Handler: 'index.getListings'
      });
    });

    it('should create device registration Lambda function', () => {
      template.hasResourceProperties('AWS::Lambda::Function', {
        FunctionName: 'RegisterDeviceFunction',
        Runtime: 'nodejs18.x',
        Handler: 'index.registerDevice'
      });
    });

    it('should create notifications Lambda function', () => {
      template.hasResourceProperties('AWS::Lambda::Function', {
        FunctionName: 'ProcessNotificationsFunction',
        Runtime: 'nodejs18.x',
        Handler: 'index.processNotifications'
      });
    });
  });

  describe('API Gateway', () => {
    it('should create REST API with correct endpoints', () => {
      template.hasResourceProperties('AWS::ApiGateway::RestApi', {
        Name: 'HomeBusinessAPI'
      });

      // Check for listings resource
      template.hasResourceProperties('AWS::ApiGateway::Resource', {
        PathPart: 'listings'
      });

      // Check for devices resource
      template.hasResourceProperties('AWS::ApiGateway::Resource', {
        PathPart: 'devices'
      });
    });
  });

  describe('Pinpoint Application', () => {
    it('should create Pinpoint application', () => {
      template.hasResourceProperties('AWS::Pinpoint::App', {
        Name: 'HomeBusinessNotifications'
      });
    });
  });

  describe('IAM Policies', () => {
    it('should grant Lambda functions DynamoDB permissions', () => {
      template.hasResourceProperties('AWS::IAM::Policy', {
        PolicyDocument: {
          Statement: [{
            Effect: 'Allow',
            Action: [
              'dynamodb:GetItem',
              'dynamodb:PutItem',
              'dynamodb:Query',
              'dynamodb:Scan',
              'dynamodb:UpdateItem'
            ]
          }]
        }
      });
    });

    it('should grant notifications Lambda Pinpoint permissions', () => {
      template.hasResourceProperties('AWS::IAM::Policy', {
        PolicyDocument: {
          Statement: [{
            Effect: 'Allow',
            Action: [
              'mobiletargeting:SendMessages'
            ]
          }]
        }
      });
    });
  });

  describe('Monitoring and Alerting', () => {
    it('should create CloudWatch dashboard', () => {
      template.hasResourceProperties('AWS::CloudWatch::Dashboard', {
        DashboardName: 'HomeBusinessMarketplace'
      });
    });

    it('should create budget with alerts', () => {
      template.hasResourceProperties('AWS::Budgets::Budget', {
        Budget: {
          BudgetName: 'HomeBusinessMarketplaceBudget',
          BudgetType: 'COST',
          TimeUnit: 'MONTHLY'
        }
      });
    });

    it('should create SNS topic for alerts', () => {
      template.hasResourceProperties('AWS::SNS::Topic', {
        TopicName: 'BudgetAlertTopic'
      });
    });
  });

  describe('Data Cleanup', () => {
    it('should create cleanup Lambda function', () => {
      template.hasResourceProperties('AWS::Lambda::Function', {
        FunctionName: 'DataCleanupFunction',
        Runtime: 'nodejs18.x',
        Handler: 'index.cleanupHandler'
      });
    });

    it('should create scheduled cleanup rule', () => {
      template.hasResourceProperties('AWS::Events::Rule', {
        ScheduleExpression: 'cron(0 2 * * ? *)'
      });
    });
  });

  describe('CloudWatch Alarms', () => {
    it('should create error alarms for Lambda functions', () => {
      template.hasResourceProperties('AWS::CloudWatch::Alarm', {
        ComparisonOperator: 'GreaterThanThreshold',
        Threshold: 5,
        EvaluationPeriods: 2
      });
    });
  });
});