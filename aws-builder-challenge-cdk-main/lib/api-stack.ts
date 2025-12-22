import * as cdk from 'aws-cdk-lib';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as sns from 'aws-cdk-lib/aws-sns';
import * as subscriptions from 'aws-cdk-lib/aws-sns-subscriptions';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

export interface ApiStackProps {
  domainName: string;
}

export class ApiStack extends Construct {
  public readonly contactApi: apigateway.RestApi;
  public readonly snsTopic: sns.Topic;
  public readonly contactLambda: lambda.Function;

  constructor(scope: Construct, id: string, props: ApiStackProps) {
    super(scope, id);

    // Create SNS topic for email notifications
    this.snsTopic = new sns.Topic(this, 'ContactFormTopic', {
      topicName: `${props.domainName.replace('.', '-')}-contact-form`,
      displayName: `Contact Form Notifications for ${props.domainName}`,
    });

    // Add email subscription (user will need to confirm)
    this.snsTopic.addSubscription(
      new subscriptions.EmailSubscription('ajitnk2006@gmail.com')
    );

    // Create Lambda function for contact form processing
    this.contactLambda = new lambda.Function(this, 'ContactFormFunction', {
      functionName: `${props.domainName.replace('.', '-')}-contact-form`,
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'index.handler',
      timeout: cdk.Duration.seconds(30),
      memorySize: 256,
      environment: {
        SNS_TOPIC_ARN: this.snsTopic.topicArn,
        DOMAIN_NAME: props.domainName,
      },
      code: lambda.Code.fromInline(`
const AWS = require('aws-sdk');
const sns = new AWS.SNS();

// Input validation and sanitization
const validateInput = (data) => {
  const errors = [];
  
  if (!data.name || data.name.trim().length === 0) {
    errors.push('Name is required');
  }
  
  if (!data.email || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(data.email)) {
    errors.push('Valid email is required');
  }
  
  if (!data.message || data.message.trim().length === 0) {
    errors.push('Message is required');
  }
  
  // Length limits
  if (data.name && data.name.length > 100) {
    errors.push('Name must be less than 100 characters');
  }
  
  if (data.message && data.message.length > 2000) {
    errors.push('Message must be less than 2000 characters');
  }
  
  return errors;
};

// Sanitize HTML to prevent XSS
const sanitizeHtml = (str) => {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\\//g, '&#x2F;');
};

exports.handler = async (event) => {
  console.log('Contact form submission:', JSON.stringify(event, null, 2));
  
  // CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token',
    'Access-Control-Allow-Methods': 'OPTIONS,POST',
    'Content-Type': 'application/json',
  };
  
  // Handle preflight requests
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ message: 'CORS preflight successful' }),
    };
  }
  
  try {
    // Parse request body
    let body;
    try {
      body = JSON.parse(event.body || '{}');
    } catch (e) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Invalid JSON in request body' }),
      };
    }
    
    // Validate input
    const errors = validateInput(body);
    if (errors.length > 0) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ errors }),
      };
    }
    
    // Sanitize input
    const sanitizedData = {
      name: sanitizeHtml(body.name.trim()),
      email: body.email.trim().toLowerCase(),
      message: sanitizeHtml(body.message.trim()),
    };
    
    // Create email message
    const emailMessage = \`
New contact form submission from \${process.env.DOMAIN_NAME}

Name: \${sanitizedData.name}
Email: \${sanitizedData.email}
Message: \${sanitizedData.message}

Submitted at: \${new Date().toISOString()}
Source IP: \${event.requestContext?.identity?.sourceIp || 'Unknown'}
User Agent: \${event.headers?.['User-Agent'] || 'Unknown'}
\`;
    
    // Send SNS notification
    const snsParams = {
      TopicArn: process.env.SNS_TOPIC_ARN,
      Subject: \`New Contact Form Submission - \${process.env.DOMAIN_NAME}\`,
      Message: emailMessage,
    };
    
    await sns.publish(snsParams).promise();
    
    console.log('Email notification sent successfully');
    
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ 
        message: 'Message sent successfully',
        timestamp: new Date().toISOString(),
      }),
    };
    
  } catch (error) {
    console.error('Error processing contact form:', error);
    
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ 
        error: 'Internal server error',
        message: 'Failed to process contact form submission',
      }),
    };
  }
};
      `),
    });

    // Grant Lambda permission to publish to SNS
    this.snsTopic.grantPublish(this.contactLambda);

    // Create API Gateway
    this.contactApi = new apigateway.RestApi(this, 'ContactApi', {
      restApiName: `${props.domainName.replace('.', '-')}-contact-api`,
      description: `Contact form API for ${props.domainName}`,
      
      // CORS configuration
      defaultCorsPreflightOptions: {
        allowOrigins: [
          `https://${props.domainName}`,
          `https://www.${props.domainName}`,
        ],
        allowMethods: ['GET', 'POST', 'OPTIONS'],
        allowHeaders: [
          'Content-Type',
          'X-Amz-Date',
          'Authorization',
          'X-Api-Key',
          'X-Amz-Security-Token',
        ],
      },
      
      // Deploy options
      deployOptions: {
        stageName: 'prod',
      },
    });

    // Create /contact resource
    const contactResource = this.contactApi.root.addResource('contact');
    
    // Add POST method for contact form submissions
    contactResource.addMethod('POST', new apigateway.LambdaIntegration(this.contactLambda), {
      methodResponses: [
        {
          statusCode: '200',
          responseParameters: {
            'method.response.header.Access-Control-Allow-Origin': true,
            'method.response.header.Access-Control-Allow-Headers': true,
            'method.response.header.Access-Control-Allow-Methods': true,
          },
        },
        {
          statusCode: '400',
          responseParameters: {
            'method.response.header.Access-Control-Allow-Origin': true,
          },
        },
        {
          statusCode: '500',
          responseParameters: {
            'method.response.header.Access-Control-Allow-Origin': true,
          },
        },
      ],
    });

    // Add tags for cost tracking and organization
    cdk.Tags.of(this.contactLambda).add('Service', 'Lambda');
    cdk.Tags.of(this.contactLambda).add('Purpose', 'Contact-Form');
    cdk.Tags.of(this.contactApi).add('Service', 'API-Gateway');
    cdk.Tags.of(this.contactApi).add('Purpose', 'Contact-Form-API');
    cdk.Tags.of(this.snsTopic).add('Service', 'SNS');
    cdk.Tags.of(this.snsTopic).add('Purpose', 'Email-Notifications');
  }
}
