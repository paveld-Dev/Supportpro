import type { ServiceSubpageContent } from '@/components/service-subpage-template';
import imgCloudServices from '@/assets/cloud-management-services.png';

export const cloudManagementContent: ServiceSubpageContent = {
  slug: '/cloudmanagement',
  variant: 'full',
  title: 'Cloud Management',
  summary:
    'SupportPRO Cloud Management Services help define, deploy, and leverage simplified, automated cloud management systems across multiple platforms and providers. We help our customers build cloud operations frameworks that provide for the management of public, private, and hybrid cloud environments.',
  primaryCtaLabel: 'Available Plans',
  primaryCtaHref: '#plans',
  secondaryCtaLabel: 'Contact Us',
  secondaryCtaHref: '#contact',
  illustration: imgCloudServices,
  illustrationAlt: 'Cloud Management illustration',
  includedHeading: 'What is included',
  included: [
    { title: 'Secured infrastructure setup' },
    { title: 'Weekly server audit on all instances' },
    { title: '24/7/365 monitoring and worldwide technical support' },
    { title: 'Explore and adopt new services from all new cloud provider' },
    { title: 'Server and infrastructure scalability based on your pricing' },
    { title: 'Free migration to new cloud infrastructure' },
    { title: 'Certified cloud experts' },
  ],
  processHeading: 'How we work',
  processPlaceholder: 'Client to supply.',
  plansBillingLine:
    'We only charge you based on the number of instances you have with your cloud provider.',
  plansLinkLabel: 'View Dedicated Tech Support plans',
  planRow: {
    title: 'Cloud Management',
    subtitle: 'Cloud Management with $90/month',
    unitLabel: 'Pack*',
    unitPrice: 90,
    continueHref: '/#services',
    addToCartHref: '#contact',
  },
  faqs: [
    {
      question:
        'How is "Guaranteed assistance for 3.5 hours in a shift" is achieved in Semi Dedicated Staff plan?',
      answer:
        'In Semi Dedicated Staff plan a tech is assigned for 2 clients. Hence the tech will spent almost half of his shift time i.e. at least 3.5 hours completely dedicated to one client. The same tech may spent more time if the other client has no issues in queue. [Confirm answer with client before publishing]',
    },
  ],
  contact: {
    heading: 'Contact Us',
    ctaLabel: 'Contact Us',
    ctaHref: 'mailto:sales@supportpro.com?subject=Cloud%20Management%20Inquiry',
    phone: '1-(847)-607-6123',
    email: 'sales@supportpro.com',
    supportEmail: 'support@supportpro.com',
    address: '1020 Milwaukee Ave, #245, Deerfield, IL-60015, USA',
  },
};
