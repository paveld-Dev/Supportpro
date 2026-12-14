import type { ServiceSubpageContent } from '@/components/service-subpage-template';
import supportIllustration from '@/assets/247 expert support, always on..png';

export const dedicatedTeamContent: ServiceSubpageContent = {
  slug: '/dedicated-team-support',
  variant: 'short',
  breadcrumbParent: { label: 'Support model', href: '/dedicated-tech-support' },
  title: 'Dedicated team',
  summary:
    'Scale your support and infrastructure operations with a dedicated team working under your brand.',
  illustration: supportIllustration,
  illustrationAlt: 'Dedicated team support illustration',
  includedHeading: 'What is included',
  included: [
    {
      title: 'Dedicated L1, L2, and L3 engineers',
      detail: 'Staff your queue with engineers assigned exclusively to your customers and stack.',
    },
    {
      title: 'White-label communication',
      detail: 'Work inside your helpdesk, chat channels, and escalation playbooks under your brand.',
    },
    {
      title: 'Custom shift coverage',
      detail: 'Align shift schedules with your peak traffic windows and regional time zones [placeholder: verify 24/7 coverage options].',
    },
    {
      title: 'Team lead oversight',
      detail: 'Maintain quality reviews, runbook updates, and onboarding for new hires.',
    },
  ],
  plansBillingLine:
    'Monthly team billing scaled by engineer level and shift coverage [placeholder: confirm billing terms].',
  plansLinkLabel: 'View Dedicated Tech Support plans',
  contact: {
    heading: 'Build your dedicated team',
    ctaLabel: 'Talk to an engineer',
    ctaHref: 'mailto:sales@supportpro.com?subject=Dedicated%20Team%20Inquiry',
    phone: '1-(847)-607-6123',
    email: 'sales@supportpro.com',
  },
};
