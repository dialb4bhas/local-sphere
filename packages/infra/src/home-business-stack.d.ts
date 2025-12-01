import { Stack, StackProps } from 'aws-cdk-lib';
import { Construct } from 'constructs';
interface HomeBusinessStackProps extends StackProps {
    budgetLimit?: number;
    alertEmail?: string;
}
export declare class HomeBusinessStack extends Stack {
    constructor(scope: Construct, id: string, props?: HomeBusinessStackProps);
}
export {};
