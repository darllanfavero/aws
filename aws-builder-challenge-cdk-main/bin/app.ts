#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { WebsiteStack } from '../lib/website-stack';

const app = new cdk.App();

// Get domain name from context or use default
const domainName = app.node.tryGetContext('domainName') || 'ajitnk.in';

new WebsiteStack(app, 'AjitNKWebsiteStack', {
  domainName: domainName,
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: 'us-east-1', // Required for CloudFront certificates
  },
  description: 'AWS Builder Challenge #2 - Ajit N K Personal Website Infrastructure',
  tags: {
    Project: 'AWS-Builder-Challenge-2',
    Owner: 'Ajit-N-K',
    Environment: 'Production',
    CostCenter: 'Personal',
    Purpose: 'Portfolio-Website'
  }
});
