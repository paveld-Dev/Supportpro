import type { ServiceSubpageContent } from '@/components/service-subpage-template';
import imgAwsInfrastructure from '@/assets/aws-cloud-infrastructure.png';

export const awsSupportContent: ServiceSubpageContent = {
  slug: '/aws-management',
  variant: 'full',
  title: 'AWS support',
  summary:
    'Keep your Amazon Web Services workloads patched, monitored, and predictable without building an internal ops desk.',
  illustration: imgAwsInfrastructure,
  illustrationAlt: 'AWS cloud infrastructure illustration',
  includedHeading: 'Supported services',
  included: [
    {
      title: 'Amazon EC2',
      detail: 'Instance sizing, AMI lifecycle, auto-scaling groups, and OS patching.',
    },
    {
      title: 'Amazon RDS',
      detail: 'Database parameter tuning, automated backups, and storage scaling.',
    },
    {
      title: 'Amazon S3',
      detail: 'Bucket permissions, lifecycle policies, and cross-region replication checks.',
    },
    {
      title: 'Amazon VPC and Route 53',
      detail: 'Subnets, security groups, DNS routing, and load balancer health.',
    },
    {
      title: 'AWS IAM and CloudWatch',
      detail: 'Least-privilege role policies, MFA enforcement, and threshold alarms.',
    },
  ],
  processHeading: 'How we work',
  processSteps: [
    {
      step: 'Onboard',
      detail: 'Establish scoped IAM roles and review your AWS account topology.',
    },
    {
      step: 'Baseline',
      detail: 'Audit security groups, backup policies, and CloudWatch alarm coverage.',
    },
    {
      step: 'Operate',
      detail: 'Execute patching, scaling adjustments, and incident remediation.',
    },
    {
      step: 'Report',
      detail: 'Deliver operational summaries and right-sizing observations.',
    },
  ],
  plansBillingLine:
    'Available as a monthly retainer or paired with Dedicated Tech Support [placeholder: confirm billing terms].',
  faqs: [
    {
      question: 'Do you hold AWS certifications?',
      answer:
        'Our engineers work across AWS infrastructure [placeholder: verify and list confirmed AWS certifications].',
    },
    {
      question: 'How do you access our AWS environment?',
      answer:
        'We use least-privilege IAM roles with MFA rather than shared root credentials.',
    },
    {
      question: 'Can you help reduce unexpected AWS spend?',
      answer:
        'Yes. During baseline and ongoing operations we flag idle resources and right-sizing opportunities.',
    },
  ],
  contact: {
    heading: 'Talk to an AWS engineer',
    ctaLabel: 'Talk to an engineer',
    ctaHref: 'mailto:sales@supportpro.com?subject=AWS%20Support%20Inquiry',
    phone: '1-(847)-607-6123',
    email: 'sales@supportpro.com',
  },
};
