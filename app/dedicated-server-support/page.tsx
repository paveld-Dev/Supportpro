'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  Check,
  ChevronRight,
  FileText,
  Home,
  Layers,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Server,
  ShieldCheck,
  User,
} from 'lucide-react';
import { Nav } from '@/components/nav';
import { SiteFooter } from '@/components/footer';
import { PrimaryButton, SecondaryButton } from '@/components/ui/sp-button';
import imgServerHero from '@/assets/illustration/dedicated-server-hero-3d.png';
import imgServerMonitoring from '@/assets/illustration/cloud-monitoring.png';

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
  { label: '24/7/365 Level 3 Engineers', icon: ShieldCheck },
  { label: 'Linux & Windows Servers', icon: Server },
  { label: 'Proactive Health & Reboots', icon: Activity },
  { label: 'Weekly Audits & Reports', icon: Layers },
];

const planTasks = [
  'Installing software',
  'Upgrading software and applying patches',
  'Configuration changes',
  'Control panel upgrades',
  'Log files interpretation',
  'Installing/updating firewalls',
  'Installing secure (SSL) certificates',
  'Restarting services',
  'Rebooting by contacting the data center',
  'Monthly server reports',
  'DNS issues',
  'Backup configuration',
  'Kernel upgrades',
  'PHP Installation/configuration/upgrade',
  'Installation of other services',
  'Hardening and tuning of servers',
  'Security settings',
  'Server migration',
];

