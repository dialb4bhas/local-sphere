"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BudgetConstruct = void 0;
const constructs_1 = require("constructs");
const aws_budgets_1 = require("aws-cdk-lib/aws-budgets");
const aws_sns_1 = require("aws-cdk-lib/aws-sns");
const aws_sns_subscriptions_1 = require("aws-cdk-lib/aws-sns-subscriptions");
class BudgetConstruct extends constructs_1.Construct {
    constructor(scope, id, props) {
        super(scope, id);
        // SNS topic for budget alerts
        this.alertTopic = new aws_sns_1.Topic(this, 'BudgetAlertTopic', {
            topicName: 'HomeBusinessBudgetAlerts'
        });
        this.alertTopic.addSubscription(new aws_sns_subscriptions_1.EmailSubscription(props.alertEmail));
        // Budget configuration
        this.budget = new aws_budgets_1.CfnBudget(this, 'MonthlyBudget', {
            budget: {
                budgetName: 'HomeBusinessMarketplaceBudget',
                budgetLimit: {
                    amount: props.monthlyBudgetLimit,
                    unit: 'USD'
                },
                timeUnit: 'MONTHLY',
                budgetType: 'COST',
                costFilters: {
                    Service: [
                        'Amazon DynamoDB',
                        'AWS Lambda',
                        'Amazon API Gateway',
                        'Amazon Pinpoint',
                        'Amazon CloudWatch'
                    ]
                }
            },
            notificationsWithSubscribers: [
                {
                    notification: {
                        notificationType: 'ACTUAL',
                        comparisonOperator: 'GREATER_THAN',
                        threshold: 80,
                        thresholdType: 'PERCENTAGE'
                    },
                    subscribers: [
                        {
                            subscriptionType: 'SNS',
                            address: this.alertTopic.topicArn
                        }
                    ]
                },
                {
                    notification: {
                        notificationType: 'FORECASTED',
                        comparisonOperator: 'GREATER_THAN',
                        threshold: 100,
                        thresholdType: 'PERCENTAGE'
                    },
                    subscribers: [
                        {
                            subscriptionType: 'SNS',
                            address: this.alertTopic.topicArn
                        }
                    ]
                }
            ]
        });
    }
}
exports.BudgetConstruct = BudgetConstruct;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYnVkZ2V0LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiYnVkZ2V0LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUFBLDJDQUF1QztBQUN2Qyx5REFBb0Q7QUFDcEQsaURBQTRDO0FBQzVDLDZFQUFzRTtBQU90RSxNQUFhLGVBQWdCLFNBQVEsc0JBQVM7SUFJNUMsWUFBWSxLQUFnQixFQUFFLEVBQVUsRUFBRSxLQUFrQjtRQUMxRCxLQUFLLENBQUMsS0FBSyxFQUFFLEVBQUUsQ0FBQyxDQUFDO1FBRWpCLDhCQUE4QjtRQUM5QixJQUFJLENBQUMsVUFBVSxHQUFHLElBQUksZUFBSyxDQUFDLElBQUksRUFBRSxrQkFBa0IsRUFBRTtZQUNwRCxTQUFTLEVBQUUsMEJBQTBCO1NBQ3RDLENBQUMsQ0FBQztRQUVILElBQUksQ0FBQyxVQUFVLENBQUMsZUFBZSxDQUFDLElBQUkseUNBQWlCLENBQUMsS0FBSyxDQUFDLFVBQVUsQ0FBQyxDQUFDLENBQUM7UUFFekUsdUJBQXVCO1FBQ3ZCLElBQUksQ0FBQyxNQUFNLEdBQUcsSUFBSSx1QkFBUyxDQUFDLElBQUksRUFBRSxlQUFlLEVBQUU7WUFDakQsTUFBTSxFQUFFO2dCQUNOLFVBQVUsRUFBRSwrQkFBK0I7Z0JBQzNDLFdBQVcsRUFBRTtvQkFDWCxNQUFNLEVBQUUsS0FBSyxDQUFDLGtCQUFrQjtvQkFDaEMsSUFBSSxFQUFFLEtBQUs7aUJBQ1o7Z0JBQ0QsUUFBUSxFQUFFLFNBQVM7Z0JBQ25CLFVBQVUsRUFBRSxNQUFNO2dCQUNsQixXQUFXLEVBQUU7b0JBQ1gsT0FBTyxFQUFFO3dCQUNQLGlCQUFpQjt3QkFDakIsWUFBWTt3QkFDWixvQkFBb0I7d0JBQ3BCLGlCQUFpQjt3QkFDakIsbUJBQW1CO3FCQUNwQjtpQkFDRjthQUNGO1lBQ0QsNEJBQTRCLEVBQUU7Z0JBQzVCO29CQUNFLFlBQVksRUFBRTt3QkFDWixnQkFBZ0IsRUFBRSxRQUFRO3dCQUMxQixrQkFBa0IsRUFBRSxjQUFjO3dCQUNsQyxTQUFTLEVBQUUsRUFBRTt3QkFDYixhQUFhLEVBQUUsWUFBWTtxQkFDNUI7b0JBQ0QsV0FBVyxFQUFFO3dCQUNYOzRCQUNFLGdCQUFnQixFQUFFLEtBQUs7NEJBQ3ZCLE9BQU8sRUFBRSxJQUFJLENBQUMsVUFBVSxDQUFDLFFBQVE7eUJBQ2xDO3FCQUNGO2lCQUNGO2dCQUNEO29CQUNFLFlBQVksRUFBRTt3QkFDWixnQkFBZ0IsRUFBRSxZQUFZO3dCQUM5QixrQkFBa0IsRUFBRSxjQUFjO3dCQUNsQyxTQUFTLEVBQUUsR0FBRzt3QkFDZCxhQUFhLEVBQUUsWUFBWTtxQkFDNUI7b0JBQ0QsV0FBVyxFQUFFO3dCQUNYOzRCQUNFLGdCQUFnQixFQUFFLEtBQUs7NEJBQ3ZCLE9BQU8sRUFBRSxJQUFJLENBQUMsVUFBVSxDQUFDLFFBQVE7eUJBQ2xDO3FCQUNGO2lCQUNGO2FBQ0Y7U0FDRixDQUFDLENBQUM7SUFDTCxDQUFDO0NBQ0Y7QUFsRUQsMENBa0VDIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQ29uc3RydWN0IH0gZnJvbSAnY29uc3RydWN0cyc7XG5pbXBvcnQgeyBDZm5CdWRnZXQgfSBmcm9tICdhd3MtY2RrLWxpYi9hd3MtYnVkZ2V0cyc7XG5pbXBvcnQgeyBUb3BpYyB9IGZyb20gJ2F3cy1jZGstbGliL2F3cy1zbnMnO1xuaW1wb3J0IHsgRW1haWxTdWJzY3JpcHRpb24gfSBmcm9tICdhd3MtY2RrLWxpYi9hd3Mtc25zLXN1YnNjcmlwdGlvbnMnO1xuXG5pbnRlcmZhY2UgQnVkZ2V0UHJvcHMge1xuICBtb250aGx5QnVkZ2V0TGltaXQ6IG51bWJlcjtcbiAgYWxlcnRFbWFpbDogc3RyaW5nO1xufVxuXG5leHBvcnQgY2xhc3MgQnVkZ2V0Q29uc3RydWN0IGV4dGVuZHMgQ29uc3RydWN0IHtcbiAgcHVibGljIHJlYWRvbmx5IGJ1ZGdldDogQ2ZuQnVkZ2V0O1xuICBwdWJsaWMgcmVhZG9ubHkgYWxlcnRUb3BpYzogVG9waWM7XG5cbiAgY29uc3RydWN0b3Ioc2NvcGU6IENvbnN0cnVjdCwgaWQ6IHN0cmluZywgcHJvcHM6IEJ1ZGdldFByb3BzKSB7XG4gICAgc3VwZXIoc2NvcGUsIGlkKTtcblxuICAgIC8vIFNOUyB0b3BpYyBmb3IgYnVkZ2V0IGFsZXJ0c1xuICAgIHRoaXMuYWxlcnRUb3BpYyA9IG5ldyBUb3BpYyh0aGlzLCAnQnVkZ2V0QWxlcnRUb3BpYycsIHtcbiAgICAgIHRvcGljTmFtZTogJ0hvbWVCdXNpbmVzc0J1ZGdldEFsZXJ0cydcbiAgICB9KTtcblxuICAgIHRoaXMuYWxlcnRUb3BpYy5hZGRTdWJzY3JpcHRpb24obmV3IEVtYWlsU3Vic2NyaXB0aW9uKHByb3BzLmFsZXJ0RW1haWwpKTtcblxuICAgIC8vIEJ1ZGdldCBjb25maWd1cmF0aW9uXG4gICAgdGhpcy5idWRnZXQgPSBuZXcgQ2ZuQnVkZ2V0KHRoaXMsICdNb250aGx5QnVkZ2V0Jywge1xuICAgICAgYnVkZ2V0OiB7XG4gICAgICAgIGJ1ZGdldE5hbWU6ICdIb21lQnVzaW5lc3NNYXJrZXRwbGFjZUJ1ZGdldCcsXG4gICAgICAgIGJ1ZGdldExpbWl0OiB7XG4gICAgICAgICAgYW1vdW50OiBwcm9wcy5tb250aGx5QnVkZ2V0TGltaXQsXG4gICAgICAgICAgdW5pdDogJ1VTRCdcbiAgICAgICAgfSxcbiAgICAgICAgdGltZVVuaXQ6ICdNT05USExZJyxcbiAgICAgICAgYnVkZ2V0VHlwZTogJ0NPU1QnLFxuICAgICAgICBjb3N0RmlsdGVyczoge1xuICAgICAgICAgIFNlcnZpY2U6IFtcbiAgICAgICAgICAgICdBbWF6b24gRHluYW1vREInLFxuICAgICAgICAgICAgJ0FXUyBMYW1iZGEnLFxuICAgICAgICAgICAgJ0FtYXpvbiBBUEkgR2F0ZXdheScsXG4gICAgICAgICAgICAnQW1hem9uIFBpbnBvaW50JyxcbiAgICAgICAgICAgICdBbWF6b24gQ2xvdWRXYXRjaCdcbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBub3RpZmljYXRpb25zV2l0aFN1YnNjcmliZXJzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBub3RpZmljYXRpb246IHtcbiAgICAgICAgICAgIG5vdGlmaWNhdGlvblR5cGU6ICdBQ1RVQUwnLFxuICAgICAgICAgICAgY29tcGFyaXNvbk9wZXJhdG9yOiAnR1JFQVRFUl9USEFOJyxcbiAgICAgICAgICAgIHRocmVzaG9sZDogODAsXG4gICAgICAgICAgICB0aHJlc2hvbGRUeXBlOiAnUEVSQ0VOVEFHRSdcbiAgICAgICAgICB9LFxuICAgICAgICAgIHN1YnNjcmliZXJzOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIHN1YnNjcmlwdGlvblR5cGU6ICdTTlMnLFxuICAgICAgICAgICAgICBhZGRyZXNzOiB0aGlzLmFsZXJ0VG9waWMudG9waWNBcm5cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBub3RpZmljYXRpb246IHtcbiAgICAgICAgICAgIG5vdGlmaWNhdGlvblR5cGU6ICdGT1JFQ0FTVEVEJyxcbiAgICAgICAgICAgIGNvbXBhcmlzb25PcGVyYXRvcjogJ0dSRUFURVJfVEhBTicsXG4gICAgICAgICAgICB0aHJlc2hvbGQ6IDEwMCxcbiAgICAgICAgICAgIHRocmVzaG9sZFR5cGU6ICdQRVJDRU5UQUdFJ1xuICAgICAgICAgIH0sXG4gICAgICAgICAgc3Vic2NyaWJlcnM6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgc3Vic2NyaXB0aW9uVHlwZTogJ1NOUycsXG4gICAgICAgICAgICAgIGFkZHJlc3M6IHRoaXMuYWxlcnRUb3BpYy50b3BpY0FyblxuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfVxuICAgICAgXVxuICAgIH0pO1xuICB9XG59Il19