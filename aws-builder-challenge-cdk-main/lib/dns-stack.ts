import * as cdk from 'aws-cdk-lib';
import * as route53 from 'aws-cdk-lib/aws-route53';
import { Construct } from 'constructs';

export interface DnsStackProps {
  domainName: string;
}

export class DnsStack extends Construct {
  public readonly hostedZone: route53.IHostedZone;

  constructor(scope: Construct, id: string, props: DnsStackProps) {
    super(scope, id);

    // Create Route 53 hosted zone for the domain
    this.hostedZone = new route53.HostedZone(this, 'HostedZone', {
      zoneName: props.domainName,
      comment: `DNS zone for ${props.domainName} - AWS Builder Challenge #2`,
    });

    // Add tags for cost tracking and organization
    cdk.Tags.of(this.hostedZone).add('Service', 'Route53');
    cdk.Tags.of(this.hostedZone).add('Purpose', 'DNS-Management');
    cdk.Tags.of(this.hostedZone).add('Domain', props.domainName);
  }
}
