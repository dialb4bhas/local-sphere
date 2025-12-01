import { Construct } from 'constructs';
import { Dashboard, Metric, GraphWidget, SingleValueWidget } from 'aws-cdk-lib/aws-cloudwatch';
import { Function } from 'aws-cdk-lib/aws-lambda';
import { Table } from 'aws-cdk-lib/aws-dynamodb';
import { Alarm, ComparisonOperator, TreatMissingData } from 'aws-cdk-lib/aws-cloudwatch';
import { SnsAction } from 'aws-cdk-lib/aws-cloudwatch-actions';
import { Topic } from 'aws-cdk-lib/aws-sns';

interface MonitoringProps {
  lambdaFunctions: Function[];
  dynamoTables: Table[];
  alertTopic: Topic;
}

export class MonitoringConstruct extends Construct {
  public readonly dashboard: Dashboard;

  constructor(scope: Construct, id: string, props: MonitoringProps) {
    super(scope, id);

    this.dashboard = new Dashboard(this, 'HomeBusinessDashboard', {
      dashboardName: 'HomeBusinessMarketplace'
    });

    // Lambda metrics
    const lambdaWidgets = props.lambdaFunctions.map(fn => {
      // Invocation count
      const invocations = new GraphWidget({
        title: `${fn.functionName} - Invocations`,
        left: [fn.metricInvocations()],
        width: 12,
        height: 6
      });

      // Error rate
      const errors = new GraphWidget({
        title: `${fn.functionName} - Errors`,
        left: [fn.metricErrors()],
        width: 12,
        height: 6
      });

      // Duration
      const duration = new GraphWidget({
        title: `${fn.functionName} - Duration`,
        left: [fn.metricDuration()],
        width: 12,
        height: 6
      });

      // Create error alarm
      const errorAlarm = new Alarm(this, `${fn.functionName}ErrorAlarm`, {
        metric: fn.metricErrors(),
        threshold: 5,
        evaluationPeriods: 2,
        comparisonOperator: ComparisonOperator.GREATER_THAN_THRESHOLD,
        treatMissingData: TreatMissingData.NOT_BREACHING
      });

      errorAlarm.addAlarmAction(new SnsAction(props.alertTopic));

      return [invocations, errors, duration];
    }).flat();

    // DynamoDB metrics
    const dynamoWidgets = props.dynamoTables.map(table => {
      const readCapacity = new GraphWidget({
        title: `${table.tableName} - Read Capacity`,
        left: [table.metricConsumedReadCapacityUnits()],
        width: 12,
        height: 6
      });

      const writeCapacity = new GraphWidget({
        title: `${table.tableName} - Write Capacity`,
        left: [table.metricConsumedWriteCapacityUnits()],
        width: 12,
        height: 6
      });

      return [readCapacity, writeCapacity];
    }).flat();

    // Cost estimation widget
    const costWidget = new SingleValueWidget({
      title: 'Estimated Monthly Cost',
      metrics: [
        new Metric({
          namespace: 'AWS/Billing',
          metricName: 'EstimatedCharges',
          dimensionsMap: {
            Currency: 'USD'
          }
        })
      ],
      width: 6,
      height: 6
    });

    // Add all widgets to dashboard
    this.dashboard.addWidgets(...lambdaWidgets, ...dynamoWidgets, costWidget);
  }
}