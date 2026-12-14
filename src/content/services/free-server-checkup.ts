import type { ServiceSubpageContent } from '@/components/service-subpage-template';
import imgCloudServices from '@/assets/cloud-management-services.png';

export const freeServerCheckupContent: ServiceSubpageContent = {
  slug: '/free-server-checkup',
  variant: 'short',
  title: 'SupportPRO Free Website/Server Scanner',
  summary:
    'Enter an address to check security headers, SSL/TLS, performance, connectivity, storage, and server configuration. Non-intrusive checks without impacting live server performance.',
  offerLine: 'Complimentary audit, no commitment [verify].',
  hideHeroButtons: true,
  illustration: imgCloudServices,
  illustrationAlt: 'Free server checkup illustration',
  processHeading: 'What happens next',
  processPlaceholder: '[client to supply steps]',
  contact: {
    heading: 'Need a deeper review?',
    ctaLabel: 'Talk to an engineer',
    ctaHref: 'mailto:sales@supportpro.com?subject=Free%20Server%20Checkup%20Request',
    phone: '1-(847)-607-6123',
    email: 'sales@supportpro.com',
  },
};
