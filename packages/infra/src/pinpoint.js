"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PinpointConstruct = void 0;
const constructs_1 = require("constructs");
const aws_pinpoint_1 = require("aws-cdk-lib/aws-pinpoint");
const aws_iam_1 = require("aws-cdk-lib/aws-iam");
class PinpointConstruct extends constructs_1.Construct {
    constructor(scope, id, props) {
        super(scope, id);
        // Pinpoint Application
        this.app = new aws_pinpoint_1.CfnApp(this, 'PinpointApp', {
            name: 'HomeBusinessNotifications'
        });
        // Grant Pinpoint permissions to notifications function
        props.notificationsFunction.addToRolePolicy(new aws_iam_1.PolicyStatement({
            effect: aws_iam_1.Effect.ALLOW,
            actions: [
                'mobiletargeting:SendMessages',
                'mobiletargeting:GetApp',
                'mobiletargeting:GetApplicationSettings'
            ],
            resources: [this.app.attrArn]
        }));
        // Add Pinpoint app ID to function environment
        props.notificationsFunction.addEnvironment('PINPOINT_APP_ID', this.app.ref);
    }
}
exports.PinpointConstruct = PinpointConstruct;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGlucG9pbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJwaW5wb2ludC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSwyQ0FBdUM7QUFDdkMsMkRBQWtEO0FBRWxELGlEQUE4RDtBQU05RCxNQUFhLGlCQUFrQixTQUFRLHNCQUFTO0lBRzlDLFlBQVksS0FBZ0IsRUFBRSxFQUFVLEVBQUUsS0FBb0I7UUFDNUQsS0FBSyxDQUFDLEtBQUssRUFBRSxFQUFFLENBQUMsQ0FBQztRQUVqQix1QkFBdUI7UUFDdkIsSUFBSSxDQUFDLEdBQUcsR0FBRyxJQUFJLHFCQUFNLENBQUMsSUFBSSxFQUFFLGFBQWEsRUFBRTtZQUN6QyxJQUFJLEVBQUUsMkJBQTJCO1NBQ2xDLENBQUMsQ0FBQztRQUVILHVEQUF1RDtRQUN2RCxLQUFLLENBQUMscUJBQXFCLENBQUMsZUFBZSxDQUFDLElBQUkseUJBQWUsQ0FBQztZQUM5RCxNQUFNLEVBQUUsZ0JBQU0sQ0FBQyxLQUFLO1lBQ3BCLE9BQU8sRUFBRTtnQkFDUCw4QkFBOEI7Z0JBQzlCLHdCQUF3QjtnQkFDeEIsd0NBQXdDO2FBQ3pDO1lBQ0QsU0FBUyxFQUFFLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxPQUFPLENBQUM7U0FDOUIsQ0FBQyxDQUFDLENBQUM7UUFFSiw4Q0FBOEM7UUFDOUMsS0FBSyxDQUFDLHFCQUFxQixDQUFDLGNBQWMsQ0FBQyxpQkFBaUIsRUFBRSxJQUFJLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDO0lBQzlFLENBQUM7Q0FDRjtBQXpCRCw4Q0F5QkMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDb25zdHJ1Y3QgfSBmcm9tICdjb25zdHJ1Y3RzJztcbmltcG9ydCB7IENmbkFwcCB9IGZyb20gJ2F3cy1jZGstbGliL2F3cy1waW5wb2ludCc7XG5pbXBvcnQgeyBGdW5jdGlvbiB9IGZyb20gJ2F3cy1jZGstbGliL2F3cy1sYW1iZGEnO1xuaW1wb3J0IHsgUG9saWN5U3RhdGVtZW50LCBFZmZlY3QgfSBmcm9tICdhd3MtY2RrLWxpYi9hd3MtaWFtJztcblxuaW50ZXJmYWNlIFBpbnBvaW50UHJvcHMge1xuICBub3RpZmljYXRpb25zRnVuY3Rpb246IEZ1bmN0aW9uO1xufVxuXG5leHBvcnQgY2xhc3MgUGlucG9pbnRDb25zdHJ1Y3QgZXh0ZW5kcyBDb25zdHJ1Y3Qge1xuICBwdWJsaWMgcmVhZG9ubHkgYXBwOiBDZm5BcHA7XG5cbiAgY29uc3RydWN0b3Ioc2NvcGU6IENvbnN0cnVjdCwgaWQ6IHN0cmluZywgcHJvcHM6IFBpbnBvaW50UHJvcHMpIHtcbiAgICBzdXBlcihzY29wZSwgaWQpO1xuXG4gICAgLy8gUGlucG9pbnQgQXBwbGljYXRpb25cbiAgICB0aGlzLmFwcCA9IG5ldyBDZm5BcHAodGhpcywgJ1BpbnBvaW50QXBwJywge1xuICAgICAgbmFtZTogJ0hvbWVCdXNpbmVzc05vdGlmaWNhdGlvbnMnXG4gICAgfSk7XG5cbiAgICAvLyBHcmFudCBQaW5wb2ludCBwZXJtaXNzaW9ucyB0byBub3RpZmljYXRpb25zIGZ1bmN0aW9uXG4gICAgcHJvcHMubm90aWZpY2F0aW9uc0Z1bmN0aW9uLmFkZFRvUm9sZVBvbGljeShuZXcgUG9saWN5U3RhdGVtZW50KHtcbiAgICAgIGVmZmVjdDogRWZmZWN0LkFMTE9XLFxuICAgICAgYWN0aW9uczogW1xuICAgICAgICAnbW9iaWxldGFyZ2V0aW5nOlNlbmRNZXNzYWdlcycsXG4gICAgICAgICdtb2JpbGV0YXJnZXRpbmc6R2V0QXBwJyxcbiAgICAgICAgJ21vYmlsZXRhcmdldGluZzpHZXRBcHBsaWNhdGlvblNldHRpbmdzJ1xuICAgICAgXSxcbiAgICAgIHJlc291cmNlczogW3RoaXMuYXBwLmF0dHJBcm5dXG4gICAgfSkpO1xuXG4gICAgLy8gQWRkIFBpbnBvaW50IGFwcCBJRCB0byBmdW5jdGlvbiBlbnZpcm9ubWVudFxuICAgIHByb3BzLm5vdGlmaWNhdGlvbnNGdW5jdGlvbi5hZGRFbnZpcm9ubWVudCgnUElOUE9JTlRfQVBQX0lEJywgdGhpcy5hcHAucmVmKTtcbiAgfVxufSJdfQ==