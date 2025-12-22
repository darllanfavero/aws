import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { S3Stack } from './s3-stack';
import { CloudFrontStack } from './cloudfront-stack';
import { ApiStack } from './api-stack';
import { DnsStack } from './dns-stack';

export interface WebsiteStackProps extends cdk.StackProps {
  domainName: string;
}

export class WebsiteStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: WebsiteStackProps) {
    super(scope, id, props);

    // 1. DNS Stack - Route 53 Hosted Zone
    const dnsStack = new DnsStack(this, 'DnsStack', {
      domainName: props.domainName,
    });

    // 2. S3 Stack - Private bucket for website files
    const s3Stack = new S3Stack(this, 'S3Stack', {
      domainName: props.domainName,
    });

    // 3. API Stack - Contact form backend (Lambda + API Gateway + SNS)
    const apiStack = new ApiStack(this, 'ApiStack', {
      domainName: props.domainName,
    });

    // 4. CloudFront Stack - CDN with custom domain and SSL
    const cloudFrontStack = new CloudFrontStack(this, 'CloudFrontStack', {
      domainName: props.domainName,
      websiteBucket: s3Stack.websiteBucket,
      hostedZone: dnsStack.hostedZone,
      contactApi: apiStack.contactApi,
    });

    // Stack outputs for automation scripts
    new cdk.CfnOutput(this, 'WebsiteBucketName', {
      value: s3Stack.websiteBucket.bucketName,
      description: 'S3 bucket name for website files',
      exportName: 'WebsiteBucketName',
    });

    new cdk.CfnOutput(this, 'CloudFrontDistributionId', {
      value: cloudFrontStack.distribution.distributionId,
      description: 'CloudFront distribution ID for cache invalidation',
      exportName: 'CloudFrontDistributionId',
    });

    new cdk.CfnOutput(this, 'WebsiteUrl', {
      value: `https://${props.domainName}`,
      description: 'Website URL with custom domain',
      exportName: 'WebsiteUrl',
    });

    new cdk.CfnOutput(this, 'ApiGatewayUrl', {
      value: apiStack.contactApi.url,
      description: 'API Gateway URL for contact form',
      exportName: 'ApiGatewayUrl',
    });

    new cdk.CfnOutput(this, 'Route53NameServers', {
      value: cdk.Fn.join(', ', dnsStack.hostedZone.hostedZoneNameServers!),
      description: 'Route 53 name servers to configure in GoDaddy',
      exportName: 'Route53NameServers',
    });

    new cdk.CfnOutput(this, 'SNSTopicArn', {
      value: apiStack.snsTopic.topicArn,
      description: 'SNS topic ARN for email notifications',
      exportName: 'SNSTopicArn',
    });

    // Instructions output
    new cdk.CfnOutput(this, 'DeploymentInstructions', {
      value: `
1. Update GoDaddy name servers to: ${cdk.Fn.join(', ', dnsStack.hostedZone.hostedZoneNameServers!)}
2. Wait 5-15 minutes for DNS propagation
3. Run upload script: ./upload-website.sh
4. Check email for SNS subscription confirmation
5. Website will be available at: https://${props.domainName}`,
      description: 'Post-deployment setup instructions',
    });
  }
}
