import type { ServiceSubpageContent } from '@/components/service-subpage-template';
import imgNodeVirtualization from '@/assets/node-server-virtualization.png';

export const nodeManagementContent: ServiceSubpageContent = {
  slug: '/nodemanagement',
  variant: 'full',
  title: 'Node management',
  summary:
    'Keep virtualization host nodes stable, patched, and free of noisy-neighbor bottlenecks.',
  illustration: imgNodeVirtualization,
  illustrationAlt: 'Node management and virtualization illustration',
  includedHeading: 'What is included',
  included: [
    {
      title: 'Hypervisor and container host care',
      detail: 'Administer KVM, Proxmox, OpenVZ, and VMware host nodes and storage pools.',
    },
    {
      title: 'Kernel and package patching',
      detail: 'Apply security updates and kernel patches within scheduled maintenance windows.',
    },
    {
      title: 'Resource and I/O monitoring',
      detail: 'Track CPU, memory, disk health, and network saturation across host nodes.',
    },
    {
      title: 'Abuse and neighbor-noise isolation',
      detail: 'Identify and throttle runaway guests affecting host stability.',
    },
  ],
  processHeading: 'What we monitor and when',
  processSteps: [
    {
      step: 'Every 1–5 minutes',
      detail: 'Uptime, CPU load, memory pressure, and network reachability checks [placeholder: verify 24/7 monitoring cadence].',
    },
    {
      step: 'Hourly',
      detail: 'Disk I/O wait, storage pool capacity, and guest resource spikes.',
    },
    {
      step: 'Daily',
      detail: 'RAID/SMART hardware health, backup job completion, and system log review.',
    },
    {
      step: 'Weekly / Scheduled',
      detail: 'Kernel and OS security patching plus coordinated host reboots.',
    },
  ],
  plansBillingLine:
    'Priced per node or bundled under Dedicated Tech Support plans [placeholder: confirm billing model].',
  faqs: [
    {
      question: 'Which virtualization platforms do you manage?',
      answer:
        'We support KVM, Proxmox, VMware ESXi, SolusVM, Virtualizor, and OpenVZ nodes.',
    },
    {
      question: 'Are nodes monitored 24/7?',
      answer:
        'Continuous monitoring and response windows follow your plan [placeholder: verify 24/7 coverage claim].',
    },
    {
      question: 'Do you coordinate kernel reboots with us?',
      answer:
        'Yes. Reboots are scheduled within agreed maintenance windows unless an emergency patch is required.',
    },
  ],
  contact: {
    heading: 'Talk to a node engineer',
    ctaLabel: 'Talk to an engineer',
    ctaHref: 'mailto:sales@supportpro.com?subject=Node%20Management%20Inquiry',
    phone: '1-(847)-607-6123',
    email: 'sales@supportpro.com',
  },
};
