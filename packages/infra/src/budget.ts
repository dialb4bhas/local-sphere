import { Construct } from 'constructs';
import { CfnBudget } from 'aws-cdk-lib/aws-budgets';
import { Topic } from 'aws-cdk-lib/aws-sns';
import { EmailSubscription } from 'aws-cdk-lib/aws-sns-subscriptions';

interface BudgetProps {
  monthlyBudgetLimit: number;
  alertEmail: string;
}

export class BudgetConstruct extends Construct {
  public readonly budget: CfnBudget;
  public readonly alertTopic: Topic;

  constructor(scope: Construct, id: string, props: BudgetProps) {
    super(scope, id);

    // SNS topic for budget alerts
    this.alertTopic = new Topic(this, 'BudgetAlertTopic', {
      topicName: 'HomeBusinessBudgetAlerts'
    });

    this.alertTopic.addSubscription(new EmailSubscription(props.alertEmail));

    // Budget configuration
    this.budget = new CfnBudget(this, 'MonthlyBudget', {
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