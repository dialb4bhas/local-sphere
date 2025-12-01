"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MonitoringConstruct = void 0;
const constructs_1 = require("constructs");
const aws_cloudwatch_1 = require("aws-cdk-lib/aws-cloudwatch");
const aws_cloudwatch_2 = require("aws-cdk-lib/aws-cloudwatch");
const aws_cloudwatch_actions_1 = require("aws-cdk-lib/aws-cloudwatch-actions");
class MonitoringConstruct extends constructs_1.Construct {
    constructor(scope, id, props) {
        super(scope, id);
        this.dashboard = new aws_cloudwatch_1.Dashboard(this, 'HomeBusinessDashboard', {
            dashboardName: 'HomeBusinessMarketplace'
        });
        // Lambda metrics
        const lambdaWidgets = props.lambdaFunctions.map(fn => {
            // Invocation count
            const invocations = new aws_cloudwatch_1.GraphWidget({
                title: `${fn.functionName} - Invocations`,
                left: [fn.metricInvocations()],
                width: 12,
                height: 6
            });
            // Error rate
            const errors = new aws_cloudwatch_1.GraphWidget({
                title: `${fn.functionName} - Errors`,
                left: [fn.metricErrors()],
                width: 12,
                height: 6
            });
            // Duration
            const duration = new aws_cloudwatch_1.GraphWidget({
                title: `${fn.functionName} - Duration`,
                left: [fn.metricDuration()],
                width: 12,
                height: 6
            });
            // Create error alarm
            const errorAlarm = new aws_cloudwatch_2.Alarm(this, `${fn.functionName}ErrorAlarm`, {
                metric: fn.metricErrors(),
                threshold: 5,
                evaluationPeriods: 2,
                comparisonOperator: aws_cloudwatch_2.ComparisonOperator.GREATER_THAN_THRESHOLD,
                treatMissingData: aws_cloudwatch_2.TreatMissingData.NOT_BREACHING
            });
            errorAlarm.addAlarmAction(new aws_cloudwatch_actions_1.SnsAction(props.alertTopic));
            return [invocations, errors, duration];
        }).flat();
        // DynamoDB metrics
        const dynamoWidgets = props.dynamoTables.map(table => {
            const readCapacity = new aws_cloudwatch_1.GraphWidget({
                title: `${table.tableName} - Read Capacity`,
                left: [table.metricConsumedReadCapacityUnits()],
                width: 12,
                height: 6
            });
            const writeCapacity = new aws_cloudwatch_1.GraphWidget({
                title: `${table.tableName} - Write Capacity`,
                left: [table.metricConsumedWriteCapacityUnits()],
                width: 12,
                height: 6
            });
            return [readCapacity, writeCapacity];
        }).flat();
        // Cost estimation widget
        const costWidget = new aws_cloudwatch_1.SingleValueWidget({
            title: 'Estimated Monthly Cost',
            metrics: [
                new aws_cloudwatch_1.Metric({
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
exports.MonitoringConstruct = MonitoringConstruct;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibW9uaXRvcmluZy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIm1vbml0b3JpbmcudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsMkNBQXVDO0FBQ3ZDLCtEQUErRjtBQUcvRiwrREFBeUY7QUFDekYsK0VBQStEO0FBUy9ELE1BQWEsbUJBQW9CLFNBQVEsc0JBQVM7SUFHaEQsWUFBWSxLQUFnQixFQUFFLEVBQVUsRUFBRSxLQUFzQjtRQUM5RCxLQUFLLENBQUMsS0FBSyxFQUFFLEVBQUUsQ0FBQyxDQUFDO1FBRWpCLElBQUksQ0FBQyxTQUFTLEdBQUcsSUFBSSwwQkFBUyxDQUFDLElBQUksRUFBRSx1QkFBdUIsRUFBRTtZQUM1RCxhQUFhLEVBQUUseUJBQXlCO1NBQ3pDLENBQUMsQ0FBQztRQUVILGlCQUFpQjtRQUNqQixNQUFNLGFBQWEsR0FBRyxLQUFLLENBQUMsZUFBZSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsRUFBRTtZQUNuRCxtQkFBbUI7WUFDbkIsTUFBTSxXQUFXLEdBQUcsSUFBSSw0QkFBVyxDQUFDO2dCQUNsQyxLQUFLLEVBQUUsR0FBRyxFQUFFLENBQUMsWUFBWSxnQkFBZ0I7Z0JBQ3pDLElBQUksRUFBRSxDQUFDLEVBQUUsQ0FBQyxpQkFBaUIsRUFBRSxDQUFDO2dCQUM5QixLQUFLLEVBQUUsRUFBRTtnQkFDVCxNQUFNLEVBQUUsQ0FBQzthQUNWLENBQUMsQ0FBQztZQUVILGFBQWE7WUFDYixNQUFNLE1BQU0sR0FBRyxJQUFJLDRCQUFXLENBQUM7Z0JBQzdCLEtBQUssRUFBRSxHQUFHLEVBQUUsQ0FBQyxZQUFZLFdBQVc7Z0JBQ3BDLElBQUksRUFBRSxDQUFDLEVBQUUsQ0FBQyxZQUFZLEVBQUUsQ0FBQztnQkFDekIsS0FBSyxFQUFFLEVBQUU7Z0JBQ1QsTUFBTSxFQUFFLENBQUM7YUFDVixDQUFDLENBQUM7WUFFSCxXQUFXO1lBQ1gsTUFBTSxRQUFRLEdBQUcsSUFBSSw0QkFBVyxDQUFDO2dCQUMvQixLQUFLLEVBQUUsR0FBRyxFQUFFLENBQUMsWUFBWSxhQUFhO2dCQUN0QyxJQUFJLEVBQUUsQ0FBQyxFQUFFLENBQUMsY0FBYyxFQUFFLENBQUM7Z0JBQzNCLEtBQUssRUFBRSxFQUFFO2dCQUNULE1BQU0sRUFBRSxDQUFDO2FBQ1YsQ0FBQyxDQUFDO1lBRUgscUJBQXFCO1lBQ3JCLE1BQU0sVUFBVSxHQUFHLElBQUksc0JBQUssQ0FBQyxJQUFJLEVBQUUsR0FBRyxFQUFFLENBQUMsWUFBWSxZQUFZLEVBQUU7Z0JBQ2pFLE1BQU0sRUFBRSxFQUFFLENBQUMsWUFBWSxFQUFFO2dCQUN6QixTQUFTLEVBQUUsQ0FBQztnQkFDWixpQkFBaUIsRUFBRSxDQUFDO2dCQUNwQixrQkFBa0IsRUFBRSxtQ0FBa0IsQ0FBQyxzQkFBc0I7Z0JBQzdELGdCQUFnQixFQUFFLGlDQUFnQixDQUFDLGFBQWE7YUFDakQsQ0FBQyxDQUFDO1lBRUgsVUFBVSxDQUFDLGNBQWMsQ0FBQyxJQUFJLGtDQUFTLENBQUMsS0FBSyxDQUFDLFVBQVUsQ0FBQyxDQUFDLENBQUM7WUFFM0QsT0FBTyxDQUFDLFdBQVcsRUFBRSxNQUFNLEVBQUUsUUFBUSxDQUFDLENBQUM7UUFDekMsQ0FBQyxDQUFDLENBQUMsSUFBSSxFQUFFLENBQUM7UUFFVixtQkFBbUI7UUFDbkIsTUFBTSxhQUFhLEdBQUcsS0FBSyxDQUFDLFlBQVksQ0FBQyxHQUFHLENBQUMsS0FBSyxDQUFDLEVBQUU7WUFDbkQsTUFBTSxZQUFZLEdBQUcsSUFBSSw0QkFBVyxDQUFDO2dCQUNuQyxLQUFLLEVBQUUsR0FBRyxLQUFLLENBQUMsU0FBUyxrQkFBa0I7Z0JBQzNDLElBQUksRUFBRSxDQUFDLEtBQUssQ0FBQywrQkFBK0IsRUFBRSxDQUFDO2dCQUMvQyxLQUFLLEVBQUUsRUFBRTtnQkFDVCxNQUFNLEVBQUUsQ0FBQzthQUNWLENBQUMsQ0FBQztZQUVILE1BQU0sYUFBYSxHQUFHLElBQUksNEJBQVcsQ0FBQztnQkFDcEMsS0FBSyxFQUFFLEdBQUcsS0FBSyxDQUFDLFNBQVMsbUJBQW1CO2dCQUM1QyxJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsZ0NBQWdDLEVBQUUsQ0FBQztnQkFDaEQsS0FBSyxFQUFFLEVBQUU7Z0JBQ1QsTUFBTSxFQUFFLENBQUM7YUFDVixDQUFDLENBQUM7WUFFSCxPQUFPLENBQUMsWUFBWSxFQUFFLGFBQWEsQ0FBQyxDQUFDO1FBQ3ZDLENBQUMsQ0FBQyxDQUFDLElBQUksRUFBRSxDQUFDO1FBRVYseUJBQXlCO1FBQ3pCLE1BQU0sVUFBVSxHQUFHLElBQUksa0NBQWlCLENBQUM7WUFDdkMsS0FBSyxFQUFFLHdCQUF3QjtZQUMvQixPQUFPLEVBQUU7Z0JBQ1AsSUFBSSx1QkFBTSxDQUFDO29CQUNULFNBQVMsRUFBRSxhQUFhO29CQUN4QixVQUFVLEVBQUUsa0JBQWtCO29CQUM5QixhQUFhLEVBQUU7d0JBQ2IsUUFBUSxFQUFFLEtBQUs7cUJBQ2hCO2lCQUNGLENBQUM7YUFDSDtZQUNELEtBQUssRUFBRSxDQUFDO1lBQ1IsTUFBTSxFQUFFLENBQUM7U0FDVixDQUFDLENBQUM7UUFFSCwrQkFBK0I7UUFDL0IsSUFBSSxDQUFDLFNBQVMsQ0FBQyxVQUFVLENBQUMsR0FBRyxhQUFhLEVBQUUsR0FBRyxhQUFhLEVBQUUsVUFBVSxDQUFDLENBQUM7SUFDNUUsQ0FBQztDQUNGO0FBeEZELGtEQXdGQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IENvbnN0cnVjdCB9IGZyb20gJ2NvbnN0cnVjdHMnO1xuaW1wb3J0IHsgRGFzaGJvYXJkLCBNZXRyaWMsIEdyYXBoV2lkZ2V0LCBTaW5nbGVWYWx1ZVdpZGdldCB9IGZyb20gJ2F3cy1jZGstbGliL2F3cy1jbG91ZHdhdGNoJztcbmltcG9ydCB7IEZ1bmN0aW9uIH0gZnJvbSAnYXdzLWNkay1saWIvYXdzLWxhbWJkYSc7XG5pbXBvcnQgeyBUYWJsZSB9IGZyb20gJ2F3cy1jZGstbGliL2F3cy1keW5hbW9kYic7XG5pbXBvcnQgeyBBbGFybSwgQ29tcGFyaXNvbk9wZXJhdG9yLCBUcmVhdE1pc3NpbmdEYXRhIH0gZnJvbSAnYXdzLWNkay1saWIvYXdzLWNsb3Vkd2F0Y2gnO1xuaW1wb3J0IHsgU25zQWN0aW9uIH0gZnJvbSAnYXdzLWNkay1saWIvYXdzLWNsb3Vkd2F0Y2gtYWN0aW9ucyc7XG5pbXBvcnQgeyBUb3BpYyB9IGZyb20gJ2F3cy1jZGstbGliL2F3cy1zbnMnO1xuXG5pbnRlcmZhY2UgTW9uaXRvcmluZ1Byb3BzIHtcbiAgbGFtYmRhRnVuY3Rpb25zOiBGdW5jdGlvbltdO1xuICBkeW5hbW9UYWJsZXM6IFRhYmxlW107XG4gIGFsZXJ0VG9waWM6IFRvcGljO1xufVxuXG5leHBvcnQgY2xhc3MgTW9uaXRvcmluZ0NvbnN0cnVjdCBleHRlbmRzIENvbnN0cnVjdCB7XG4gIHB1YmxpYyByZWFkb25seSBkYXNoYm9hcmQ6IERhc2hib2FyZDtcblxuICBjb25zdHJ1Y3RvcihzY29wZTogQ29uc3RydWN0LCBpZDogc3RyaW5nLCBwcm9wczogTW9uaXRvcmluZ1Byb3BzKSB7XG4gICAgc3VwZXIoc2NvcGUsIGlkKTtcblxuICAgIHRoaXMuZGFzaGJvYXJkID0gbmV3IERhc2hib2FyZCh0aGlzLCAnSG9tZUJ1c2luZXNzRGFzaGJvYXJkJywge1xuICAgICAgZGFzaGJvYXJkTmFtZTogJ0hvbWVCdXNpbmVzc01hcmtldHBsYWNlJ1xuICAgIH0pO1xuXG4gICAgLy8gTGFtYmRhIG1ldHJpY3NcbiAgICBjb25zdCBsYW1iZGFXaWRnZXRzID0gcHJvcHMubGFtYmRhRnVuY3Rpb25zLm1hcChmbiA9PiB7XG4gICAgICAvLyBJbnZvY2F0aW9uIGNvdW50XG4gICAgICBjb25zdCBpbnZvY2F0aW9ucyA9IG5ldyBHcmFwaFdpZGdldCh7XG4gICAgICAgIHRpdGxlOiBgJHtmbi5mdW5jdGlvbk5hbWV9IC0gSW52b2NhdGlvbnNgLFxuICAgICAgICBsZWZ0OiBbZm4ubWV0cmljSW52b2NhdGlvbnMoKV0sXG4gICAgICAgIHdpZHRoOiAxMixcbiAgICAgICAgaGVpZ2h0OiA2XG4gICAgICB9KTtcblxuICAgICAgLy8gRXJyb3IgcmF0ZVxuICAgICAgY29uc3QgZXJyb3JzID0gbmV3IEdyYXBoV2lkZ2V0KHtcbiAgICAgICAgdGl0bGU6IGAke2ZuLmZ1bmN0aW9uTmFtZX0gLSBFcnJvcnNgLFxuICAgICAgICBsZWZ0OiBbZm4ubWV0cmljRXJyb3JzKCldLFxuICAgICAgICB3aWR0aDogMTIsXG4gICAgICAgIGhlaWdodDogNlxuICAgICAgfSk7XG5cbiAgICAgIC8vIER1cmF0aW9uXG4gICAgICBjb25zdCBkdXJhdGlvbiA9IG5ldyBHcmFwaFdpZGdldCh7XG4gICAgICAgIHRpdGxlOiBgJHtmbi5mdW5jdGlvbk5hbWV9IC0gRHVyYXRpb25gLFxuICAgICAgICBsZWZ0OiBbZm4ubWV0cmljRHVyYXRpb24oKV0sXG4gICAgICAgIHdpZHRoOiAxMixcbiAgICAgICAgaGVpZ2h0OiA2XG4gICAgICB9KTtcblxuICAgICAgLy8gQ3JlYXRlIGVycm9yIGFsYXJtXG4gICAgICBjb25zdCBlcnJvckFsYXJtID0gbmV3IEFsYXJtKHRoaXMsIGAke2ZuLmZ1bmN0aW9uTmFtZX1FcnJvckFsYXJtYCwge1xuICAgICAgICBtZXRyaWM6IGZuLm1ldHJpY0Vycm9ycygpLFxuICAgICAgICB0aHJlc2hvbGQ6IDUsXG4gICAgICAgIGV2YWx1YXRpb25QZXJpb2RzOiAyLFxuICAgICAgICBjb21wYXJpc29uT3BlcmF0b3I6IENvbXBhcmlzb25PcGVyYXRvci5HUkVBVEVSX1RIQU5fVEhSRVNIT0xELFxuICAgICAgICB0cmVhdE1pc3NpbmdEYXRhOiBUcmVhdE1pc3NpbmdEYXRhLk5PVF9CUkVBQ0hJTkdcbiAgICAgIH0pO1xuXG4gICAgICBlcnJvckFsYXJtLmFkZEFsYXJtQWN0aW9uKG5ldyBTbnNBY3Rpb24ocHJvcHMuYWxlcnRUb3BpYykpO1xuXG4gICAgICByZXR1cm4gW2ludm9jYXRpb25zLCBlcnJvcnMsIGR1cmF0aW9uXTtcbiAgICB9KS5mbGF0KCk7XG5cbiAgICAvLyBEeW5hbW9EQiBtZXRyaWNzXG4gICAgY29uc3QgZHluYW1vV2lkZ2V0cyA9IHByb3BzLmR5bmFtb1RhYmxlcy5tYXAodGFibGUgPT4ge1xuICAgICAgY29uc3QgcmVhZENhcGFjaXR5ID0gbmV3IEdyYXBoV2lkZ2V0KHtcbiAgICAgICAgdGl0bGU6IGAke3RhYmxlLnRhYmxlTmFtZX0gLSBSZWFkIENhcGFjaXR5YCxcbiAgICAgICAgbGVmdDogW3RhYmxlLm1ldHJpY0NvbnN1bWVkUmVhZENhcGFjaXR5VW5pdHMoKV0sXG4gICAgICAgIHdpZHRoOiAxMixcbiAgICAgICAgaGVpZ2h0OiA2XG4gICAgICB9KTtcblxuICAgICAgY29uc3Qgd3JpdGVDYXBhY2l0eSA9IG5ldyBHcmFwaFdpZGdldCh7XG4gICAgICAgIHRpdGxlOiBgJHt0YWJsZS50YWJsZU5hbWV9IC0gV3JpdGUgQ2FwYWNpdHlgLFxuICAgICAgICBsZWZ0OiBbdGFibGUubWV0cmljQ29uc3VtZWRXcml0ZUNhcGFjaXR5VW5pdHMoKV0sXG4gICAgICAgIHdpZHRoOiAxMixcbiAgICAgICAgaGVpZ2h0OiA2XG4gICAgICB9KTtcblxuICAgICAgcmV0dXJuIFtyZWFkQ2FwYWNpdHksIHdyaXRlQ2FwYWNpdHldO1xuICAgIH0pLmZsYXQoKTtcblxuICAgIC8vIENvc3QgZXN0aW1hdGlvbiB3aWRnZXRcbiAgICBjb25zdCBjb3N0V2lkZ2V0ID0gbmV3IFNpbmdsZVZhbHVlV2lkZ2V0KHtcbiAgICAgIHRpdGxlOiAnRXN0aW1hdGVkIE1vbnRobHkgQ29zdCcsXG4gICAgICBtZXRyaWNzOiBbXG4gICAgICAgIG5ldyBNZXRyaWMoe1xuICAgICAgICAgIG5hbWVzcGFjZTogJ0FXUy9CaWxsaW5nJyxcbiAgICAgICAgICBtZXRyaWNOYW1lOiAnRXN0aW1hdGVkQ2hhcmdlcycsXG4gICAgICAgICAgZGltZW5zaW9uc01hcDoge1xuICAgICAgICAgICAgQ3VycmVuY3k6ICdVU0QnXG4gICAgICAgICAgfVxuICAgICAgICB9KVxuICAgICAgXSxcbiAgICAgIHdpZHRoOiA2LFxuICAgICAgaGVpZ2h0OiA2XG4gICAgfSk7XG5cbiAgICAvLyBBZGQgYWxsIHdpZGdldHMgdG8gZGFzaGJvYXJkXG4gICAgdGhpcy5kYXNoYm9hcmQuYWRkV2lkZ2V0cyguLi5sYW1iZGFXaWRnZXRzLCAuLi5keW5hbW9XaWRnZXRzLCBjb3N0V2lkZ2V0KTtcbiAgfVxufSJdfQ==