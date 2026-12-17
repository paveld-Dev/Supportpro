'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  Check,
  ChevronRight,
  FileText,
  HardDrive,
  Home,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Server,
  User,
} from 'lucide-react';
import { Nav } from '@/components/nav';
import { SiteFooter } from '@/components/footer';
import { QuoteRequestForm } from '@/components/quote-request-form';
import { PrimaryButton, SecondaryButton } from '@/components/ui/sp-button';
import azureHeroIllustration from '@/assets/illustration/azure-hero-3d.png';
import imgAzureServices from '@/assets/illustration/azure-services-3d.png';

const FOCUS_RING =
  'focus-visible:outline-[var(--focus-ring-width)] focus-visible:outline-solid focus-visible:outline-[var(--focus-ring-color)] focus-visible:outline-offset-[var(--focus-ring-offset)]';

const getImageSrc = (img: unknown): string => {
  if (!img) return '';
  if (typeof img === 'string') return img;
  if (typeof img === 'object' && img !== null && 'src' in img) {
    return String((img as { src: string }).src);
  }
  return String(img);
};

const serviceCapabilities = [
  { label: 'Application Migration', icon: RefreshCw },
  { label: 'Periodic Backups', icon: HardDrive },
  { label: 'Diagnostics & Health Checks', icon: Activity },
  { label: 'Multi-OS & Dev Services', icon: Server },
];

const azureSupportItems = [
  'Safe migrations to Azure Virtual Machines from any cloud platform',
  'Assure a secured platform with scalable cost',
  '24/7/365 monitoring and worldwide technical support',
  '24/7 technical support from a certified team',
  '24/7 vigilant monitoring on all services',
  'Secured and robust infrastructure management',
];

export default function AzureSupportPage() {
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [projectScope, setProjectScope] = useState('');
  const [errors, setErrors] = useState<{
    fullName?: string;
    workEmail?: string;
    projectScope?: string;
  }>({});
  const [formSent, setFormSent] = useState(false);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!workEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) {
      nextErrors.workEmail = 'Please enter a valid work email address.';
    }
    if (!projectScope.trim()) {
      nextErrors.projectScope = 'Please describe your project scope and requirements.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setFormSent(true);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] font-sans flex flex-col">
      <Nav />

      <main className="flex-1">
        {/* 1. Compact Internal Page Header + Breadcrumb */}
        <section className="pt-24 pb-12 lg:pt-28 lg:pb-14 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]">
          <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8 space-y-6">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"
            >
              <Link
                href="/"
                className={`inline-flex items-center gap-1.5 hover:text-[var(--primary)] transition-colors rounded ${FOCUS_RING}`}
              >
                <Home size={13} aria-hidden="true" />
                <span>Home</span>
              </Link>
              <ChevronRight size={13} aria-hidden="true" />
              <Link
                href="/#services"
                className={`hover:text-[var(--primary)] transition-colors rounded ${FOCUS_RING}`}
              >
                Services
              </Link>
              <ChevronRight size={13} aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--primary)]">
                Azure Support
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h1
                  className="text-4xl sm:text-[44px] font-normal leading-[1.08] tracking-tight text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Azure Support
                  <span className="text-[var(--primary)]">.</span>
                </h1>
                <p className="text-base leading-relaxed text-[var(--text-secondary)] max-w-[60ch]">
                  Microsoft Azure is a new Cloud Computing Solution launched by Microsoft and are
                  managed at their own data centers. Like other cloud platforms, it provides
                  software as a service (SaaS), platform as a service (PaaS), and infrastructure as
                  a service (IaaS). It also supports different programming languages, tools, and
                  frameworks, including both Microsoft-specific, and third party software and
                  systems.
                </p>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center">
                <img
                  src={getImageSrc(azureHeroIllustration)}
                  alt="Azure Support"
                  className="w-full max-w-[380px] h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Azure Support Services */}
        <section
          id="services"
          className="py-14 lg:py-16 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-4">
                <h2
                  className="text-[30px] sm:text-[32px] font-normal leading-[1.15] tracking-tight text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Azure Support Services
                  <span className="text-[var(--primary)]">.</span>
                </h2>
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  Microsoft Azure is a flexible cloud platform that can help in different stages of
                  web development for installation and efficient management of applications
                  extending the services across the global network of Microsoft-managed
                  data-centers. We offer you a wide range of services for Azure as we specialized
                  in migrating applications to the Windows Azure platform.
                </p>
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  We also maintain your deployments through automated tools that schedule periodic
                  backups, diagnostics, health checks and ensure the smooth running of the
                  applications on the Windows Azure platform. As Microsoft Azure is a group of
                  different service components, it supports a broad range of operating system and
                  developers can make use of Azure development services for developing and building
                  applications.
                </p>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {serviceCapabilities.map((cap) => {
                  const Icon = cap.icon;
                  return (
                    <div
                      key={cap.label}
                      className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-5 flex flex-col gap-3"
                    >
                      <Icon
                        size={20}
                        strokeWidth={1.6}
                        className="text-[var(--primary)]"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-[var(--text-primary)] leading-snug">
                        {cap.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Explore your Azure Cloud Support with Support PRO */}
        <section
          id="includes"
          className="py-14 lg:py-16 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h2
                    className="text-[30px] sm:text-[32px] font-normal leading-[1.15] tracking-tight text-[var(--text-primary)]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Explore your Azure Cloud Support with Support PRO
                    <span className="text-[var(--primary)]">:</span>
                  </h2>
                  <a
                    href="#quote-form"
                    className={`text-sm font-semibold text-[var(--primary)] hover:underline underline-offset-4 ${FOCUS_RING}`}
                  >
                    Request a Quote.
                  </a>
                </div>

                <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                  {azureSupportItems.map((item) => (
                    <li key={item} className="py-3.5 flex items-center gap-3.5">
                      <span
                        className="w-5 h-5 rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span className="text-base font-medium text-[var(--text-primary)]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center">
                <img
                  src={getImageSrc(imgAzureServices)}
                  alt="Azure Support Services"
                  className="w-full max-w-[360px] h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Contact Us */}
        <section id="contact" className="py-14 lg:py-16 bg-[var(--bg-base)]">
          <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8 space-y-6">
            <h2
              className="text-[30px] sm:text-[32px] font-normal leading-[1.15] tracking-tight text-[var(--text-primary)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Request a Quote
              <span className="text-[var(--primary)]">.</span>
            </h2>

            <div id="quote-form">
                <div className="w-full h-full rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6 flex flex-col">
                  <QuoteRequestForm defaultService="Azure Support" />
                </div>
              </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
