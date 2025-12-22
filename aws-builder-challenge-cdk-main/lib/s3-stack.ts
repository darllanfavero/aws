import * as cdk from 'aws-cdk-lib';
import * as s3 from 'aws-cdk-lib/aws-s3';
import { Construct } from 'constructs';

export interface S3StackProps {
  domainName: string;
}

export class S3Stack extends Construct {
  public readonly websiteBucket: s3.Bucket;

  constructor(scope: Construct, id: string, props: S3StackProps) {
    super(scope, id);

    // Create private S3 bucket for website files
    this.websiteBucket = new s3.Bucket(this, 'WebsiteBucket', {
      bucketName: `${props.domainName.replace('.', '-')}-website-${cdk.Aws.ACCOUNT_ID}`,
      
      // Security: Private bucket, no public access
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      publicReadAccess: false,
      
      // Encryption: Server-side encryption with S3 managed keys
      encryption: s3.BucketEncryption.S3_MANAGED,
      
      // Versioning: Enable for backup and rollback capability
      versioned: true,
      
      // Lifecycle: Optimize costs with intelligent tiering and cleanup
      lifecycleRules: [
        {
          id: 'DeleteOldVersions',
          enabled: true,
          noncurrentVersionExpiration: cdk.Duration.days(30),
        },
        {
          id: 'IntelligentTiering',
          enabled: true,
          transitions: [
            {
              storageClass: s3.StorageClass.INTELLIGENT_TIERING,
              transitionAfter: cdk.Duration.days(1),
            },
          ],
        },
      ],
      
      // Cleanup: Remove bucket when stack is deleted (for development)
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    });

    // Add CORS configuration for API calls from the website
    this.websiteBucket.addCorsRule({
      allowedMethods: [s3.HttpMethods.GET, s3.HttpMethods.HEAD],
      allowedOrigins: [
        `https://${props.domainName}`,
        `https://www.${props.domainName}`,
      ],
      allowedHeaders: ['*'],
      maxAge: 3600,
    });

    // Add tags for cost tracking and organization
    cdk.Tags.of(this.websiteBucket).add('Service', 'S3');
    cdk.Tags.of(this.websiteBucket).add('Purpose', 'Website-Storage');
    cdk.Tags.of(this.websiteBucket).add('Domain', props.domainName);
  }
}
