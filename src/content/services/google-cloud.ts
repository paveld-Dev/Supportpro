import type { ServiceSubpageContent } from '@/components/service-subpage-template';
import imgGcpServices from '@/assets/illustration/google-cloud-services.png';

export const googleCloudContent: ServiceSubpageContent = {
  slug: '/google-cloud-support',
  variant: 'full',
  title: 'Google Cloud support',
  summary:
    'Operate your Google Cloud Platform compute, Kubernetes, storage, and networking stack with dedicated engineering support.',
  illustration: imgGcpServices,
  illustrationAlt: 'Google Cloud support services illustration',
  includedHeading: 'Supported services',
  included: [
    {
      title: 'Compute Engine',
      detail: 'VM instance sizing, OS patching, and managed instance group maintenance.',
    },
    {
      title: 'Google Kubernetes Engine (GKE)',
      detail: 'Node pool administration, cluster upgrades, and workload stability.',
    },
    {
      title: 'Cloud Storage & Cloud SQL',
      detail: 'Bucket lifecycle rules, managed relational databases, and automated backups.',
    },
    {
      title: 'VPC, Load Balancing & Cloud DNS',
      detail: 'Firewall rules, external/internal load balancers, and DNS zone management.',
    },
    {
      title: 'Cloud IAM, Cloud Run & Monitoring',
      detail: 'Project-level permissions, container services, and alert policies.',
    },
  ],
  processHeading: 'How we work',
  processSteps: [
    {
      step: 'Onboard',
      detail: 'Set up project-level IAM access and document your GCP architecture.',
    },
    {
      step: 'Baseline',
      detail: 'Inspect firewall rules, IAM bindings, and backup schedules.',
    },
    {
      step: 'Operate',
      detail: 'Perform ongoing patching, cluster maintenance, and incident response.',
    },
    {
      step: 'Report',
      detail: 'Provide periodic updates on reliability, changes, and resource usage.',
    },
  ],
  plansBillingLine:
    'Covered under monthly Dedicated Tech Support plans [placeholder: confirm billing structure].',
  faqs: [
    {
      question: 'Do you support both Compute Engine VMs and GKE?',
      answer:
        'Yes. We administer standalone Compute Engine instances as well as Google Kubernetes Engine clusters.',
    },
    {
      question: 'Can you assist with migrating workloads into GCP?',
      answer:
        'Yes. We plan and execute staged migrations from bare-metal or other cloud providers into GCP.',
    },
    {
      question: 'What are your response times and support hours?',
      answer:
        'Response targets depend on your selected plan [placeholder: verify SLA and support hours].',
    },
  ],
  contact: {
    heading: 'Talk to a GCP engineer',
    ctaLabel: 'Talk to an engineer',
    ctaHref: 'mailto:sales@supportpro.com?subject=Google%20Cloud%20Support%20Inquiry',
    phone: '1-(847)-607-6123',
    email: 'sales@supportpro.com',
  },
};
