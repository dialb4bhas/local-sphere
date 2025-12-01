"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const aws_cdk_lib_1 = require("aws-cdk-lib");
const assertions_1 = require("aws-cdk-lib/assertions");
const home_business_stack_1 = require("./home-business-stack");
describe('Infrastructure Tests', () => {
    let app;
    let stack;
    let template;
    beforeEach(() => {
        app = new aws_cdk_lib_1.App();
        stack = new home_business_stack_1.HomeBusinessStack(app, 'TestStack', {
            env: { account: '123456789012', region: 'us-east-1' }
        });
        template = assertions_1.Template.fromStack(stack);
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXgudGVzdC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbImluZGV4LnRlc3QudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFBQSw2Q0FBa0M7QUFDbEMsdURBQWtEO0FBQ2xELCtEQUEwRDtBQUUxRCxRQUFRLENBQUMsc0JBQXNCLEVBQUUsR0FBRyxFQUFFO0lBQ3BDLElBQUksR0FBUSxDQUFDO0lBQ2IsSUFBSSxLQUF3QixDQUFDO0lBQzdCLElBQUksUUFBa0IsQ0FBQztJQUV2QixVQUFVLENBQUMsR0FBRyxFQUFFO1FBQ2QsR0FBRyxHQUFHLElBQUksaUJBQUcsRUFBRSxDQUFDO1FBQ2hCLEtBQUssR0FBRyxJQUFJLHVDQUFpQixDQUFDLEdBQUcsRUFBRSxXQUFXLEVBQUU7WUFDOUMsR0FBRyxFQUFFLEVBQUUsT0FBTyxFQUFFLGNBQWMsRUFBRSxNQUFNLEVBQUUsV0FBVyxFQUFFO1NBQ3RELENBQUMsQ0FBQztRQUNILFFBQVEsR0FBRyxxQkFBUSxDQUFDLFNBQVMsQ0FBQyxLQUFLLENBQUMsQ0FBQztJQUN2QyxDQUFDLENBQUMsQ0FBQztJQUVILFFBQVEsQ0FBQyxpQkFBaUIsRUFBRSxHQUFHLEVBQUU7UUFDL0IsRUFBRSxDQUFDLHdEQUF3RCxFQUFFLEdBQUcsRUFBRTtZQUNoRSxRQUFRLENBQUMscUJBQXFCLENBQUMsc0JBQXNCLEVBQUU7Z0JBQ3JELFNBQVMsRUFBRSxlQUFlO2dCQUMxQixXQUFXLEVBQUUsaUJBQWlCO2dCQUM5QixTQUFTLEVBQUUsQ0FBQzt3QkFDVixhQUFhLEVBQUUsV0FBVzt3QkFDMUIsT0FBTyxFQUFFLE1BQU07cUJBQ2hCLENBQUM7YUFDSCxDQUFDLENBQUM7WUFFSCxRQUFRLENBQUMscUJBQXFCLENBQUMsc0JBQXNCLEVBQUU7Z0JBQ3JELHNCQUFzQixFQUFFLENBQUM7d0JBQ3ZCLFNBQVMsRUFBRSxhQUFhO3dCQUN4QixTQUFTLEVBQUU7NEJBQ1QsRUFBRSxhQUFhLEVBQUUsUUFBUSxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUU7NEJBQzVDLEVBQUUsYUFBYSxFQUFFLFdBQVcsRUFBRSxPQUFPLEVBQUUsT0FBTyxFQUFFO3lCQUNqRDtxQkFDRixDQUFDO2FBQ0gsQ0FBQyxDQUFDO1FBQ0wsQ0FBQyxDQUFDLENBQUM7UUFFSCxFQUFFLENBQUMsc0RBQXNELEVBQUUsR0FBRyxFQUFFO1lBQzlELFFBQVEsQ0FBQyxxQkFBcUIsQ0FBQyxzQkFBc0IsRUFBRTtnQkFDckQsU0FBUyxFQUFFLGFBQWE7Z0JBQ3hCLFdBQVcsRUFBRSxpQkFBaUI7Z0JBQzlCLFNBQVMsRUFBRSxDQUFDO3dCQUNWLGFBQWEsRUFBRSxVQUFVO3dCQUN6QixPQUFPLEVBQUUsTUFBTTtxQkFDaEIsQ0FBQzthQUNILENBQUMsQ0FBQztZQUVILFFBQVEsQ0FBQyxxQkFBcUIsQ0FBQyxzQkFBc0IsRUFBRTtnQkFDckQsc0JBQXNCLEVBQUUsQ0FBQzt3QkFDdkIsU0FBUyxFQUFFLGFBQWE7d0JBQ3hCLFNBQVMsRUFBRTs0QkFDVCxFQUFFLGFBQWEsRUFBRSxRQUFRLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRTs0QkFDNUMsRUFBRSxhQUFhLEVBQUUsVUFBVSxFQUFFLE9BQU8sRUFBRSxPQUFPLEVBQUU7eUJBQ2hEO3FCQUNGLENBQUM7YUFDSCxDQUFDLENBQUM7UUFDTCxDQUFDLENBQUMsQ0FBQztJQUNMLENBQUMsQ0FBQyxDQUFDO0lBRUgsUUFBUSxDQUFDLGtCQUFrQixFQUFFLEdBQUcsRUFBRTtRQUNoQyxFQUFFLENBQUMseUNBQXlDLEVBQUUsR0FBRyxFQUFFO1lBQ2pELFFBQVEsQ0FBQyxxQkFBcUIsQ0FBQyx1QkFBdUIsRUFBRTtnQkFDdEQsWUFBWSxFQUFFLHVCQUF1QjtnQkFDckMsT0FBTyxFQUFFLFlBQVk7Z0JBQ3JCLE9BQU8sRUFBRSxxQkFBcUI7YUFDL0IsQ0FBQyxDQUFDO1lBRUgsUUFBUSxDQUFDLHFCQUFxQixDQUFDLHVCQUF1QixFQUFFO2dCQUN0RCxZQUFZLEVBQUUscUJBQXFCO2dCQUNuQyxPQUFPLEVBQUUsWUFBWTtnQkFDckIsT0FBTyxFQUFFLG1CQUFtQjthQUM3QixDQUFDLENBQUM7UUFDTCxDQUFDLENBQUMsQ0FBQztRQUVILEVBQUUsQ0FBQyxtREFBbUQsRUFBRSxHQUFHLEVBQUU7WUFDM0QsUUFBUSxDQUFDLHFCQUFxQixDQUFDLHVCQUF1QixFQUFFO2dCQUN0RCxZQUFZLEVBQUUsd0JBQXdCO2dCQUN0QyxPQUFPLEVBQUUsWUFBWTtnQkFDckIsT0FBTyxFQUFFLHNCQUFzQjthQUNoQyxDQUFDLENBQUM7UUFDTCxDQUFDLENBQUMsQ0FBQztRQUVILEVBQUUsQ0FBQyw2Q0FBNkMsRUFBRSxHQUFHLEVBQUU7WUFDckQsUUFBUSxDQUFDLHFCQUFxQixDQUFDLHVCQUF1QixFQUFFO2dCQUN0RCxZQUFZLEVBQUUsOEJBQThCO2dCQUM1QyxPQUFPLEVBQUUsWUFBWTtnQkFDckIsT0FBTyxFQUFFLDRCQUE0QjthQUN0QyxDQUFDLENBQUM7UUFDTCxDQUFDLENBQUMsQ0FBQztJQUNMLENBQUMsQ0FBQyxDQUFDO0lBRUgsUUFBUSxDQUFDLGFBQWEsRUFBRSxHQUFHLEVBQUU7UUFDM0IsRUFBRSxDQUFDLCtDQUErQyxFQUFFLEdBQUcsRUFBRTtZQUN2RCxRQUFRLENBQUMscUJBQXFCLENBQUMsMEJBQTBCLEVBQUU7Z0JBQ3pELElBQUksRUFBRSxpQkFBaUI7YUFDeEIsQ0FBQyxDQUFDO1lBRUgsOEJBQThCO1lBQzlCLFFBQVEsQ0FBQyxxQkFBcUIsQ0FBQywyQkFBMkIsRUFBRTtnQkFDMUQsUUFBUSxFQUFFLFVBQVU7YUFDckIsQ0FBQyxDQUFDO1lBRUgsNkJBQTZCO1lBQzdCLFFBQVEsQ0FBQyxxQkFBcUIsQ0FBQywyQkFBMkIsRUFBRTtnQkFDMUQsUUFBUSxFQUFFLFNBQVM7YUFDcEIsQ0FBQyxDQUFDO1FBQ0wsQ0FBQyxDQUFDLENBQUM7SUFDTCxDQUFDLENBQUMsQ0FBQztJQUVILFFBQVEsQ0FBQyxzQkFBc0IsRUFBRSxHQUFHLEVBQUU7UUFDcEMsRUFBRSxDQUFDLG9DQUFvQyxFQUFFLEdBQUcsRUFBRTtZQUM1QyxRQUFRLENBQUMscUJBQXFCLENBQUMsb0JBQW9CLEVBQUU7Z0JBQ25ELElBQUksRUFBRSwyQkFBMkI7YUFDbEMsQ0FBQyxDQUFDO1FBQ0wsQ0FBQyxDQUFDLENBQUM7SUFDTCxDQUFDLENBQUMsQ0FBQztJQUVILFFBQVEsQ0FBQyxjQUFjLEVBQUUsR0FBRyxFQUFFO1FBQzVCLEVBQUUsQ0FBQyxvREFBb0QsRUFBRSxHQUFHLEVBQUU7WUFDNUQsUUFBUSxDQUFDLHFCQUFxQixDQUFDLGtCQUFrQixFQUFFO2dCQUNqRCxjQUFjLEVBQUU7b0JBQ2QsU0FBUyxFQUFFLENBQUM7NEJBQ1YsTUFBTSxFQUFFLE9BQU87NEJBQ2YsTUFBTSxFQUFFO2dDQUNOLGtCQUFrQjtnQ0FDbEIsa0JBQWtCO2dDQUNsQixnQkFBZ0I7Z0NBQ2hCLGVBQWU7Z0NBQ2YscUJBQXFCOzZCQUN0Qjt5QkFDRixDQUFDO2lCQUNIO2FBQ0YsQ0FBQyxDQUFDO1FBQ0wsQ0FBQyxDQUFDLENBQUM7UUFFSCxFQUFFLENBQUMsd0RBQXdELEVBQUUsR0FBRyxFQUFFO1lBQ2hFLFFBQVEsQ0FBQyxxQkFBcUIsQ0FBQyxrQkFBa0IsRUFBRTtnQkFDakQsY0FBYyxFQUFFO29CQUNkLFNBQVMsRUFBRSxDQUFDOzRCQUNWLE1BQU0sRUFBRSxPQUFPOzRCQUNmLE1BQU0sRUFBRTtnQ0FDTiw4QkFBOEI7NkJBQy9CO3lCQUNGLENBQUM7aUJBQ0g7YUFDRixDQUFDLENBQUM7UUFDTCxDQUFDLENBQUMsQ0FBQztJQUNMLENBQUMsQ0FBQyxDQUFDO0lBRUgsUUFBUSxDQUFDLHlCQUF5QixFQUFFLEdBQUcsRUFBRTtRQUN2QyxFQUFFLENBQUMsb0NBQW9DLEVBQUUsR0FBRyxFQUFFO1lBQzVDLFFBQVEsQ0FBQyxxQkFBcUIsQ0FBQyw0QkFBNEIsRUFBRTtnQkFDM0QsYUFBYSxFQUFFLHlCQUF5QjthQUN6QyxDQUFDLENBQUM7UUFDTCxDQUFDLENBQUMsQ0FBQztRQUVILEVBQUUsQ0FBQyxrQ0FBa0MsRUFBRSxHQUFHLEVBQUU7WUFDMUMsUUFBUSxDQUFDLHFCQUFxQixDQUFDLHNCQUFzQixFQUFFO2dCQUNyRCxNQUFNLEVBQUU7b0JBQ04sVUFBVSxFQUFFLCtCQUErQjtvQkFDM0MsVUFBVSxFQUFFLE1BQU07b0JBQ2xCLFFBQVEsRUFBRSxTQUFTO2lCQUNwQjthQUNGLENBQUMsQ0FBQztRQUNMLENBQUMsQ0FBQyxDQUFDO1FBRUgsRUFBRSxDQUFDLG9DQUFvQyxFQUFFLEdBQUcsRUFBRTtZQUM1QyxRQUFRLENBQUMscUJBQXFCLENBQUMsaUJBQWlCLEVBQUU7Z0JBQ2hELFNBQVMsRUFBRSxrQkFBa0I7YUFDOUIsQ0FBQyxDQUFDO1FBQ0wsQ0FBQyxDQUFDLENBQUM7SUFDTCxDQUFDLENBQUMsQ0FBQztJQUVILFFBQVEsQ0FBQyxjQUFjLEVBQUUsR0FBRyxFQUFFO1FBQzVCLEVBQUUsQ0FBQyx1Q0FBdUMsRUFBRSxHQUFHLEVBQUU7WUFDL0MsUUFBUSxDQUFDLHFCQUFxQixDQUFDLHVCQUF1QixFQUFFO2dCQUN0RCxZQUFZLEVBQUUscUJBQXFCO2dCQUNuQyxPQUFPLEVBQUUsWUFBWTtnQkFDckIsT0FBTyxFQUFFLHNCQUFzQjthQUNoQyxDQUFDLENBQUM7UUFDTCxDQUFDLENBQUMsQ0FBQztRQUVILEVBQUUsQ0FBQyxzQ0FBc0MsRUFBRSxHQUFHLEVBQUU7WUFDOUMsUUFBUSxDQUFDLHFCQUFxQixDQUFDLG1CQUFtQixFQUFFO2dCQUNsRCxrQkFBa0IsRUFBRSxtQkFBbUI7YUFDeEMsQ0FBQyxDQUFDO1FBQ0wsQ0FBQyxDQUFDLENBQUM7SUFDTCxDQUFDLENBQUMsQ0FBQztJQUVILFFBQVEsQ0FBQyxtQkFBbUIsRUFBRSxHQUFHLEVBQUU7UUFDakMsRUFBRSxDQUFDLGlEQUFpRCxFQUFFLEdBQUcsRUFBRTtZQUN6RCxRQUFRLENBQUMscUJBQXFCLENBQUMsd0JBQXdCLEVBQUU7Z0JBQ3ZELGtCQUFrQixFQUFFLHNCQUFzQjtnQkFDMUMsU0FBUyxFQUFFLENBQUM7Z0JBQ1osaUJBQWlCLEVBQUUsQ0FBQzthQUNyQixDQUFDLENBQUM7UUFDTCxDQUFDLENBQUMsQ0FBQztJQUNMLENBQUMsQ0FBQyxDQUFDO0FBQ0wsQ0FBQyxDQUFDLENBQUMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBBcHAgfSBmcm9tICdhd3MtY2RrLWxpYic7XG5pbXBvcnQgeyBUZW1wbGF0ZSB9IGZyb20gJ2F3cy1jZGstbGliL2Fzc2VydGlvbnMnO1xuaW1wb3J0IHsgSG9tZUJ1c2luZXNzU3RhY2sgfSBmcm9tICcuL2hvbWUtYnVzaW5lc3Mtc3RhY2snO1xuXG5kZXNjcmliZSgnSW5mcmFzdHJ1Y3R1cmUgVGVzdHMnLCAoKSA9PiB7XG4gIGxldCBhcHA6IEFwcDtcbiAgbGV0IHN0YWNrOiBIb21lQnVzaW5lc3NTdGFjaztcbiAgbGV0IHRlbXBsYXRlOiBUZW1wbGF0ZTtcblxuICBiZWZvcmVFYWNoKCgpID0+IHtcbiAgICBhcHAgPSBuZXcgQXBwKCk7XG4gICAgc3RhY2sgPSBuZXcgSG9tZUJ1c2luZXNzU3RhY2soYXBwLCAnVGVzdFN0YWNrJywge1xuICAgICAgZW52OiB7IGFjY291bnQ6ICcxMjM0NTY3ODkwMTInLCByZWdpb246ICd1cy1lYXN0LTEnIH1cbiAgICB9KTtcbiAgICB0ZW1wbGF0ZSA9IFRlbXBsYXRlLmZyb21TdGFjayhzdGFjayk7XG4gIH0pO1xuXG4gIGRlc2NyaWJlKCdEeW5hbW9EQiBUYWJsZXMnLCAoKSA9PiB7XG4gICAgaXQoJ3Nob3VsZCBjcmVhdGUgTGlzdGluZ3NUYWJsZSB3aXRoIGNvcnJlY3QgY29uZmlndXJhdGlvbicsICgpID0+IHtcbiAgICAgIHRlbXBsYXRlLmhhc1Jlc291cmNlUHJvcGVydGllcygnQVdTOjpEeW5hbW9EQjo6VGFibGUnLCB7XG4gICAgICAgIFRhYmxlTmFtZTogJ0xpc3RpbmdzVGFibGUnLFxuICAgICAgICBCaWxsaW5nTW9kZTogJ1BBWV9QRVJfUkVRVUVTVCcsXG4gICAgICAgIEtleVNjaGVtYTogW3tcbiAgICAgICAgICBBdHRyaWJ1dGVOYW1lOiAnbGlzdGluZ0lkJyxcbiAgICAgICAgICBLZXlUeXBlOiAnSEFTSCdcbiAgICAgICAgfV1cbiAgICAgIH0pO1xuXG4gICAgICB0ZW1wbGF0ZS5oYXNSZXNvdXJjZVByb3BlcnRpZXMoJ0FXUzo6RHluYW1vREI6OlRhYmxlJywge1xuICAgICAgICBHbG9iYWxTZWNvbmRhcnlJbmRleGVzOiBbe1xuICAgICAgICAgIEluZGV4TmFtZTogJ0gzQ2VsbEluZGV4JyxcbiAgICAgICAgICBLZXlTY2hlbWE6IFtcbiAgICAgICAgICAgIHsgQXR0cmlidXRlTmFtZTogJ2gzQ2VsbCcsIEtleVR5cGU6ICdIQVNIJyB9LFxuICAgICAgICAgICAgeyBBdHRyaWJ1dGVOYW1lOiAnY3JlYXRlZEF0JywgS2V5VHlwZTogJ1JBTkdFJyB9XG4gICAgICAgICAgXVxuICAgICAgICB9XVxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBpdCgnc2hvdWxkIGNyZWF0ZSBEZXZpY2VUYWJsZSB3aXRoIGNvcnJlY3QgY29uZmlndXJhdGlvbicsICgpID0+IHtcbiAgICAgIHRlbXBsYXRlLmhhc1Jlc291cmNlUHJvcGVydGllcygnQVdTOjpEeW5hbW9EQjo6VGFibGUnLCB7XG4gICAgICAgIFRhYmxlTmFtZTogJ0RldmljZVRhYmxlJyxcbiAgICAgICAgQmlsbGluZ01vZGU6ICdQQVlfUEVSX1JFUVVFU1QnLFxuICAgICAgICBLZXlTY2hlbWE6IFt7XG4gICAgICAgICAgQXR0cmlidXRlTmFtZTogJ2RldmljZUlkJyxcbiAgICAgICAgICBLZXlUeXBlOiAnSEFTSCdcbiAgICAgICAgfV1cbiAgICAgIH0pO1xuXG4gICAgICB0ZW1wbGF0ZS5oYXNSZXNvdXJjZVByb3BlcnRpZXMoJ0FXUzo6RHluYW1vREI6OlRhYmxlJywge1xuICAgICAgICBHbG9iYWxTZWNvbmRhcnlJbmRleGVzOiBbe1xuICAgICAgICAgIEluZGV4TmFtZTogJ0gzQ2VsbEluZGV4JyxcbiAgICAgICAgICBLZXlTY2hlbWE6IFtcbiAgICAgICAgICAgIHsgQXR0cmlidXRlTmFtZTogJ2gzQ2VsbCcsIEtleVR5cGU6ICdIQVNIJyB9LFxuICAgICAgICAgICAgeyBBdHRyaWJ1dGVOYW1lOiAnbGFzdFNlZW4nLCBLZXlUeXBlOiAnUkFOR0UnIH1cbiAgICAgICAgICBdXG4gICAgICAgIH1dXG4gICAgICB9KTtcbiAgICB9KTtcbiAgfSk7XG5cbiAgZGVzY3JpYmUoJ0xhbWJkYSBGdW5jdGlvbnMnLCAoKSA9PiB7XG4gICAgaXQoJ3Nob3VsZCBjcmVhdGUgbGlzdGluZ3MgTGFtYmRhIGZ1bmN0aW9ucycsICgpID0+IHtcbiAgICAgIHRlbXBsYXRlLmhhc1Jlc291cmNlUHJvcGVydGllcygnQVdTOjpMYW1iZGE6OkZ1bmN0aW9uJywge1xuICAgICAgICBGdW5jdGlvbk5hbWU6ICdDcmVhdGVMaXN0aW5nRnVuY3Rpb24nLFxuICAgICAgICBSdW50aW1lOiAnbm9kZWpzMTgueCcsXG4gICAgICAgIEhhbmRsZXI6ICdpbmRleC5jcmVhdGVMaXN0aW5nJ1xuICAgICAgfSk7XG5cbiAgICAgIHRlbXBsYXRlLmhhc1Jlc291cmNlUHJvcGVydGllcygnQVdTOjpMYW1iZGE6OkZ1bmN0aW9uJywge1xuICAgICAgICBGdW5jdGlvbk5hbWU6ICdHZXRMaXN0aW5nc0Z1bmN0aW9uJyxcbiAgICAgICAgUnVudGltZTogJ25vZGVqczE4LngnLFxuICAgICAgICBIYW5kbGVyOiAnaW5kZXguZ2V0TGlzdGluZ3MnXG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIGl0KCdzaG91bGQgY3JlYXRlIGRldmljZSByZWdpc3RyYXRpb24gTGFtYmRhIGZ1bmN0aW9uJywgKCkgPT4ge1xuICAgICAgdGVtcGxhdGUuaGFzUmVzb3VyY2VQcm9wZXJ0aWVzKCdBV1M6OkxhbWJkYTo6RnVuY3Rpb24nLCB7XG4gICAgICAgIEZ1bmN0aW9uTmFtZTogJ1JlZ2lzdGVyRGV2aWNlRnVuY3Rpb24nLFxuICAgICAgICBSdW50aW1lOiAnbm9kZWpzMTgueCcsXG4gICAgICAgIEhhbmRsZXI6ICdpbmRleC5yZWdpc3RlckRldmljZSdcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgaXQoJ3Nob3VsZCBjcmVhdGUgbm90aWZpY2F0aW9ucyBMYW1iZGEgZnVuY3Rpb24nLCAoKSA9PiB7XG4gICAgICB0ZW1wbGF0ZS5oYXNSZXNvdXJjZVByb3BlcnRpZXMoJ0FXUzo6TGFtYmRhOjpGdW5jdGlvbicsIHtcbiAgICAgICAgRnVuY3Rpb25OYW1lOiAnUHJvY2Vzc05vdGlmaWNhdGlvbnNGdW5jdGlvbicsXG4gICAgICAgIFJ1bnRpbWU6ICdub2RlanMxOC54JyxcbiAgICAgICAgSGFuZGxlcjogJ2luZGV4LnByb2Nlc3NOb3RpZmljYXRpb25zJ1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH0pO1xuXG4gIGRlc2NyaWJlKCdBUEkgR2F0ZXdheScsICgpID0+IHtcbiAgICBpdCgnc2hvdWxkIGNyZWF0ZSBSRVNUIEFQSSB3aXRoIGNvcnJlY3QgZW5kcG9pbnRzJywgKCkgPT4ge1xuICAgICAgdGVtcGxhdGUuaGFzUmVzb3VyY2VQcm9wZXJ0aWVzKCdBV1M6OkFwaUdhdGV3YXk6OlJlc3RBcGknLCB7XG4gICAgICAgIE5hbWU6ICdIb21lQnVzaW5lc3NBUEknXG4gICAgICB9KTtcblxuICAgICAgLy8gQ2hlY2sgZm9yIGxpc3RpbmdzIHJlc291cmNlXG4gICAgICB0ZW1wbGF0ZS5oYXNSZXNvdXJjZVByb3BlcnRpZXMoJ0FXUzo6QXBpR2F0ZXdheTo6UmVzb3VyY2UnLCB7XG4gICAgICAgIFBhdGhQYXJ0OiAnbGlzdGluZ3MnXG4gICAgICB9KTtcblxuICAgICAgLy8gQ2hlY2sgZm9yIGRldmljZXMgcmVzb3VyY2VcbiAgICAgIHRlbXBsYXRlLmhhc1Jlc291cmNlUHJvcGVydGllcygnQVdTOjpBcGlHYXRld2F5OjpSZXNvdXJjZScsIHtcbiAgICAgICAgUGF0aFBhcnQ6ICdkZXZpY2VzJ1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH0pO1xuXG4gIGRlc2NyaWJlKCdQaW5wb2ludCBBcHBsaWNhdGlvbicsICgpID0+IHtcbiAgICBpdCgnc2hvdWxkIGNyZWF0ZSBQaW5wb2ludCBhcHBsaWNhdGlvbicsICgpID0+IHtcbiAgICAgIHRlbXBsYXRlLmhhc1Jlc291cmNlUHJvcGVydGllcygnQVdTOjpQaW5wb2ludDo6QXBwJywge1xuICAgICAgICBOYW1lOiAnSG9tZUJ1c2luZXNzTm90aWZpY2F0aW9ucydcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9KTtcblxuICBkZXNjcmliZSgnSUFNIFBvbGljaWVzJywgKCkgPT4ge1xuICAgIGl0KCdzaG91bGQgZ3JhbnQgTGFtYmRhIGZ1bmN0aW9ucyBEeW5hbW9EQiBwZXJtaXNzaW9ucycsICgpID0+IHtcbiAgICAgIHRlbXBsYXRlLmhhc1Jlc291cmNlUHJvcGVydGllcygnQVdTOjpJQU06OlBvbGljeScsIHtcbiAgICAgICAgUG9saWN5RG9jdW1lbnQ6IHtcbiAgICAgICAgICBTdGF0ZW1lbnQ6IFt7XG4gICAgICAgICAgICBFZmZlY3Q6ICdBbGxvdycsXG4gICAgICAgICAgICBBY3Rpb246IFtcbiAgICAgICAgICAgICAgJ2R5bmFtb2RiOkdldEl0ZW0nLFxuICAgICAgICAgICAgICAnZHluYW1vZGI6UHV0SXRlbScsXG4gICAgICAgICAgICAgICdkeW5hbW9kYjpRdWVyeScsXG4gICAgICAgICAgICAgICdkeW5hbW9kYjpTY2FuJyxcbiAgICAgICAgICAgICAgJ2R5bmFtb2RiOlVwZGF0ZUl0ZW0nXG4gICAgICAgICAgICBdXG4gICAgICAgICAgfV1cbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBpdCgnc2hvdWxkIGdyYW50IG5vdGlmaWNhdGlvbnMgTGFtYmRhIFBpbnBvaW50IHBlcm1pc3Npb25zJywgKCkgPT4ge1xuICAgICAgdGVtcGxhdGUuaGFzUmVzb3VyY2VQcm9wZXJ0aWVzKCdBV1M6OklBTTo6UG9saWN5Jywge1xuICAgICAgICBQb2xpY3lEb2N1bWVudDoge1xuICAgICAgICAgIFN0YXRlbWVudDogW3tcbiAgICAgICAgICAgIEVmZmVjdDogJ0FsbG93JyxcbiAgICAgICAgICAgIEFjdGlvbjogW1xuICAgICAgICAgICAgICAnbW9iaWxldGFyZ2V0aW5nOlNlbmRNZXNzYWdlcydcbiAgICAgICAgICAgIF1cbiAgICAgICAgICB9XVxuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfSk7XG5cbiAgZGVzY3JpYmUoJ01vbml0b3JpbmcgYW5kIEFsZXJ0aW5nJywgKCkgPT4ge1xuICAgIGl0KCdzaG91bGQgY3JlYXRlIENsb3VkV2F0Y2ggZGFzaGJvYXJkJywgKCkgPT4ge1xuICAgICAgdGVtcGxhdGUuaGFzUmVzb3VyY2VQcm9wZXJ0aWVzKCdBV1M6OkNsb3VkV2F0Y2g6OkRhc2hib2FyZCcsIHtcbiAgICAgICAgRGFzaGJvYXJkTmFtZTogJ0hvbWVCdXNpbmVzc01hcmtldHBsYWNlJ1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBpdCgnc2hvdWxkIGNyZWF0ZSBidWRnZXQgd2l0aCBhbGVydHMnLCAoKSA9PiB7XG4gICAgICB0ZW1wbGF0ZS5oYXNSZXNvdXJjZVByb3BlcnRpZXMoJ0FXUzo6QnVkZ2V0czo6QnVkZ2V0Jywge1xuICAgICAgICBCdWRnZXQ6IHtcbiAgICAgICAgICBCdWRnZXROYW1lOiAnSG9tZUJ1c2luZXNzTWFya2V0cGxhY2VCdWRnZXQnLFxuICAgICAgICAgIEJ1ZGdldFR5cGU6ICdDT1NUJyxcbiAgICAgICAgICBUaW1lVW5pdDogJ01PTlRITFknXG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgaXQoJ3Nob3VsZCBjcmVhdGUgU05TIHRvcGljIGZvciBhbGVydHMnLCAoKSA9PiB7XG4gICAgICB0ZW1wbGF0ZS5oYXNSZXNvdXJjZVByb3BlcnRpZXMoJ0FXUzo6U05TOjpUb3BpYycsIHtcbiAgICAgICAgVG9waWNOYW1lOiAnQnVkZ2V0QWxlcnRUb3BpYydcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9KTtcblxuICBkZXNjcmliZSgnRGF0YSBDbGVhbnVwJywgKCkgPT4ge1xuICAgIGl0KCdzaG91bGQgY3JlYXRlIGNsZWFudXAgTGFtYmRhIGZ1bmN0aW9uJywgKCkgPT4ge1xuICAgICAgdGVtcGxhdGUuaGFzUmVzb3VyY2VQcm9wZXJ0aWVzKCdBV1M6OkxhbWJkYTo6RnVuY3Rpb24nLCB7XG4gICAgICAgIEZ1bmN0aW9uTmFtZTogJ0RhdGFDbGVhbnVwRnVuY3Rpb24nLFxuICAgICAgICBSdW50aW1lOiAnbm9kZWpzMTgueCcsXG4gICAgICAgIEhhbmRsZXI6ICdpbmRleC5jbGVhbnVwSGFuZGxlcidcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgaXQoJ3Nob3VsZCBjcmVhdGUgc2NoZWR1bGVkIGNsZWFudXAgcnVsZScsICgpID0+IHtcbiAgICAgIHRlbXBsYXRlLmhhc1Jlc291cmNlUHJvcGVydGllcygnQVdTOjpFdmVudHM6OlJ1bGUnLCB7XG4gICAgICAgIFNjaGVkdWxlRXhwcmVzc2lvbjogJ2Nyb24oMCAyICogKiA/ICopJ1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH0pO1xuXG4gIGRlc2NyaWJlKCdDbG91ZFdhdGNoIEFsYXJtcycsICgpID0+IHtcbiAgICBpdCgnc2hvdWxkIGNyZWF0ZSBlcnJvciBhbGFybXMgZm9yIExhbWJkYSBmdW5jdGlvbnMnLCAoKSA9PiB7XG4gICAgICB0ZW1wbGF0ZS5oYXNSZXNvdXJjZVByb3BlcnRpZXMoJ0FXUzo6Q2xvdWRXYXRjaDo6QWxhcm0nLCB7XG4gICAgICAgIENvbXBhcmlzb25PcGVyYXRvcjogJ0dyZWF0ZXJUaGFuVGhyZXNob2xkJyxcbiAgICAgICAgVGhyZXNob2xkOiA1LFxuICAgICAgICBFdmFsdWF0aW9uUGVyaW9kczogMlxuICAgICAgfSk7XG4gICAgfSk7XG4gIH0pO1xufSk7Il19