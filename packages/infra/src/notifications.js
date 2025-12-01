"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationConstruct = void 0;
const constructs_1 = require("constructs");
const aws_sns_1 = require("aws-cdk-lib/aws-sns");
const aws_iam_1 = require("aws-cdk-lib/aws-iam");
class NotificationConstruct extends constructs_1.Construct {
    constructor(scope, id, props) {
        super(scope, id);
        // SNS Topic for push notifications
        this.topic = new aws_sns_1.Topic(this, 'NotificationTopic', {
            displayName: 'HomeBusinessNotifications',
            topicName: 'home-business-notifications'
        });
        // Grant SNS permissions to notifications function
        props.notificationsFunction.addToRolePolicy(new aws_iam_1.PolicyStatement({
            effect: aws_iam_1.Effect.ALLOW,
            actions: [
                'sns:Publish',
                'sns:CreatePlatformApplication',
                'sns:CreatePlatformEndpoint',
                'sns:DeleteEndpoint',
                'sns:GetEndpointAttributes',
                'sns:SetEndpointAttributes'
            ],
            resources: ['*'] // SNS mobile push requires wildcard for platform applications
        }));
        // Add SNS topic ARN to function environment
        props.notificationsFunction.addEnvironment('SNS_TOPIC_ARN', this.topic.topicArn);
    }
}
exports.NotificationConstruct = NotificationConstruct;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibm90aWZpY2F0aW9ucy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIm5vdGlmaWNhdGlvbnMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsMkNBQXVDO0FBQ3ZDLGlEQUE0QztBQUU1QyxpREFBOEQ7QUFNOUQsTUFBYSxxQkFBc0IsU0FBUSxzQkFBUztJQUdsRCxZQUFZLEtBQWdCLEVBQUUsRUFBVSxFQUFFLEtBQXdCO1FBQ2hFLEtBQUssQ0FBQyxLQUFLLEVBQUUsRUFBRSxDQUFDLENBQUM7UUFFakIsbUNBQW1DO1FBQ25DLElBQUksQ0FBQyxLQUFLLEdBQUcsSUFBSSxlQUFLLENBQUMsSUFBSSxFQUFFLG1CQUFtQixFQUFFO1lBQ2hELFdBQVcsRUFBRSwyQkFBMkI7WUFDeEMsU0FBUyxFQUFFLDZCQUE2QjtTQUN6QyxDQUFDLENBQUM7UUFFSCxrREFBa0Q7UUFDbEQsS0FBSyxDQUFDLHFCQUFxQixDQUFDLGVBQWUsQ0FBQyxJQUFJLHlCQUFlLENBQUM7WUFDOUQsTUFBTSxFQUFFLGdCQUFNLENBQUMsS0FBSztZQUNwQixPQUFPLEVBQUU7Z0JBQ1AsYUFBYTtnQkFDYiwrQkFBK0I7Z0JBQy9CLDRCQUE0QjtnQkFDNUIsb0JBQW9CO2dCQUNwQiwyQkFBMkI7Z0JBQzNCLDJCQUEyQjthQUM1QjtZQUNELFNBQVMsRUFBRSxDQUFDLEdBQUcsQ0FBQyxDQUFDLDhEQUE4RDtTQUNoRixDQUFDLENBQUMsQ0FBQztRQUVKLDRDQUE0QztRQUM1QyxLQUFLLENBQUMscUJBQXFCLENBQUMsY0FBYyxDQUFDLGVBQWUsRUFBRSxJQUFJLENBQUMsS0FBSyxDQUFDLFFBQVEsQ0FBQyxDQUFDO0lBQ25GLENBQUM7Q0FDRjtBQTdCRCxzREE2QkMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDb25zdHJ1Y3QgfSBmcm9tICdjb25zdHJ1Y3RzJztcbmltcG9ydCB7IFRvcGljIH0gZnJvbSAnYXdzLWNkay1saWIvYXdzLXNucyc7XG5pbXBvcnQgeyBGdW5jdGlvbiB9IGZyb20gJ2F3cy1jZGstbGliL2F3cy1sYW1iZGEnO1xuaW1wb3J0IHsgUG9saWN5U3RhdGVtZW50LCBFZmZlY3QgfSBmcm9tICdhd3MtY2RrLWxpYi9hd3MtaWFtJztcblxuaW50ZXJmYWNlIE5vdGlmaWNhdGlvblByb3BzIHtcbiAgbm90aWZpY2F0aW9uc0Z1bmN0aW9uOiBGdW5jdGlvbjtcbn1cblxuZXhwb3J0IGNsYXNzIE5vdGlmaWNhdGlvbkNvbnN0cnVjdCBleHRlbmRzIENvbnN0cnVjdCB7XG4gIHB1YmxpYyByZWFkb25seSB0b3BpYzogVG9waWM7XG5cbiAgY29uc3RydWN0b3Ioc2NvcGU6IENvbnN0cnVjdCwgaWQ6IHN0cmluZywgcHJvcHM6IE5vdGlmaWNhdGlvblByb3BzKSB7XG4gICAgc3VwZXIoc2NvcGUsIGlkKTtcblxuICAgIC8vIFNOUyBUb3BpYyBmb3IgcHVzaCBub3RpZmljYXRpb25zXG4gICAgdGhpcy50b3BpYyA9IG5ldyBUb3BpYyh0aGlzLCAnTm90aWZpY2F0aW9uVG9waWMnLCB7XG4gICAgICBkaXNwbGF5TmFtZTogJ0hvbWVCdXNpbmVzc05vdGlmaWNhdGlvbnMnLFxuICAgICAgdG9waWNOYW1lOiAnaG9tZS1idXNpbmVzcy1ub3RpZmljYXRpb25zJ1xuICAgIH0pO1xuXG4gICAgLy8gR3JhbnQgU05TIHBlcm1pc3Npb25zIHRvIG5vdGlmaWNhdGlvbnMgZnVuY3Rpb25cbiAgICBwcm9wcy5ub3RpZmljYXRpb25zRnVuY3Rpb24uYWRkVG9Sb2xlUG9saWN5KG5ldyBQb2xpY3lTdGF0ZW1lbnQoe1xuICAgICAgZWZmZWN0OiBFZmZlY3QuQUxMT1csXG4gICAgICBhY3Rpb25zOiBbXG4gICAgICAgICdzbnM6UHVibGlzaCcsXG4gICAgICAgICdzbnM6Q3JlYXRlUGxhdGZvcm1BcHBsaWNhdGlvbicsXG4gICAgICAgICdzbnM6Q3JlYXRlUGxhdGZvcm1FbmRwb2ludCcsXG4gICAgICAgICdzbnM6RGVsZXRlRW5kcG9pbnQnLFxuICAgICAgICAnc25zOkdldEVuZHBvaW50QXR0cmlidXRlcycsXG4gICAgICAgICdzbnM6U2V0RW5kcG9pbnRBdHRyaWJ1dGVzJ1xuICAgICAgXSxcbiAgICAgIHJlc291cmNlczogWycqJ10gLy8gU05TIG1vYmlsZSBwdXNoIHJlcXVpcmVzIHdpbGRjYXJkIGZvciBwbGF0Zm9ybSBhcHBsaWNhdGlvbnNcbiAgICB9KSk7XG5cbiAgICAvLyBBZGQgU05TIHRvcGljIEFSTiB0byBmdW5jdGlvbiBlbnZpcm9ubWVudFxuICAgIHByb3BzLm5vdGlmaWNhdGlvbnNGdW5jdGlvbi5hZGRFbnZpcm9ubWVudCgnU05TX1RPUElDX0FSTicsIHRoaXMudG9waWMudG9waWNBcm4pO1xuICB9XG59Il19