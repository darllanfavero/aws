import * as cdk from 'aws-cdk-lib';
import * as cloudfront from 'aws-cdk-lib/aws-cloudfront';
import * as origins from 'aws-cdk-lib/aws-cloudfront-origins';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as route53 from 'aws-cdk-lib/aws-route53';
import * as targets from 'aws-cdk-lib/aws-route53-targets';
import * as certificatemanager from 'aws-cdk-lib/aws-certificatemanager';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

export interface CloudFrontStackProps {
  domainName: string;
  websiteBucket: s3.Bucket;
  hostedZone: route53.IHostedZone;
  contactApi: apigateway.RestApi;
}

export class CloudFrontStack extends Construct {
  public readonly distribution: cloudfront.Distribution;
  public readonly certificate: certificatemanager.Certificate;

  constructor(scope: Construct, id: string, props: CloudFrontStackProps) {
    super(scope, id);

    // Create SSL certificate for custom domain
    this.certificate = new certificatemanager.Certificate(this, 'Certificate', {
      domainName: props.domainName,
      subjectAlternativeNames: [`www.${props.domainName}`],
      validation: certificatemanager.CertificateValidation.fromDns(props.hostedZone),
    });

    // S3 origin for website files
    const s3Origin = new origins.S3Origin(props.websiteBucket);

    // API Gateway origin for contact form
    const apiOrigin = new origins.RestApiOrigin(props.contactApi);

    // Security headers policy
    const securityHeadersPolicy = new cloudfront.ResponseHeadersPolicy(this, 'SecurityHeaders', {
      responseHeadersPolicyName: `${props.domainName.replace('.', '-')}-security-headers`,
      comment: 'Security headers for AWS Builder Challenge website',
      securityHeadersBehavior: {
        contentTypeOptions: { override: true },
        frameOptions: { frameOption: cloudfront.HeadersFrameOption.DENY, override: true },
        referrerPolicy: {
          referrerPolicy: cloudfront.HeadersReferrerPolicy.STRICT_ORIGIN_WHEN_CROSS_ORIGIN,
          override: true,
        },
        strictTransportSecurity: {
          accessControlMaxAge: cdk.Duration.seconds(31536000), // 1 year
          includeSubdomains: true,
          override: true,
        },
        contentSecurityPolicy: {
          contentSecurityPolicy: "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' " + props.contactApi.url,
          override: true,
        },
      },
    });

    // Create CloudFront distribution
    this.distribution = new cloudfront.Distribution(this, 'Distribution', {
      domainNames: [props.domainName, `www.${props.domainName}`],
      certificate: this.certificate,
      
      // Default behavior for website files (S3)
      defaultBehavior: {
        origin: s3Origin,
        viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        allowedMethods: cloudfront.AllowedMethods.ALLOW_GET_HEAD,
        cachedMethods: cloudfront.CachedMethods.CACHE_GET_HEAD,
        compress: true,
        responseHeadersPolicy: securityHeadersPolicy,
        cachePolicy: cloudfront.CachePolicy.CACHING_OPTIMIZED,
      },

      // Additional behavior for API calls
      additionalBehaviors: {
        '/api/*': {
          origin: apiOrigin,
          viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
          allowedMethods: cloudfront.AllowedMethods.ALLOW_ALL,
          cachedMethods: cloudfront.CachedMethods.CACHE_GET_HEAD,
          cachePolicy: cloudfront.CachePolicy.CACHING_DISABLED, // Don't cache API responses
          originRequestPolicy: cloudfront.OriginRequestPolicy.CORS_S3_ORIGIN,
        },
      },

      // Error pages
      errorResponses: [
        {
          httpStatus: 404,
          responseHttpStatus: 200,
          responsePagePath: '/index.html',
          ttl: cdk.Duration.minutes(5),
        },
        {
          httpStatus: 403,
          responseHttpStatus: 200,
          responsePagePath: '/index.html',
          ttl: cdk.Duration.minutes(5),
        },
      ],

      // Default root object
      defaultRootObject: 'index.html',

      // Price class for cost optimization (US, Canada, Europe only)
      priceClass: cloudfront.PriceClass.PRICE_CLASS_100,

      // Enable HTTP/2 and HTTP/3
      httpVersion: cloudfront.HttpVersion.HTTP2_AND_3,

      // Comment for identification
      comment: `CloudFront distribution for ${props.domainName} - AWS Builder Challenge #2`,
    });

    // Grant CloudFront access to S3 bucket
    props.websiteBucket.addToResourcePolicy(
      new iam.PolicyStatement({
        sid: 'AllowCloudFrontServicePrincipal',
        effect: iam.Effect.ALLOW,
        principals: [new iam.ServicePrincipal('cloudfront.amazonaws.com')],
        actions: ['s3:GetObject'],
        resources: [props.websiteBucket.arnForObjects('*')],
        conditions: {
          StringEquals: {
            'AWS:SourceArn': `arn:aws:cloudfront::${cdk.Aws.ACCOUNT_ID}:distribution/${this.distribution.distributionId}`,
          },
        },
      })
    );

    // Create DNS records pointing to CloudFront
    new route53.ARecord(this, 'ApexRecord', {
      zone: props.hostedZone,
      target: route53.RecordTarget.fromAlias(new targets.CloudFrontTarget(this.distribution)),
      ttl: cdk.Duration.minutes(5), // Fast propagation
    });

    new route53.ARecord(this, 'WwwRecord', {
      zone: props.hostedZone,
      recordName: 'www',
      target: route53.RecordTarget.fromAlias(new targets.CloudFrontTarget(this.distribution)),
      ttl: cdk.Duration.minutes(5), // Fast propagation
    });

    // Add tags for cost tracking and organization
    cdk.Tags.of(this.distribution).add('Service', 'CloudFront');
    cdk.Tags.of(this.distribution).add('Purpose', 'Website-CDN');
    cdk.Tags.of(this.distribution).add('Domain', props.domainName);
    cdk.Tags.of(this.certificate).add('Service', 'ACM');
    cdk.Tags.of(this.certificate).add('Purpose', 'SSL-Certificate');
  }
}
