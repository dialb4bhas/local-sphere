"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CleanupLambdaConstruct = void 0;
const constructs_1 = require("constructs");
const aws_lambda_1 = require("aws-cdk-lib/aws-lambda");
const aws_events_1 = require("aws-cdk-lib/aws-events");
const aws_events_targets_1 = require("aws-cdk-lib/aws-events-targets");
const aws_cdk_lib_1 = require("aws-cdk-lib");
class CleanupLambdaConstruct extends constructs_1.Construct {
    constructor(scope, id, props) {
        super(scope, id);
        this.cleanupFunction = new aws_lambda_1.Function(this, 'CleanupFunction', {
            functionName: 'DataCleanupFunction',
            runtime: aws_lambda_1.Runtime.NODEJS_18_X,
            handler: 'index.cleanupHandler',
            code: aws_lambda_1.Code.fromAsset('../backend-cleanup/dist'),
            timeout: aws_cdk_lib_1.Duration.minutes(15),
            environment: {
                DEVICE_RETENTION_DAYS: '90',
                LISTING_RETENTION_DAYS: '30'
            }
        });
        // Grant permissions to cleanup function
        props.listingsTable.grantReadWriteData(this.cleanupFunction);
        props.deviceTable.grantReadWriteData(this.cleanupFunction);
        // Schedule cleanup to run daily at 2 AM UTC
        const cleanupRule = new aws_events_1.Rule(this, 'CleanupSchedule', {
            schedule: aws_events_1.Schedule.cron({ minute: '0', hour: '2' })
        });
        cleanupRule.addTarget(new aws_events_targets_1.LambdaFunction(this.cleanupFunction));
    }
}
exports.CleanupLambdaConstruct = CleanupLambdaConstruct;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2xlYW51cC1sYW1iZGEuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJjbGVhbnVwLWxhbWJkYS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSwyQ0FBdUM7QUFDdkMsdURBQWlFO0FBQ2pFLHVEQUF3RDtBQUN4RCx1RUFBZ0U7QUFFaEUsNkNBQXVDO0FBT3ZDLE1BQWEsc0JBQXVCLFNBQVEsc0JBQVM7SUFHbkQsWUFBWSxLQUFnQixFQUFFLEVBQVUsRUFBRSxLQUF5QjtRQUNqRSxLQUFLLENBQUMsS0FBSyxFQUFFLEVBQUUsQ0FBQyxDQUFDO1FBRWpCLElBQUksQ0FBQyxlQUFlLEdBQUcsSUFBSSxxQkFBUSxDQUFDLElBQUksRUFBRSxpQkFBaUIsRUFBRTtZQUMzRCxZQUFZLEVBQUUscUJBQXFCO1lBQ25DLE9BQU8sRUFBRSxvQkFBTyxDQUFDLFdBQVc7WUFDNUIsT0FBTyxFQUFFLHNCQUFzQjtZQUMvQixJQUFJLEVBQUUsaUJBQUksQ0FBQyxTQUFTLENBQUMseUJBQXlCLENBQUM7WUFDL0MsT0FBTyxFQUFFLHNCQUFRLENBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQztZQUM3QixXQUFXLEVBQUU7Z0JBQ1gscUJBQXFCLEVBQUUsSUFBSTtnQkFDM0Isc0JBQXNCLEVBQUUsSUFBSTthQUM3QjtTQUNGLENBQUMsQ0FBQztRQUVILHdDQUF3QztRQUN4QyxLQUFLLENBQUMsYUFBYSxDQUFDLGtCQUFrQixDQUFDLElBQUksQ0FBQyxlQUFlLENBQUMsQ0FBQztRQUM3RCxLQUFLLENBQUMsV0FBVyxDQUFDLGtCQUFrQixDQUFDLElBQUksQ0FBQyxlQUFlLENBQUMsQ0FBQztRQUUzRCw0Q0FBNEM7UUFDNUMsTUFBTSxXQUFXLEdBQUcsSUFBSSxpQkFBSSxDQUFDLElBQUksRUFBRSxpQkFBaUIsRUFBRTtZQUNwRCxRQUFRLEVBQUUscUJBQVEsQ0FBQyxJQUFJLENBQUMsRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUUsQ0FBQztTQUNwRCxDQUFDLENBQUM7UUFFSCxXQUFXLENBQUMsU0FBUyxDQUFDLElBQUksbUNBQWMsQ0FBQyxJQUFJLENBQUMsZUFBZSxDQUFDLENBQUMsQ0FBQztJQUNsRSxDQUFDO0NBQ0Y7QUE3QkQsd0RBNkJDIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQ29uc3RydWN0IH0gZnJvbSAnY29uc3RydWN0cyc7XG5pbXBvcnQgeyBGdW5jdGlvbiwgUnVudGltZSwgQ29kZSB9IGZyb20gJ2F3cy1jZGstbGliL2F3cy1sYW1iZGEnO1xuaW1wb3J0IHsgUnVsZSwgU2NoZWR1bGUgfSBmcm9tICdhd3MtY2RrLWxpYi9hd3MtZXZlbnRzJztcbmltcG9ydCB7IExhbWJkYUZ1bmN0aW9uIH0gZnJvbSAnYXdzLWNkay1saWIvYXdzLWV2ZW50cy10YXJnZXRzJztcbmltcG9ydCB7IFRhYmxlIH0gZnJvbSAnYXdzLWNkay1saWIvYXdzLWR5bmFtb2RiJztcbmltcG9ydCB7IER1cmF0aW9uIH0gZnJvbSAnYXdzLWNkay1saWInO1xuXG5pbnRlcmZhY2UgQ2xlYW51cExhbWJkYVByb3BzIHtcbiAgbGlzdGluZ3NUYWJsZTogVGFibGU7XG4gIGRldmljZVRhYmxlOiBUYWJsZTtcbn1cblxuZXhwb3J0IGNsYXNzIENsZWFudXBMYW1iZGFDb25zdHJ1Y3QgZXh0ZW5kcyBDb25zdHJ1Y3Qge1xuICBwdWJsaWMgcmVhZG9ubHkgY2xlYW51cEZ1bmN0aW9uOiBGdW5jdGlvbjtcblxuICBjb25zdHJ1Y3RvcihzY29wZTogQ29uc3RydWN0LCBpZDogc3RyaW5nLCBwcm9wczogQ2xlYW51cExhbWJkYVByb3BzKSB7XG4gICAgc3VwZXIoc2NvcGUsIGlkKTtcblxuICAgIHRoaXMuY2xlYW51cEZ1bmN0aW9uID0gbmV3IEZ1bmN0aW9uKHRoaXMsICdDbGVhbnVwRnVuY3Rpb24nLCB7XG4gICAgICBmdW5jdGlvbk5hbWU6ICdEYXRhQ2xlYW51cEZ1bmN0aW9uJyxcbiAgICAgIHJ1bnRpbWU6IFJ1bnRpbWUuTk9ERUpTXzE4X1gsXG4gICAgICBoYW5kbGVyOiAnaW5kZXguY2xlYW51cEhhbmRsZXInLFxuICAgICAgY29kZTogQ29kZS5mcm9tQXNzZXQoJy4uL2JhY2tlbmQtY2xlYW51cC9kaXN0JyksXG4gICAgICB0aW1lb3V0OiBEdXJhdGlvbi5taW51dGVzKDE1KSxcbiAgICAgIGVudmlyb25tZW50OiB7XG4gICAgICAgIERFVklDRV9SRVRFTlRJT05fREFZUzogJzkwJyxcbiAgICAgICAgTElTVElOR19SRVRFTlRJT05fREFZUzogJzMwJ1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gR3JhbnQgcGVybWlzc2lvbnMgdG8gY2xlYW51cCBmdW5jdGlvblxuICAgIHByb3BzLmxpc3RpbmdzVGFibGUuZ3JhbnRSZWFkV3JpdGVEYXRhKHRoaXMuY2xlYW51cEZ1bmN0aW9uKTtcbiAgICBwcm9wcy5kZXZpY2VUYWJsZS5ncmFudFJlYWRXcml0ZURhdGEodGhpcy5jbGVhbnVwRnVuY3Rpb24pO1xuXG4gICAgLy8gU2NoZWR1bGUgY2xlYW51cCB0byBydW4gZGFpbHkgYXQgMiBBTSBVVENcbiAgICBjb25zdCBjbGVhbnVwUnVsZSA9IG5ldyBSdWxlKHRoaXMsICdDbGVhbnVwU2NoZWR1bGUnLCB7XG4gICAgICBzY2hlZHVsZTogU2NoZWR1bGUuY3Jvbih7IG1pbnV0ZTogJzAnLCBob3VyOiAnMicgfSlcbiAgICB9KTtcblxuICAgIGNsZWFudXBSdWxlLmFkZFRhcmdldChuZXcgTGFtYmRhRnVuY3Rpb24odGhpcy5jbGVhbnVwRnVuY3Rpb24pKTtcbiAgfVxufSJdfQ==