import type { ServiceSubpageContent } from '@/components/service-subpage-template';
import azureHeroIllustration from '@/assets/azure-cloud-infrastructure.svg';

export const azureSupportContent: ServiceSubpageContent = {
  slug: '/azure-support',
  variant: 'full',
  title: 'Azure support',
  summary:
    'Run Windows and Linux workloads on Microsoft Azure with consistent patching, networking hygiene, and access governance.',
  illustration: azureHeroIllustration,
  illustrationAlt: 'Microsoft Azure cloud infrastructure illustration',
  includedHeading: 'Supported services',
  included: [
    {
      title: 'Azure Virtual Machines',
      detail: 'OS patching, managed disk maintenance, and availability set configuration.',
    },
    {
      title: 'Azure Virtual Network',
      detail: 'Subnets, Network Security Groups, VPN gateways, and Application Gateway.',
    },
    {
      title: 'Microsoft Entra ID',
      detail: 'Role-based access control, group policies, and conditional access hygiene.',
    },
    {
      title: 'Azure Storage and Backup',
      detail: 'Blob lifecycle rules and Recovery Services vault restore checks.',
    },
    {
      title: 'Azure Monitor',
      detail: 'Metric alert rules, diagnostic log routing, and uptime tracking.',
    },
  ],
  processHeading: 'How we work',
  processSteps: [
    {
      step: 'Onboard',
      detail: 'Connect via scoped Azure RBAC roles and map your subscriptions.',
    },
    {
      step: 'Baseline',
      detail: 'Audit NSG rules, backup policies, and Azure Monitor coverage.',
    },
    {
      step: 'Operate',
      detail: 'Manage updates, troubleshoot incidents, and maintain availability.',
    },
    {
      step: 'Report',
      detail: 'Share regular operational reports and configuration recommendations.',
    },
  ],
  plansBillingLine:
    'Billed through Dedicated Tech Support plans [placeholder: confirm billing terms].',
  faqs: [
    {
      question: 'Do you support both Windows and Linux workloads on Azure?',
      answer:
        'Yes. Our engineers administer both Windows Server and Linux virtual machines in Azure.',
    },
    {
      question: 'How is access to our Azure subscription managed?',
      answer:
        'We use scoped Azure RBAC roles so you retain full subscription and billing control.',
    },
    {
      question: 'What support hours are included?',
      answer:
        'Coverage depends on your plan tier [placeholder: verify support hours and SLA].',
    },
  ],
  contact: {
    heading: 'Talk to an Azure engineer',
    ctaLabel: 'Talk to an engineer',
    ctaHref: 'mailto:sales@supportpro.com?subject=Azure%20Support%20Inquiry',
    phone: '1-(847)-607-6123',
    email: 'sales@supportpro.com',
  },
};
