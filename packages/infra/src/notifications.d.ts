import { Construct } from 'constructs';
import { Topic } from 'aws-cdk-lib/aws-sns';
import { Function } from 'aws-cdk-lib/aws-lambda';
interface NotificationProps {
    notificationsFunction: Function;
}
export declare class NotificationConstruct extends Construct {
    readonly topic: Topic;
    constructor(scope: Construct, id: string, props: NotificationProps);
}
export {};
