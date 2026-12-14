import type { LucideIcon } from 'lucide-react';
import {
  CloudCog,
  Database,
  Cloud,
  LayoutGrid,
  GitMerge,
  Cpu,
  Server,
  UserCheck,
  UserPlus,
  Users,
  Headphones,
  MessageCircle,
  Clock,
  ArrowRightLeft,
  ShieldAlert,
  Blocks,
  ShieldCheck,
  Code,
  Briefcase,
} from 'lucide-react';

/**
 * Unverified marketing claims (badges like "Popular", "24/7", "zero-downtime",
 * "vetted", etc.) remain hidden until the client confirms them.
 */
export const SHOW_UNVERIFIED_CLAIMS =
  process.env.NEXT_PUBLIC_SHOW_UNVERIFIED_CLAIMS === 'true';

export interface NavSubItem {
  label: string;
  desc: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  /** Flagged for client sign-off in PR */
  pendingSignOff?: string;
}

export interface NavSection {
  heading: string;
  items: NavSubItem[];
}

export interface NavGroup {
  id: string;
  label: string;
  sections: NavSection[];
  footerStrip?: {
    label: string;
    buttonLabel: string;
    href: string;
  };
  viewAllLink?: {
    label: string;
    href: string;
  };
}

export const navGroups: NavGroup[] = [
  {
    id: 'services',
    label: 'Services',
    sections: [
      {
        heading: 'Cloud support',
        items: [
          {
            label: 'Cloud Management',
            desc: 'Monitoring and upkeep for cloud accounts',
            icon: CloudCog,
            href: '/cloudmanagement',
          },
          {
            label: 'AWS Support',
            desc: 'EC2, RDS, and S3 operations',
            icon: Database,
            href: '/aws-management',
          },
          {
            label: 'Google Cloud',
            desc: 'Compute, storage, and GKE support',
            icon: Cloud,
            href: '/google-cloud-support',
          },
          {
            label: 'Azure Support',
            desc: 'Azure VMs, networking, and identity',
            icon: LayoutGrid,
            href: '/azure-support',
          },
          {
            label: 'DevOps Support',
            desc: 'CI/CD and pipeline engineering',
            icon: GitMerge,
            href: '/devops-support',
            pendingSignOff: 'Naming & placement under Services > Cloud support',
          },
        ],
      },
      {
        heading: 'Server administration',
        items: [
          {
            label: 'Node Management',
            desc: SHOW_UNVERIFIED_CLAIMS
              ? '24/7 node monitoring and patching'
              : 'Node monitoring and patching',
            icon: Cpu,
            href: '/nodemanagement',
          },
          {
            label: 'Dedicated Server',
            desc: 'Managed bare-metal server operations',
            icon: Server,
            href: '/dedicated-server-support',
          },
          {
            label: 'Free Server Checkup',
            desc: SHOW_UNVERIFIED_CLAIMS
              ? 'Complimentary audit, no commitment'
              : 'Complimentary server audit',
            icon: ShieldCheck,
            href: '/free-server-checkup',
          },
        ],
      },
    ],
  },
  {
    id: 'support-model',
    label: 'Support model',
    sections: [
      {
        heading: 'Dedicated support',
        items: [
          {
            label: 'Dedicated Tech Support',
            desc: 'Engineers who work only for you',
            icon: UserCheck,
            href: '/dedicated-tech-support',
          },
          {
            label: 'Semi-Dedicated Support',
            desc: 'Shared engineers, billed by hour',
            icon: UserPlus,
            href: '/semi-dedicated-support',
          },
          {
            label: 'Dedicated Team',
            desc: 'A full team, under your brand',
            icon: Users,
            href: '/dedicated-team-support',
          },
        ],
      },
      {
        heading: 'Client support',
        items: [
          {
            label: 'Helpdesk Support',
            desc: SHOW_UNVERIFIED_CLAIMS
              ? 'Ticket queue, 24/7'
              : 'Ticket queue support',
            icon: Headphones,
            href: '/helpdesk-support',
          },
          {
            label: 'Live Chat Support',
            desc: 'Chat with an agent now',
            icon: MessageCircle,
            href: '/live-chat-support',
          },
        ],
      },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    sections: [
      {
        heading: 'Server tools',
        items: [
          {
            label: 'Server Manager Addon',
            desc: 'WHMCS plugin for server management',
            icon: Blocks,
            href: '/server-manager-addon',
            badge: SHOW_UNVERIFIED_CLAIMS ? 'Popular' : undefined,
          },
          {
            label: 'Server Scanner',
            desc: 'Scans servers for known weaknesses',
            icon: ShieldCheck,
            href: '/scanner',
          },
        ],
      },
      {
        heading: 'Services',
        items: [
          {
            label: 'Hourly Administration',
            desc: 'Pay per server task',
            icon: Clock,
            href: '/hourly-administration',
            pendingSignOff: 'Placement under Products > Services',
          },
          {
            label: 'Server Migration',
            desc: SHOW_UNVERIFIED_CLAIMS
              ? 'Zero-downtime server migrations'
              : 'Move servers with a plan',
            icon: ArrowRightLeft,
            href: '/server-migration',
          },
          {
            label: 'Abuse Handling',
            desc: 'DMCA and spam requests handled',
            icon: ShieldAlert,
            href: '/abuse-handling',
          },
        ],
      },
    ],
  },
  {
    id: 'hire',
    label: 'Hire',
    sections: [
      {
        heading: 'Hire',
        items: [
          {
            label: 'Hire a Developer',
            desc: 'Full-stack engineers, matched to you',
            icon: Code,
            href: '/hireadeveloper',
          },
          {
            label: 'Hire a Dev Team',
            desc: 'A small team for a whole project',
            icon: Briefcase,
            href: '/hireadevelopmentteam',
          },
        ],
      },
    ],
  },
];

export const directNavLink = {
  label: 'Case studies',
  href: '/case-studies',
};
