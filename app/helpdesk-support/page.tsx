'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronRight,
  Clock,
  FileText,
  Headphones,
  Home,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Timer,
  User,
} from 'lucide-react';
import { Nav } from '@/components/nav';
import { SiteFooter } from '@/components/footer';
import { PrimaryButton, SecondaryButton } from '@/components/ui/sp-button';
import imgHelpdeskHero from '@/assets/illustration/helpdesk-hero-3d.png';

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

const capabilities = [
  { label: '24/7/365 Ticket Coverage', icon: Headphones },
  { label: '30-Min Avg Response', icon: Clock },
  { label: '1-Hour Avg Resolution', icon: Timer },
  { label: 'Monthly Usage Reports', icon: BarChart3 },
];

const planFeatures = [
  'Support for any number of servers',
  'Support for any number of domains',
  '24 hours a day, seven days a week support',
  '30 minutes average response time',
  '1-hour average resolution time',
  'Support for pre-sales issues',
  'Rebooting by contacting the data center',
  'Monthly ticket usage reports',
];

const fixedPlans = [
  { id: 't50', subtitle: '50 tickets/month', price: 125 },
  { id: 't100', subtitle: '100 tickets/month', price: 200 },
  { id: 't200', subtitle: '200 tickets/month', price: 350 },
];

export default function HelpdeskSupportPage() {
  const [selectedPlan, setSelectedPlan] = useState<string>('t50');
  const [extraTickets, setExtraTickets] = useState<number>(201);

  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [projectScope, setProjectScope] = useState('');
  const [errors, setErrors] = useState<{
    fullName?: string;
    workEmail?: string;
    projectScope?: string;
  }>({});
  const [formSent, setFormSent] = useState(false);

  const customPrice = 350 + (extraTickets - 200) * 1.65;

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
                href="/dedicated-tech-support"
                className={`hover:text-[var(--primary)] transition-colors rounded ${FOCUS_RING}`}
              >
                Support model
              </Link>
              <ChevronRight size={13} aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--primary)]">
                Helpdesk Support
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h1
                  className="text-4xl sm:text-[44px] font-normal leading-[1.08] tracking-tight text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Helpdesk Support
                  <span className="text-[var(--primary)]">.</span>
                </h1>
                <p className="text-base leading-relaxed text-[var(--text-secondary)] max-w-[60ch]">
                  This is perfect for you if you have a small hosting operation with a low number
                  of technical support queries from your clients. It also works nicely if you just
                  want to take some time off from your routine of technical support. We will take
                  care of your hosting clients when you are not available.
                </p>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center">
                <img
                  src={getImageSrc(imgHelpdeskHero)}
                  alt="Helpdesk Support"
                  className="w-full max-w-[380px] h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Plan Features + 2x2 Capabilities */}
        <section
          id="services"
          className="py-14 lg:py-16 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <h2
                  className="text-[30px] sm:text-[32px] font-normal leading-[1.15] tracking-tight text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Plan Features
                  <span className="text-[var(--primary)]">:</span>
                </h2>
                <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                  {planFeatures.map((item) => (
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

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {capabilities.map((cap) => {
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

        {/* 3. Available Plans */}
        <section
          id="plans"
          className="py-14 lg:py-16 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div className="space-y-1">
                <h2
                  className="text-[30px] sm:text-[32px] font-normal leading-[1.15] tracking-tight text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Available Plans
                  <span className="text-[var(--primary)]">.</span>
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">Billed per month</p>
              </div>
              <a
                href="#quote-form"
                className={`text-sm font-semibold text-[var(--primary)] hover:underline underline-offset-4 ${FOCUS_RING}`}
              >
                Request a Quote.
              </a>
            </div>

            <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6 space-y-5">
              <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {fixedPlans.map((plan) => {
                  const isSelected = selectedPlan === plan.id;
                  return (
                    <div
                      key={plan.id}
                      className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          aria-label={`Select Monthly Ticket Support ${plan.subtitle}`}
                          onClick={() => setSelectedPlan(plan.id)}
                          className={`w-5 h-5 rounded flex items-center justify-center border transition-colors shrink-0 ${FOCUS_RING} ${
                            isSelected
                              ? 'bg-[var(--primary)] border-[var(--primary)] text-[var(--primary-foreground)]'
                              : 'border-[var(--border-strong)] bg-transparent'
                          }`}
                        >
                          {isSelected && <Check size={14} strokeWidth={3} aria-hidden="true" />}
                        </button>
                        <div>
                          <h3 className="text-base font-semibold text-[var(--text-primary)]">
                            Monthly Ticket Support
                          </h3>
                          <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                            {plan.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="text-right md:min-w-[160px] pl-8 md:pl-0">
                        <span className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                          ${plan.price.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* More than 200 tickets/month */}
                <div className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <button
                      type="button"
                      aria-pressed={selectedPlan === 'custom'}
                      aria-label="Select Monthly Ticket Support More than 200 tickets/month"
                      onClick={() => setSelectedPlan('custom')}
                      className={`w-5 h-5 rounded flex items-center justify-center border transition-colors shrink-0 ${FOCUS_RING} ${
                        selectedPlan === 'custom'
                          ? 'bg-[var(--primary)] border-[var(--primary)] text-[var(--primary-foreground)]'
                          : 'border-[var(--border-strong)] bg-transparent'
                      }`}
                    >
                      {selectedPlan === 'custom' && (
                        <Check size={14} strokeWidth={3} aria-hidden="true" />
                      )}
                    </button>
                    <div>
                      <h3 className="text-base font-semibold text-[var(--text-primary)]">
                        Monthly Ticket Support
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                        More than 200 tickets/month
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between lg:justify-end gap-6 sm:gap-8 pl-8 lg:pl-0">
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm text-[var(--text-secondary)] font-medium">
                        Tickets
                      </span>
                      <div className="inline-flex items-center rounded-[var(--radius-pill)] border border-[var(--border-strong)] bg-[var(--surface-2)] p-1">
                        <button
                          type="button"
                          onClick={() => setExtraTickets((prev) => Math.max(201, prev - 1))}
                          disabled={extraTickets <= 201}
                          aria-label="Decrease ticket count"
                          className={`w-7 h-7 rounded-[var(--radius-pill)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--surface-1)] disabled:opacity-30 transition-colors ${FOCUS_RING}`}
                        >
                          <Minus size={13} strokeWidth={2.5} aria-hidden="true" />
                        </button>
                        <span className="w-10 text-center text-sm font-semibold text-[var(--text-primary)] select-none">
                          {extraTickets}
                        </span>
                        <button
                          type="button"
                          onClick={() => setExtraTickets((prev) => Math.min(5000, prev + 1))}
                          aria-label="Increase ticket count"
                          className={`w-7 h-7 rounded-[var(--radius-pill)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--surface-1)] transition-colors ${FOCUS_RING}`}
                        >
                          <Plus size={13} strokeWidth={2.5} aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div className="text-right min-w-[160px]">
                      <span className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                        ${customPrice.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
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
                          placeholder="Share your monthly ticket volume and support requirements"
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
