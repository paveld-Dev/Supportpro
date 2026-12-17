import type { ServiceSubpageContent } from '@/components/service-subpage-template';
import imgNodeManagementIcon from '@/assets/illustration/nodemanagementicon.png';

export const dedicatedServerContent: ServiceSubpageContent = {
  slug: '/dedicated-server-support',
  variant: 'full',
  title: 'Dedicated server support',
  summary:
    'Full-lifecycle bare-metal server administration covering setup, security hardening, and uptime monitoring.',
  illustration: imgNodeManagementIcon,
  illustrationAlt: 'Dedicated server support illustration',
  includedHeading: 'What is included',
  included: [
    {
      title: 'Server provisioning and control panels',
      detail: 'Configure Linux or Windows servers with cPanel, Plesk, DirectAdmin, or custom stacks.',
    },
    {
      title: 'Security hardening and firewalls',
      detail: 'Lock down SSH, configure CSF/iptables, and remediate malware or intrusion alerts.',
    },
    {
      title: 'Service and hardware monitoring',
      detail: 'Track web, mail, and database services alongside SMART disk and RAID status.',
    },
    {
      title: 'Supported hardware specifications',
      detail: 'CPU, RAM, NVMe/RAID storage tiers, and IPMI/KVM profiles [client to supply].',
    },
    {
      title: 'Backups and disaster recovery',
      detail: 'Maintain off-server backups and assist with rapid restoration when needed.',
    },
  ],
  processHeading: 'How we work',
  processSteps: [
    {
      step: 'Onboard',
      detail: 'Collect server credentials, control panel details, and datacenter contacts.',
    },
    {
      step: 'Baseline',
      detail: 'Run a security and configuration audit across OS and application services.',
    },
    {
      step: 'Operate',
      detail: 'Handle ongoing tickets, updates, tuning, and incident recovery.',
    },
    {
      step: 'Report',
      detail: 'Provide monthly summaries of patches applied and incidents resolved.',
    },
  ],
  plansBillingLine:
    'Available per server or through Dedicated Tech Support plans [placeholder: confirm billing options].',
  plansLinkLabel: 'View Dedicated Tech Support plans',
  faqs: [
    {
      question: 'Which control panels do you support?',
      answer:
        'We administer cPanel/WHM, Plesk, DirectAdmin, Webmin, and bare Linux or Windows servers without a panel.',
    },
    {
      question: 'Can you work directly with our datacenter on hardware faults?',
      answer:
        'Yes. With your authorization we can open and coordinate hardware replacement tickets with your datacenter.',
    },
    {
      question: 'What support hours are included?',
      answer:
        'Support coverage depends on the selected plan [placeholder: verify support hours].',
    },
  ],
  contact: {
    heading: 'Talk to a server engineer',
    ctaLabel: 'Talk to an engineer',
    ctaHref: 'mailto:sales@supportpro.com?subject=Dedicated%20Server%20Support%20Inquiry',
    phone: '1-(847)-607-6123',
    email: 'sales@supportpro.com',
  },
};