export default function DedicatedServerSupportPage() {
  const [adminSelected, setAdminSelected] = useState(true);
  const [adminCount, setAdminCount] = useState(1);
  const [secSelected, setSecSelected] = useState(false);
  const [secCount, setSecCount] = useState(1);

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
                Dedicated Server Support
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h1
                  className="text-4xl sm:text-[44px] font-normal leading-[1.08] tracking-tight text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Dedicated Server Support
                  <span className="text-[var(--primary)]">.</span>
                </h1>
                <p className="text-base leading-relaxed text-[var(--text-secondary)] max-w-[60ch]">
                  Nobody takes support and customer care more seriously than SupportPRO. We provide
                  support 24 hours a day, seven days a week, 365 days a year. What&apos;s more,
                  heroic support technicians are dedicated to taking ownership of your issue, no
                  matter what is causing it, and getting to the root of the problem often in 30
                  minutes, or less.
                </p>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center">
                <img
                  src={getImageSrc(imgServerHero)}
                  alt="Dedicated Server Support"
                  className="w-full max-w-[380px] h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Dedicated Server Support Services */}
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
                  Dedicated Server Support
                  <span className="text-[var(--primary)]">.</span>
                </h2>
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  Our Server Management Service helps you to take care of your servers with weekly
                  audits and server monitoring with support assistance. We provide support 24
                  hours a day, 7 days a week, 365 days a year through Live Chat and Emails with a
                  response time less than 30 minutes. Our highly skilled team will proactively
                  check your server health and take preventive actions.
                </p>
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  The Server Administration Plan is a proactive service which we provide for
                  companies and individuals who want their servers to be running around the clock
                  and always have peace of mind because whenever a downtime is detected, our
                  engineers quickly take the necessary steps to bring it online. If our efforts are
                  not productive, we would contact the data center directly and request a reboot.
                  All this is done before the company or the individual contacts us reporting the
                  downtime.
                </p>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  Under the Server Monitoring Plan, we monitor your servers 24/7 for uptime and
                  proactively reboot them if any downtime is detected. This plan starts at $20 per
                  server, with a minimum of five servers required.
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

        {/* 3. Moreover, under this plan we would take care of the following */}
        <section
          id="includes"
          className="py-14 lg:py-16 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <h2
                  className="text-[30px] sm:text-[32px] font-normal leading-[1.15] tracking-tight text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Moreover, under this plan we would take care of the following
                  <span className="text-[var(--primary)]">:</span>
                </h2>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                  {planTasks.map((item) => (
                    <li key={item} className="py-3 flex items-center gap-3">
                      <span
                        className="w-5 h-5 rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  We also check the server on a monthly basis to keep it secure, updated and
                  optimized. Also, weekly reports are sent to the server owner notifying them about
                  all the essential data about the server. Presently, we&apos;re offering a
                  discount of $10 for each additional server you bring in under this plan.
                </p>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center">
                <img
                  src={getImageSrc(imgServerMonitoring)}
                  alt="Dedicated Server monitoring and administration"
                  className="w-full max-w-[360px] h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Available Plans */}
        <section
          id="plans"
          className="py-14 lg:py-16 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2
                className="text-[30px] sm:text-[32px] font-normal leading-[1.15] tracking-tight text-[var(--text-primary)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Available Plans
                <span className="text-[var(--primary)]">.</span>
              </h2>
              <a
                href="#quote-form"
                className={`text-sm font-semibold text-[var(--primary)] hover:underline underline-offset-4 ${FOCUS_RING}`}
              >
                Request a Quote.
              </a>
            </div>

            <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6 divide-y divide-[var(--border-subtle)]">
              {/* Plan 1: Server Administration */}
              <div className="pb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <button
                    type="button"
                    aria-pressed={adminSelected}
                    aria-label="Select Server Administration plan"
                    onClick={() => setAdminSelected(!adminSelected)}
                    className={`w-5 h-5 rounded flex items-center justify-center border transition-colors shrink-0 ${FOCUS_RING} ${
                      adminSelected
                        ? 'bg-[var(--primary)] border-[var(--primary)] text-[var(--primary-foreground)]'
                        : 'border-[var(--border-strong)] bg-[var(--surface-2)]'
                    }`}
                  >
                    {adminSelected && <Check size={14} strokeWidth={3} aria-hidden="true" />}
                  </button>
                  <div className="w-10 h-10 rounded-[12px] bg-[var(--surface-2)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 text-[var(--primary)]">
                    <Server size={18} strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      Server Administration
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Shared server administration/month/server
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 sm:gap-8 pl-8 md:pl-0">
                  <div className="flex items-center gap-2.5">
                    <div className="inline-flex items-center rounded-[var(--radius-pill)] border border-[var(--border-strong)] bg-[var(--surface-2)] p-1">
                      <button
                        type="button"
                        onClick={() => setAdminCount((prev) => Math.max(1, prev - 1))}
                        disabled={adminCount <= 1}
                        aria-label="Decrease Server Administration quantity"
                        className={`w-7 h-7 rounded-[var(--radius-pill)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--surface-1)] disabled:opacity-30 transition-colors ${FOCUS_RING}`}
                      >
                        <Minus size={13} strokeWidth={2.5} aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold text-[var(--text-primary)] select-none">
                        {adminCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => setAdminCount((prev) => Math.min(99, prev + 1))}
                        aria-label="Increase Server Administration quantity"
                        className={`w-7 h-7 rounded-[var(--radius-pill)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--surface-1)] transition-colors ${FOCUS_RING}`}
                      >
                        <Plus size={13} strokeWidth={2.5} aria-hidden="true" />
                      </button>
                    </div>
                    <span className="text-sm text-[var(--text-secondary)] font-medium">
                      Servers*
                    </span>
                  </div>

                  <div className="text-right min-w-[84px]">
                    <span className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                      ${(100 * adminCount).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Plan 2: Server Security Administration */}
              <div className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <button
                    type="button"
                    aria-pressed={secSelected}
                    aria-label="Select Server Security Administration plan"
                    onClick={() => setSecSelected(!secSelected)}
                    className={`w-5 h-5 rounded flex items-center justify-center border transition-colors shrink-0 ${FOCUS_RING} ${
                      secSelected
                        ? 'bg-[var(--primary)] border-[var(--primary)] text-[var(--primary-foreground)]'
                        : 'border-[var(--border-strong)] bg-[var(--surface-2)]'
                    }`}
                  >
                    {secSelected && <Check size={14} strokeWidth={3} aria-hidden="true" />}
                  </button>
                  <div className="w-10 h-10 rounded-[12px] bg-[var(--surface-2)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 text-[var(--primary)]">
                    <ShieldCheck size={18} strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      Server Security Administration
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      One time server security administration per server
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 sm:gap-8 pl-8 md:pl-0">
                  <div className="flex items-center gap-2.5">
                    <div className="inline-flex items-center rounded-[var(--radius-pill)] border border-[var(--border-strong)] bg-[var(--surface-2)] p-1">
                      <button
                        type="button"
                        onClick={() => setSecCount((prev) => Math.max(1, prev - 1))}
                        disabled={secCount <= 1}
                        aria-label="Decrease Server Security quantity"
                        className={`w-7 h-7 rounded-[var(--radius-pill)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--surface-1)] disabled:opacity-30 transition-colors ${FOCUS_RING}`}
                      >
                        <Minus size={13} strokeWidth={2.5} aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold text-[var(--text-primary)] select-none">
                        {secCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSecCount((prev) => Math.min(99, prev + 1))}
                        aria-label="Increase Server Security quantity"
                        className={`w-7 h-7 rounded-[var(--radius-pill)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--surface-1)] transition-colors ${FOCUS_RING}`}
                      >
                        <Plus size={13} strokeWidth={2.5} aria-hidden="true" />
                      </button>
                    </div>
                    <span className="text-sm text-[var(--text-secondary)] font-medium">
                      Servers*
                    </span>
                  </div>

                  <div className="text-right min-w-[84px]">
                    <span className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                      ${(90 * secCount).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-5 flex flex-wrap items-center justify-end gap-3">
                <a href="#services" className={`rounded-[var(--radius-pill)] ${FOCUS_RING}`}>
                  <SecondaryButton type="button">
                    <span>Continue Shopping</span>
                  </SecondaryButton>
                </a>
                <a href="#contact" className={`rounded-[var(--radius-pill)] ${FOCUS_RING}`}>
                  <PrimaryButton type="button">
                    <span>Add To Cart</span>
                  </PrimaryButton>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Contact Us */}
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
                          placeholder="Share your server count, OS, and requirements"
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
