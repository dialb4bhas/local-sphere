import { Construct } from 'constructs';
import { CfnBudget } from 'aws-cdk-lib/aws-budgets';
import { Topic } from 'aws-cdk-lib/aws-sns';
interface BudgetProps {
    monthlyBudgetLimit: number;
    alertEmail: string;
}
export declare class BudgetConstruct extends Construct {
    readonly budget: CfnBudget;
    readonly alertTopic: Topic;
    constructor(scope: Construct, id: string, props: BudgetProps);
}
export {};
