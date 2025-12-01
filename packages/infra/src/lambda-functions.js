"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LambdaFunctions = void 0;
const constructs_1 = require("constructs");
const aws_lambda_1 = require("aws-cdk-lib/aws-lambda");
const aws_cdk_lib_1 = require("aws-cdk-lib");
class LambdaFunctions extends constructs_1.Construct {
    constructor(scope, id, props) {
        super(scope, id);
        const commonProps = {
            runtime: aws_lambda_1.Runtime.NODEJS_18_X,
            timeout: aws_cdk_lib_1.Duration.seconds(30),
            environment: {
                LISTINGS_TABLE_NAME: props.listingsTable.tableName,
                DEVICE_TABLE_NAME: props.deviceTable.tableName,
                PINPOINT_APP_ID: '${PINPOINT_APP_ID}' // Placeholder for environment variable
            }
        };
        // Listings Functions
        this.createListingFunction = new aws_lambda_1.Function(this, 'CreateListingFunction', {
            ...commonProps,
            functionName: 'CreateListingFunction',
            handler: 'index.createListing',
            code: aws_lambda_1.Code.fromAsset('../backend-listings/dist')
        });
        this.getListingsFunction = new aws_lambda_1.Function(this, 'GetListingsFunction', {
            ...commonProps,
            functionName: 'GetListingsFunction',
            handler: 'index.getListings',
            code: aws_lambda_1.Code.fromAsset('../backend-listings/dist')
        });
        // Device Function
        this.registerDeviceFunction = new aws_lambda_1.Function(this, 'RegisterDeviceFunction', {
            ...commonProps,
            functionName: 'RegisterDeviceFunction',
            handler: 'index.registerDevice',
            code: aws_lambda_1.Code.fromAsset('../backend-devices/dist')
        });
        // Notifications Function
        this.processNotificationsFunction = new aws_lambda_1.Function(this, 'ProcessNotificationsFunction', {
            ...commonProps,
            functionName: 'ProcessNotificationsFunction',
            handler: 'index.processNotifications',
            code: aws_lambda_1.Code.fromAsset('../backend-notifications/dist')
        });
        // Grant DynamoDB permissions
        props.listingsTable.grantReadWriteData(this.createListingFunction);
        props.listingsTable.grantReadData(this.getListingsFunction);
        props.deviceTable.grantReadWriteData(this.registerDeviceFunction);
        props.deviceTable.grantReadData(this.processNotificationsFunction);
    }
}
exports.LambdaFunctions = LambdaFunctions;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGFtYmRhLWZ1bmN0aW9ucy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbImxhbWJkYS1mdW5jdGlvbnMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsMkNBQXVDO0FBQ3ZDLHVEQUFpRTtBQUVqRSw2Q0FBdUM7QUFPdkMsTUFBYSxlQUFnQixTQUFRLHNCQUFTO0lBTTVDLFlBQVksS0FBZ0IsRUFBRSxFQUFVLEVBQUUsS0FBMkI7UUFDbkUsS0FBSyxDQUFDLEtBQUssRUFBRSxFQUFFLENBQUMsQ0FBQztRQUVqQixNQUFNLFdBQVcsR0FBRztZQUNsQixPQUFPLEVBQUUsb0JBQU8sQ0FBQyxXQUFXO1lBQzVCLE9BQU8sRUFBRSxzQkFBUSxDQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUM7WUFDN0IsV0FBVyxFQUFFO2dCQUNYLG1CQUFtQixFQUFFLEtBQUssQ0FBQyxhQUFhLENBQUMsU0FBUztnQkFDbEQsaUJBQWlCLEVBQUUsS0FBSyxDQUFDLFdBQVcsQ0FBQyxTQUFTO2dCQUM5QyxlQUFlLEVBQUUsb0JBQW9CLENBQUMsdUNBQXVDO2FBQzlFO1NBQ0YsQ0FBQztRQUVGLHFCQUFxQjtRQUNyQixJQUFJLENBQUMscUJBQXFCLEdBQUcsSUFBSSxxQkFBUSxDQUFDLElBQUksRUFBRSx1QkFBdUIsRUFBRTtZQUN2RSxHQUFHLFdBQVc7WUFDZCxZQUFZLEVBQUUsdUJBQXVCO1lBQ3JDLE9BQU8sRUFBRSxxQkFBcUI7WUFDOUIsSUFBSSxFQUFFLGlCQUFJLENBQUMsU0FBUyxDQUFDLDBCQUEwQixDQUFDO1NBQ2pELENBQUMsQ0FBQztRQUVILElBQUksQ0FBQyxtQkFBbUIsR0FBRyxJQUFJLHFCQUFRLENBQUMsSUFBSSxFQUFFLHFCQUFxQixFQUFFO1lBQ25FLEdBQUcsV0FBVztZQUNkLFlBQVksRUFBRSxxQkFBcUI7WUFDbkMsT0FBTyxFQUFFLG1CQUFtQjtZQUM1QixJQUFJLEVBQUUsaUJBQUksQ0FBQyxTQUFTLENBQUMsMEJBQTBCLENBQUM7U0FDakQsQ0FBQyxDQUFDO1FBRUgsa0JBQWtCO1FBQ2xCLElBQUksQ0FBQyxzQkFBc0IsR0FBRyxJQUFJLHFCQUFRLENBQUMsSUFBSSxFQUFFLHdCQUF3QixFQUFFO1lBQ3pFLEdBQUcsV0FBVztZQUNkLFlBQVksRUFBRSx3QkFBd0I7WUFDdEMsT0FBTyxFQUFFLHNCQUFzQjtZQUMvQixJQUFJLEVBQUUsaUJBQUksQ0FBQyxTQUFTLENBQUMseUJBQXlCLENBQUM7U0FDaEQsQ0FBQyxDQUFDO1FBRUgseUJBQXlCO1FBQ3pCLElBQUksQ0FBQyw0QkFBNEIsR0FBRyxJQUFJLHFCQUFRLENBQUMsSUFBSSxFQUFFLDhCQUE4QixFQUFFO1lBQ3JGLEdBQUcsV0FBVztZQUNkLFlBQVksRUFBRSw4QkFBOEI7WUFDNUMsT0FBTyxFQUFFLDRCQUE0QjtZQUNyQyxJQUFJLEVBQUUsaUJBQUksQ0FBQyxTQUFTLENBQUMsK0JBQStCLENBQUM7U0FDdEQsQ0FBQyxDQUFDO1FBRUgsNkJBQTZCO1FBQzdCLEtBQUssQ0FBQyxhQUFhLENBQUMsa0JBQWtCLENBQUMsSUFBSSxDQUFDLHFCQUFxQixDQUFDLENBQUM7UUFDbkUsS0FBSyxDQUFDLGFBQWEsQ0FBQyxhQUFhLENBQUMsSUFBSSxDQUFDLG1CQUFtQixDQUFDLENBQUM7UUFDNUQsS0FBSyxDQUFDLFdBQVcsQ0FBQyxrQkFBa0IsQ0FBQyxJQUFJLENBQUMsc0JBQXNCLENBQUMsQ0FBQztRQUNsRSxLQUFLLENBQUMsV0FBVyxDQUFDLGFBQWEsQ0FBQyxJQUFJLENBQUMsNEJBQTRCLENBQUMsQ0FBQztJQUNyRSxDQUFDO0NBQ0Y7QUF4REQsMENBd0RDIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQ29uc3RydWN0IH0gZnJvbSAnY29uc3RydWN0cyc7XG5pbXBvcnQgeyBGdW5jdGlvbiwgUnVudGltZSwgQ29kZSB9IGZyb20gJ2F3cy1jZGstbGliL2F3cy1sYW1iZGEnO1xuaW1wb3J0IHsgVGFibGUgfSBmcm9tICdhd3MtY2RrLWxpYi9hd3MtZHluYW1vZGInO1xuaW1wb3J0IHsgRHVyYXRpb24gfSBmcm9tICdhd3MtY2RrLWxpYic7XG5cbmludGVyZmFjZSBMYW1iZGFGdW5jdGlvbnNQcm9wcyB7XG4gIGxpc3RpbmdzVGFibGU6IFRhYmxlO1xuICBkZXZpY2VUYWJsZTogVGFibGU7XG59XG5cbmV4cG9ydCBjbGFzcyBMYW1iZGFGdW5jdGlvbnMgZXh0ZW5kcyBDb25zdHJ1Y3Qge1xuICBwdWJsaWMgcmVhZG9ubHkgY3JlYXRlTGlzdGluZ0Z1bmN0aW9uOiBGdW5jdGlvbjtcbiAgcHVibGljIHJlYWRvbmx5IGdldExpc3RpbmdzRnVuY3Rpb246IEZ1bmN0aW9uO1xuICBwdWJsaWMgcmVhZG9ubHkgcmVnaXN0ZXJEZXZpY2VGdW5jdGlvbjogRnVuY3Rpb247XG4gIHB1YmxpYyByZWFkb25seSBwcm9jZXNzTm90aWZpY2F0aW9uc0Z1bmN0aW9uOiBGdW5jdGlvbjtcblxuICBjb25zdHJ1Y3RvcihzY29wZTogQ29uc3RydWN0LCBpZDogc3RyaW5nLCBwcm9wczogTGFtYmRhRnVuY3Rpb25zUHJvcHMpIHtcbiAgICBzdXBlcihzY29wZSwgaWQpO1xuXG4gICAgY29uc3QgY29tbW9uUHJvcHMgPSB7XG4gICAgICBydW50aW1lOiBSdW50aW1lLk5PREVKU18xOF9YLFxuICAgICAgdGltZW91dDogRHVyYXRpb24uc2Vjb25kcygzMCksXG4gICAgICBlbnZpcm9ubWVudDoge1xuICAgICAgICBMSVNUSU5HU19UQUJMRV9OQU1FOiBwcm9wcy5saXN0aW5nc1RhYmxlLnRhYmxlTmFtZSxcbiAgICAgICAgREVWSUNFX1RBQkxFX05BTUU6IHByb3BzLmRldmljZVRhYmxlLnRhYmxlTmFtZSxcbiAgICAgICAgUElOUE9JTlRfQVBQX0lEOiAnJHtQSU5QT0lOVF9BUFBfSUR9JyAvLyBQbGFjZWhvbGRlciBmb3IgZW52aXJvbm1lbnQgdmFyaWFibGVcbiAgICAgIH1cbiAgICB9O1xuXG4gICAgLy8gTGlzdGluZ3MgRnVuY3Rpb25zXG4gICAgdGhpcy5jcmVhdGVMaXN0aW5nRnVuY3Rpb24gPSBuZXcgRnVuY3Rpb24odGhpcywgJ0NyZWF0ZUxpc3RpbmdGdW5jdGlvbicsIHtcbiAgICAgIC4uLmNvbW1vblByb3BzLFxuICAgICAgZnVuY3Rpb25OYW1lOiAnQ3JlYXRlTGlzdGluZ0Z1bmN0aW9uJyxcbiAgICAgIGhhbmRsZXI6ICdpbmRleC5jcmVhdGVMaXN0aW5nJyxcbiAgICAgIGNvZGU6IENvZGUuZnJvbUFzc2V0KCcuLi9iYWNrZW5kLWxpc3RpbmdzL2Rpc3QnKVxuICAgIH0pO1xuXG4gICAgdGhpcy5nZXRMaXN0aW5nc0Z1bmN0aW9uID0gbmV3IEZ1bmN0aW9uKHRoaXMsICdHZXRMaXN0aW5nc0Z1bmN0aW9uJywge1xuICAgICAgLi4uY29tbW9uUHJvcHMsXG4gICAgICBmdW5jdGlvbk5hbWU6ICdHZXRMaXN0aW5nc0Z1bmN0aW9uJyxcbiAgICAgIGhhbmRsZXI6ICdpbmRleC5nZXRMaXN0aW5ncycsXG4gICAgICBjb2RlOiBDb2RlLmZyb21Bc3NldCgnLi4vYmFja2VuZC1saXN0aW5ncy9kaXN0JylcbiAgICB9KTtcblxuICAgIC8vIERldmljZSBGdW5jdGlvblxuICAgIHRoaXMucmVnaXN0ZXJEZXZpY2VGdW5jdGlvbiA9IG5ldyBGdW5jdGlvbih0aGlzLCAnUmVnaXN0ZXJEZXZpY2VGdW5jdGlvbicsIHtcbiAgICAgIC4uLmNvbW1vblByb3BzLFxuICAgICAgZnVuY3Rpb25OYW1lOiAnUmVnaXN0ZXJEZXZpY2VGdW5jdGlvbicsXG4gICAgICBoYW5kbGVyOiAnaW5kZXgucmVnaXN0ZXJEZXZpY2UnLFxuICAgICAgY29kZTogQ29kZS5mcm9tQXNzZXQoJy4uL2JhY2tlbmQtZGV2aWNlcy9kaXN0JylcbiAgICB9KTtcblxuICAgIC8vIE5vdGlmaWNhdGlvbnMgRnVuY3Rpb25cbiAgICB0aGlzLnByb2Nlc3NOb3RpZmljYXRpb25zRnVuY3Rpb24gPSBuZXcgRnVuY3Rpb24odGhpcywgJ1Byb2Nlc3NOb3RpZmljYXRpb25zRnVuY3Rpb24nLCB7XG4gICAgICAuLi5jb21tb25Qcm9wcyxcbiAgICAgIGZ1bmN0aW9uTmFtZTogJ1Byb2Nlc3NOb3RpZmljYXRpb25zRnVuY3Rpb24nLFxuICAgICAgaGFuZGxlcjogJ2luZGV4LnByb2Nlc3NOb3RpZmljYXRpb25zJyxcbiAgICAgIGNvZGU6IENvZGUuZnJvbUFzc2V0KCcuLi9iYWNrZW5kLW5vdGlmaWNhdGlvbnMvZGlzdCcpXG4gICAgfSk7XG5cbiAgICAvLyBHcmFudCBEeW5hbW9EQiBwZXJtaXNzaW9uc1xuICAgIHByb3BzLmxpc3RpbmdzVGFibGUuZ3JhbnRSZWFkV3JpdGVEYXRhKHRoaXMuY3JlYXRlTGlzdGluZ0Z1bmN0aW9uKTtcbiAgICBwcm9wcy5saXN0aW5nc1RhYmxlLmdyYW50UmVhZERhdGEodGhpcy5nZXRMaXN0aW5nc0Z1bmN0aW9uKTtcbiAgICBwcm9wcy5kZXZpY2VUYWJsZS5ncmFudFJlYWRXcml0ZURhdGEodGhpcy5yZWdpc3RlckRldmljZUZ1bmN0aW9uKTtcbiAgICBwcm9wcy5kZXZpY2VUYWJsZS5ncmFudFJlYWREYXRhKHRoaXMucHJvY2Vzc05vdGlmaWNhdGlvbnNGdW5jdGlvbik7XG4gIH1cbn0iXX0=