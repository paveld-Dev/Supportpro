'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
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
  Settings,
  ShieldCheck,
  User,
} from 'lucide-react';
import { Nav } from '@/components/nav';
import { SiteFooter } from '@/components/footer';
import { PrimaryButton, SecondaryButton } from '@/components/ui/sp-button';
import imgCloudHero from '@/assets/cloud-management-services.png';
import imgCloudMonitoring from '@/assets/illustration/cloud-monitoring.png';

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
  { label: 'Setup & Configuration', icon: Settings },
  { label: 'Performance Optimization', icon: BarChart3 },
  { label: 'Security & Compliance', icon: ShieldCheck },
  { label: 'Scaling & Ongoing Support', icon: Layers },
];

const solutionItems = [
  'Secured infrastructure setup',
  'Weekly server audit on all instances',
  '24/7/365 monitoring and worldwide technical support',
  'Explore and adopt new services from all new cloud provider',
  'Server and infrastructure scalability based on your pricing',
  'Free migration to new cloud infrastructure',
  'Certified cloud experts',
];

export default function CloudManagementPage() {
  const [planSelected, setPlanSelected] = useState(true);
  const [packCount, setPackCount] = useState(1);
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
                Cloud Management
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h1
                  className="text-4xl sm:text-[44px] font-normal leading-[1.08] tracking-tight text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Cloud Management
                  <span className="text-[var(--primary)]">.</span>
                </h1>
                <p className="text-base leading-relaxed text-[var(--text-secondary)] max-w-[60ch]">
                  SupportPRO Cloud Management Services help define, deploy, and leverage
                  simplified, automated cloud management systems across multiple platforms and
                  providers. We help our customers build cloud operations frameworks that provide
                  for the management of public, private, and hybrid cloud environments.
                </p>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center">
                <img
                  src={getImageSrc(imgCloudHero)}
                  alt="Cloud Management"
                  className="w-full max-w-[380px] h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Cloud Management Services (Balanced 2-column layout with 2x2 capability grid) */}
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
                  Cloud Management Services
                  <span className="text-[var(--primary)]">.</span>
                </h2>
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  Cloud Management Services is essential to protect cloud services from its
                  vulnerabilities. We monitor and maintain the cloud services to ensure high
                  uptime, security and speed. In case of any unscheduled downtime, the services
                  are restored within no time as we provide 24X7 support by employing the
                  best- certified system administrators.
                </p>
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  We also make sure that the cloud servers are updated with important security
                  patches and take care of optimizing your servers for the best possible
                  performance. You will get the optimized, secure and proactively monitored
                  services for server management, which deliver differentiated and incremental
                  value to your business.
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

        {/* 3. Our Cloud Management Includes */}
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
                  Our Cloud Management Includes
                  <span className="text-[var(--primary)]">.</span>
                </h2>

                <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                  {solutionItems.map((item) => (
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

                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  We only charge you based on the number of instances you have with your cloud
                  provider.
                </p>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center">
                <img
                  src={getImageSrc(imgCloudMonitoring)}
                  alt="Infrastructure monitoring server racks and performance dashboard"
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

            <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-3.5">
                  <button
                    type="button"
                    aria-pressed={planSelected}
                    aria-label="Select Cloud Management plan"
                    onClick={() => setPlanSelected(!planSelected)}
                    className={`w-5 h-5 rounded flex items-center justify-center border transition-colors shrink-0 ${FOCUS_RING} ${
                      planSelected
                        ? 'bg-[var(--primary)] border-[var(--primary)] text-[var(--primary-foreground)]'
                        : 'border-[var(--border-strong)] bg-[var(--surface-2)]'
                    }`}
                  >
                    {planSelected && <Check size={14} strokeWidth={3} aria-hidden="true" />}
                  </button>
                  <div className="w-10 h-10 rounded-[12px] bg-[var(--surface-2)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 text-[var(--primary)]">
                    <Layers size={18} strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      Cloud Management
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Cloud Management with $90/month
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 sm:gap-8 pl-8 md:pl-0">
                  <div className="flex items-center gap-2.5">
                    <div className="inline-flex items-center rounded-[var(--radius-pill)] border border-[var(--border-strong)] bg-[var(--surface-2)] p-1">
                      <button
                        type="button"
                        onClick={() => setPackCount((prev) => Math.max(1, prev - 1))}
                        disabled={packCount <= 1}
                        aria-label="Decrease quantity"
                        className={`w-7 h-7 rounded-[var(--radius-pill)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--surface-1)] disabled:opacity-30 transition-colors ${FOCUS_RING}`}
                      >
                        <Minus size={13} strokeWidth={2.5} aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold text-[var(--text-primary)] select-none">
                        {packCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPackCount((prev) => Math.min(99, prev + 1))}
                        aria-label="Increase quantity"
                        className={`w-7 h-7 rounded-[var(--radius-pill)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--surface-1)] transition-colors ${FOCUS_RING}`}
                      >
                        <Plus size={13} strokeWidth={2.5} aria-hidden="true" />
                      </button>
                    </div>
                    <span className="text-sm text-[var(--text-secondary)] font-medium">
                      Pack*
                    </span>
                  </div>

                  <div className="text-right min-w-[84px]">
                    <span className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                      ${(90 * packCount).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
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
                          placeholder="Share your cloud provider, instance count, and requirements"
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
