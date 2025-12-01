"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HomeBusinessStack = void 0;
const aws_cdk_lib_1 = require("aws-cdk-lib");
const listings_table_1 = require("./listings-table");
const device_table_1 = require("./device-table");
const api_gateway_1 = require("./api-gateway");
const lambda_functions_1 = require("./lambda-functions");
const notifications_1 = require("./notifications");
const monitoring_1 = require("./monitoring");
const budget_1 = require("./budget");
const cleanup_lambda_1 = require("./cleanup-lambda");
class HomeBusinessStack extends aws_cdk_lib_1.Stack {
    constructor(scope, id, props) {
        super(scope, id, props);
        // DynamoDB Tables
        const listingsTable = new listings_table_1.ListingsTable(this, 'ListingsTable');
        const deviceTable = new device_table_1.DeviceTable(this, 'DeviceTable');
        // Lambda Functions
        const lambdaFunctions = new lambda_functions_1.LambdaFunctions(this, 'LambdaFunctions', {
            listingsTable: listingsTable.table,
            deviceTable: deviceTable.table
        });
        // Cleanup Lambda
        const cleanupLambda = new cleanup_lambda_1.CleanupLambdaConstruct(this, 'CleanupLambda', {
            listingsTable: listingsTable.table,
            deviceTable: deviceTable.table
        });
        // API Gateway
        new api_gateway_1.ApiGatewayConstruct(this, 'ApiGateway', {
            createListingFunction: lambdaFunctions.createListingFunction,
            getListingsFunction: lambdaFunctions.getListingsFunction,
            registerDeviceFunction: lambdaFunctions.registerDeviceFunction
        });
        // SNS Notifications
        new notifications_1.NotificationConstruct(this, 'Notifications', {
            notificationsFunction: lambdaFunctions.processNotificationsFunction
        });
        // Budget and Alerts
        const budget = new budget_1.BudgetConstruct(this, 'Budget', {
            monthlyBudgetLimit: props?.budgetLimit || 100,
            alertEmail: props?.alertEmail || 'admin@homebusiness.local'
        });
        // Monitoring Dashboard
        new monitoring_1.MonitoringConstruct(this, 'Monitoring', {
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
exports.HomeBusinessStack = HomeBusinessStack;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaG9tZS1idXNpbmVzcy1zdGFjay5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbImhvbWUtYnVzaW5lc3Mtc3RhY2sudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsNkNBQWdEO0FBRWhELHFEQUFpRDtBQUNqRCxpREFBNkM7QUFDN0MsK0NBQW9EO0FBQ3BELHlEQUFxRDtBQUNyRCxtREFBd0Q7QUFDeEQsNkNBQW1EO0FBQ25ELHFDQUEyQztBQUMzQyxxREFBMEQ7QUFPMUQsTUFBYSxpQkFBa0IsU0FBUSxtQkFBSztJQUMxQyxZQUFZLEtBQWdCLEVBQUUsRUFBVSxFQUFFLEtBQThCO1FBQ3RFLEtBQUssQ0FBQyxLQUFLLEVBQUUsRUFBRSxFQUFFLEtBQUssQ0FBQyxDQUFDO1FBRXhCLGtCQUFrQjtRQUNsQixNQUFNLGFBQWEsR0FBRyxJQUFJLDhCQUFhLENBQUMsSUFBSSxFQUFFLGVBQWUsQ0FBQyxDQUFDO1FBQy9ELE1BQU0sV0FBVyxHQUFHLElBQUksMEJBQVcsQ0FBQyxJQUFJLEVBQUUsYUFBYSxDQUFDLENBQUM7UUFFekQsbUJBQW1CO1FBQ25CLE1BQU0sZUFBZSxHQUFHLElBQUksa0NBQWUsQ0FBQyxJQUFJLEVBQUUsaUJBQWlCLEVBQUU7WUFDbkUsYUFBYSxFQUFFLGFBQWEsQ0FBQyxLQUFLO1lBQ2xDLFdBQVcsRUFBRSxXQUFXLENBQUMsS0FBSztTQUMvQixDQUFDLENBQUM7UUFFSCxpQkFBaUI7UUFDakIsTUFBTSxhQUFhLEdBQUcsSUFBSSx1Q0FBc0IsQ0FBQyxJQUFJLEVBQUUsZUFBZSxFQUFFO1lBQ3RFLGFBQWEsRUFBRSxhQUFhLENBQUMsS0FBSztZQUNsQyxXQUFXLEVBQUUsV0FBVyxDQUFDLEtBQUs7U0FDL0IsQ0FBQyxDQUFDO1FBRUgsY0FBYztRQUNkLElBQUksaUNBQW1CLENBQUMsSUFBSSxFQUFFLFlBQVksRUFBRTtZQUMxQyxxQkFBcUIsRUFBRSxlQUFlLENBQUMscUJBQXFCO1lBQzVELG1CQUFtQixFQUFFLGVBQWUsQ0FBQyxtQkFBbUI7WUFDeEQsc0JBQXNCLEVBQUUsZUFBZSxDQUFDLHNCQUFzQjtTQUMvRCxDQUFDLENBQUM7UUFFSCxvQkFBb0I7UUFDcEIsSUFBSSxxQ0FBcUIsQ0FBQyxJQUFJLEVBQUUsZUFBZSxFQUFFO1lBQy9DLHFCQUFxQixFQUFFLGVBQWUsQ0FBQyw0QkFBNEI7U0FDcEUsQ0FBQyxDQUFDO1FBRUgsb0JBQW9CO1FBQ3BCLE1BQU0sTUFBTSxHQUFHLElBQUksd0JBQWUsQ0FBQyxJQUFJLEVBQUUsUUFBUSxFQUFFO1lBQ2pELGtCQUFrQixFQUFFLEtBQUssRUFBRSxXQUFXLElBQUksR0FBRztZQUM3QyxVQUFVLEVBQUUsS0FBSyxFQUFFLFVBQVUsSUFBSSwwQkFBMEI7U0FDNUQsQ0FBQyxDQUFDO1FBRUgsdUJBQXVCO1FBQ3ZCLElBQUksZ0NBQW1CLENBQUMsSUFBSSxFQUFFLFlBQVksRUFBRTtZQUMxQyxlQUFlLEVBQUU7Z0JBQ2YsZUFBZSxDQUFDLHFCQUFxQjtnQkFDckMsZUFBZSxDQUFDLG1CQUFtQjtnQkFDbkMsZUFBZSxDQUFDLHNCQUFzQjtnQkFDdEMsZUFBZSxDQUFDLDRCQUE0QjtnQkFDNUMsYUFBYSxDQUFDLGVBQWU7YUFDOUI7WUFDRCxZQUFZLEVBQUUsQ0FBQyxhQUFhLENBQUMsS0FBSyxFQUFFLFdBQVcsQ0FBQyxLQUFLLENBQUM7WUFDdEQsVUFBVSxFQUFFLE1BQU0sQ0FBQyxVQUFVO1NBQzlCLENBQUMsQ0FBQztJQUNMLENBQUM7Q0FDRjtBQW5ERCw4Q0FtREMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBTdGFjaywgU3RhY2tQcm9wcyB9IGZyb20gJ2F3cy1jZGstbGliJztcbmltcG9ydCB7IENvbnN0cnVjdCB9IGZyb20gJ2NvbnN0cnVjdHMnO1xuaW1wb3J0IHsgTGlzdGluZ3NUYWJsZSB9IGZyb20gJy4vbGlzdGluZ3MtdGFibGUnO1xuaW1wb3J0IHsgRGV2aWNlVGFibGUgfSBmcm9tICcuL2RldmljZS10YWJsZSc7XG5pbXBvcnQgeyBBcGlHYXRld2F5Q29uc3RydWN0IH0gZnJvbSAnLi9hcGktZ2F0ZXdheSc7XG5pbXBvcnQgeyBMYW1iZGFGdW5jdGlvbnMgfSBmcm9tICcuL2xhbWJkYS1mdW5jdGlvbnMnO1xuaW1wb3J0IHsgTm90aWZpY2F0aW9uQ29uc3RydWN0IH0gZnJvbSAnLi9ub3RpZmljYXRpb25zJztcbmltcG9ydCB7IE1vbml0b3JpbmdDb25zdHJ1Y3QgfSBmcm9tICcuL21vbml0b3JpbmcnO1xuaW1wb3J0IHsgQnVkZ2V0Q29uc3RydWN0IH0gZnJvbSAnLi9idWRnZXQnO1xuaW1wb3J0IHsgQ2xlYW51cExhbWJkYUNvbnN0cnVjdCB9IGZyb20gJy4vY2xlYW51cC1sYW1iZGEnO1xuXG5pbnRlcmZhY2UgSG9tZUJ1c2luZXNzU3RhY2tQcm9wcyBleHRlbmRzIFN0YWNrUHJvcHMge1xuICBidWRnZXRMaW1pdD86IG51bWJlcjtcbiAgYWxlcnRFbWFpbD86IHN0cmluZztcbn1cblxuZXhwb3J0IGNsYXNzIEhvbWVCdXNpbmVzc1N0YWNrIGV4dGVuZHMgU3RhY2sge1xuICBjb25zdHJ1Y3RvcihzY29wZTogQ29uc3RydWN0LCBpZDogc3RyaW5nLCBwcm9wcz86IEhvbWVCdXNpbmVzc1N0YWNrUHJvcHMpIHtcbiAgICBzdXBlcihzY29wZSwgaWQsIHByb3BzKTtcblxuICAgIC8vIER5bmFtb0RCIFRhYmxlc1xuICAgIGNvbnN0IGxpc3RpbmdzVGFibGUgPSBuZXcgTGlzdGluZ3NUYWJsZSh0aGlzLCAnTGlzdGluZ3NUYWJsZScpO1xuICAgIGNvbnN0IGRldmljZVRhYmxlID0gbmV3IERldmljZVRhYmxlKHRoaXMsICdEZXZpY2VUYWJsZScpO1xuXG4gICAgLy8gTGFtYmRhIEZ1bmN0aW9uc1xuICAgIGNvbnN0IGxhbWJkYUZ1bmN0aW9ucyA9IG5ldyBMYW1iZGFGdW5jdGlvbnModGhpcywgJ0xhbWJkYUZ1bmN0aW9ucycsIHtcbiAgICAgIGxpc3RpbmdzVGFibGU6IGxpc3RpbmdzVGFibGUudGFibGUsXG4gICAgICBkZXZpY2VUYWJsZTogZGV2aWNlVGFibGUudGFibGVcbiAgICB9KTtcblxuICAgIC8vIENsZWFudXAgTGFtYmRhXG4gICAgY29uc3QgY2xlYW51cExhbWJkYSA9IG5ldyBDbGVhbnVwTGFtYmRhQ29uc3RydWN0KHRoaXMsICdDbGVhbnVwTGFtYmRhJywge1xuICAgICAgbGlzdGluZ3NUYWJsZTogbGlzdGluZ3NUYWJsZS50YWJsZSxcbiAgICAgIGRldmljZVRhYmxlOiBkZXZpY2VUYWJsZS50YWJsZVxuICAgIH0pO1xuXG4gICAgLy8gQVBJIEdhdGV3YXlcbiAgICBuZXcgQXBpR2F0ZXdheUNvbnN0cnVjdCh0aGlzLCAnQXBpR2F0ZXdheScsIHtcbiAgICAgIGNyZWF0ZUxpc3RpbmdGdW5jdGlvbjogbGFtYmRhRnVuY3Rpb25zLmNyZWF0ZUxpc3RpbmdGdW5jdGlvbixcbiAgICAgIGdldExpc3RpbmdzRnVuY3Rpb246IGxhbWJkYUZ1bmN0aW9ucy5nZXRMaXN0aW5nc0Z1bmN0aW9uLFxuICAgICAgcmVnaXN0ZXJEZXZpY2VGdW5jdGlvbjogbGFtYmRhRnVuY3Rpb25zLnJlZ2lzdGVyRGV2aWNlRnVuY3Rpb25cbiAgICB9KTtcblxuICAgIC8vIFNOUyBOb3RpZmljYXRpb25zXG4gICAgbmV3IE5vdGlmaWNhdGlvbkNvbnN0cnVjdCh0aGlzLCAnTm90aWZpY2F0aW9ucycsIHtcbiAgICAgIG5vdGlmaWNhdGlvbnNGdW5jdGlvbjogbGFtYmRhRnVuY3Rpb25zLnByb2Nlc3NOb3RpZmljYXRpb25zRnVuY3Rpb25cbiAgICB9KTtcblxuICAgIC8vIEJ1ZGdldCBhbmQgQWxlcnRzXG4gICAgY29uc3QgYnVkZ2V0ID0gbmV3IEJ1ZGdldENvbnN0cnVjdCh0aGlzLCAnQnVkZ2V0Jywge1xuICAgICAgbW9udGhseUJ1ZGdldExpbWl0OiBwcm9wcz8uYnVkZ2V0TGltaXQgfHwgMTAwLFxuICAgICAgYWxlcnRFbWFpbDogcHJvcHM/LmFsZXJ0RW1haWwgfHwgJ2FkbWluQGhvbWVidXNpbmVzcy5sb2NhbCdcbiAgICB9KTtcblxuICAgIC8vIE1vbml0b3JpbmcgRGFzaGJvYXJkXG4gICAgbmV3IE1vbml0b3JpbmdDb25zdHJ1Y3QodGhpcywgJ01vbml0b3JpbmcnLCB7XG4gICAgICBsYW1iZGFGdW5jdGlvbnM6IFtcbiAgICAgICAgbGFtYmRhRnVuY3Rpb25zLmNyZWF0ZUxpc3RpbmdGdW5jdGlvbixcbiAgICAgICAgbGFtYmRhRnVuY3Rpb25zLmdldExpc3RpbmdzRnVuY3Rpb24sXG4gICAgICAgIGxhbWJkYUZ1bmN0aW9ucy5yZWdpc3RlckRldmljZUZ1bmN0aW9uLFxuICAgICAgICBsYW1iZGFGdW5jdGlvbnMucHJvY2Vzc05vdGlmaWNhdGlvbnNGdW5jdGlvbixcbiAgICAgICAgY2xlYW51cExhbWJkYS5jbGVhbnVwRnVuY3Rpb25cbiAgICAgIF0sXG4gICAgICBkeW5hbW9UYWJsZXM6IFtsaXN0aW5nc1RhYmxlLnRhYmxlLCBkZXZpY2VUYWJsZS50YWJsZV0sXG4gICAgICBhbGVydFRvcGljOiBidWRnZXQuYWxlcnRUb3BpY1xuICAgIH0pO1xuICB9XG59Il19