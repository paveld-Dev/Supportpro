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
              Contact Us
              <span className="text-[var(--primary)]">.</span>
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6 space-y-3 text-sm">
                  <h3 className="text-base font-semibold text-[var(--text-primary)] flex items-center gap-2">
                    <Phone size={16} className="text-[var(--primary)]" aria-hidden="true" />
                    <span>Sales and Support</span>
                  </h3>
                  <div>
                    <span className="block text-xs text-[var(--text-secondary)]">Phone:</span>
                    <a
                      href="tel:18476076123"
                      className={`font-medium text-[var(--text-primary)] hover:text-[var(--primary)] ${FOCUS_RING}`}
                    >
                      1-(847)-607-6123
                    </a>
                  </div>
                  <div>
                    <span className="block text-xs text-[var(--text-secondary)]">Sales:</span>
                    <a
                      href="mailto:sales@supportpro.com"
                      className={`font-medium text-[var(--text-primary)] hover:text-[var(--primary)] ${FOCUS_RING}`}
                    >
                      sales@supportpro.com
                    </a>
                  </div>
                  <div>
                    <span className="block text-xs text-[var(--text-secondary)]">Support:</span>
                    <a
                      href="mailto:support@supportpro.com"
                      className={`font-medium text-[var(--text-primary)] hover:text-[var(--primary)] ${FOCUS_RING}`}
                    >
                      support@supportpro.com
                    </a>
                  </div>
                  <div>
                    <span className="block text-xs text-[var(--text-secondary)]">MS Team:</span>
                    <span className="font-medium text-[var(--text-primary)]">
                      support@supportpro.com{' '}
                      <span className="text-xs font-normal text-[var(--text-secondary)]">
                        [verify MS Team address with client]
                      </span>
                    </span>
                  </div>
                </div>

                <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6 space-y-2 text-sm">
                  <h3 className="text-base font-semibold text-[var(--text-primary)] flex items-center gap-2">
                    <MapPin size={16} className="text-[var(--primary)]" aria-hidden="true" />
                    <span>Postal Address</span>
                  </h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    1020 Milwaukee Ave, #245,
                    <br />
                    Deerfield, IL-60015
                    <br />
                    USA
                  </p>
                </div>
              </div>

              <div id="quote-form" className="lg:col-span-7 flex">
                <div className="w-full h-full rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6 flex flex-col">
                  <form noValidate onSubmit={handleQuoteSubmit} className="flex-1 flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="quote-full-name"
                          className="block text-sm font-medium text-[var(--text-primary)]"
                        >
                          Full name <span className="text-[var(--primary)]" aria-hidden="true">*</span>
                        </label>
                        <div className="relative">
                          <User
                            size={15}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
                            aria-hidden="true"
                          />
                          <input
                            id="quote-full-name"
                            required
                            value={fullName}
                            onChange={(e) => {
                              setFullName(e.target.value);
                              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                            }}
                            aria-invalid={Boolean(errors.fullName)}
                            aria-describedby={errors.fullName ? 'quote-full-name-error' : undefined}
                            placeholder="Jane Doe"
                            className={`h-11 w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--surface-2)] pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] ${FOCUS_RING}`}
                          />
                        </div>
                        {errors.fullName && (
                          <p id="quote-full-name-error" role="alert" className="text-xs text-[var(--primary)]">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="quote-work-email"
                          className="block text-sm font-medium text-[var(--text-primary)]"
                        >
                          Work email <span className="text-[var(--primary)]" aria-hidden="true">*</span>
                        </label>
                        <div className="relative">
                          <Mail
                            size={15}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
                            aria-hidden="true"
                          />
                          <input
                            id="quote-work-email"
                            required
                            type="email"
                            value={workEmail}
                            onChange={(e) => {
                              setWorkEmail(e.target.value);
                              if (errors.workEmail) setErrors((prev) => ({ ...prev, workEmail: undefined }));
                            }}
                            aria-invalid={Boolean(errors.workEmail)}
                            aria-describedby={errors.workEmail ? 'quote-work-email-error' : undefined}
                            placeholder="you@company.com"
                            className={`h-11 w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--surface-2)] pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] ${FOCUS_RING}`}
                          />
                        </div>
                        {errors.workEmail && (
                          <p id="quote-work-email-error" role="alert" className="text-xs text-[var(--primary)]">
                            {errors.workEmail}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5 flex-1 flex flex-col">
                      <label
                        htmlFor="quote-project-scope"
                        className="block text-sm font-medium text-[var(--text-primary)]"
                      >
                        Project scope and requirements{' '}
                        <span className="text-[var(--primary)]" aria-hidden="true">*</span>
                      </label>
                      <div className="relative flex-1 flex">
                        <FileText
                          size={15}
                          className="pointer-events-none absolute left-3.5 top-3.5 text-[var(--text-secondary)]"
                          aria-hidden="true"
                        />
                        <textarea
                          id="quote-project-scope"
                          required
                          rows={4}
                          value={projectScope}
                          onChange={(e) => {
                            setProjectScope(e.target.value);
                            if (errors.projectScope) setErrors((prev) => ({ ...prev, projectScope: undefined }));
                          }}
                          aria-invalid={Boolean(errors.projectScope)}
                          aria-describedby={errors.projectScope ? 'quote-project-scope-error' : undefined}
                          placeholder="Share your Azure subscriptions, VM count, and requirements"
                          className={`w-full flex-1 min-h-[112px] rounded-[12px] border border-[var(--border-strong)] bg-[var(--surface-2)] pl-10 pr-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] ${FOCUS_RING}`}
                        />
                      </div>
                      {errors.projectScope && (
                        <p id="quote-project-scope-error" role="alert" className="text-xs text-[var(--primary)]">
                          {errors.projectScope}
                        </p>
                      )}
                    </div>

                    <div className="pt-1">
                      <PrimaryButton type="submit">
                        <span>{formSent ? 'Request Received' : 'Request For Quote'}</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </PrimaryButton>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
