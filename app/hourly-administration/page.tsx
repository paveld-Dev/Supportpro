'use client';

import { useState } from 'react';
import Link from 'next/link';
import { QuoteRequestForm } from '@/components/quote-request-form';
import {
  Activity,
  Check,
  ChevronRight,
  Clock,
  Home,
  MapPin,
  Minus,
  Phone,
  Plus,
  Server,
  ShieldAlert,
} from 'lucide-react';
import { Nav } from '@/components/nav';
import { SiteFooter } from '@/components/footer';
import { PrimaryButton, SecondaryButton } from '@/components/ui/sp-button';
import hourlyAdministrationHero from '@/assets/hourly-administration-hero.png';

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

interface PlanItem {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  hourlyRate: number;
  minHours: number;
  maxHours: number;
}

const HOURLY_PLANS: PlanItem[] = [
  {
    id: 'hourly-admin',
    name: 'Hourly Administration Work',
    description: 'Minimum of 2 hours with additional administration work ($30/hr)',
    basePrice: 60,
    hourlyRate: 30,
    minHours: 2,
    maxHours: 50,
  },
  {
    id: 'emergency-admin',
    name: 'Emergency Administration Work',
    description: 'Minimum of 2 hours with additional emergency administration work ($50/hr)',
    basePrice: 100,
    hourlyRate: 50,
    minHours: 2,
    maxHours: 50,
  },
];

const serviceCapabilities = [
  { label: 'Software Setup & Testing', icon: Server },
  { label: '24/7/365 Expert Technicians', icon: Clock },
  { label: 'Flexible Hourly Blocks', icon: Activity },
  { label: 'Emergency Recovery Support', icon: ShieldAlert },
];

export default function HourlyAdministrationPage() {
  const [selectedPlans, setSelectedPlans] = useState<Record<string, boolean>>({
    'hourly-admin': true,
  });
  const [hourCounts, setHourCounts] = useState<Record<string, number>>({
    'hourly-admin': 2,
    'emergency-admin': 2,
  });
  const [cartNotice, setCartNotice] = useState<string | null>(null);

  const togglePlan = (id: string) => {
    setSelectedPlans((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const updateHourCount = (plan: PlanItem, delta: number) => {
    setHourCounts((prev) => {
      const current = prev[plan.id] ?? plan.minHours;
      const next = Math.min(plan.maxHours, Math.max(plan.minHours, current + delta));
      return { ...prev, [plan.id]: next };
    });
  };

  const handleAddToCart = () => {
    const chosen = HOURLY_PLANS.filter((p) => selectedPlans[p.id]);
    if (chosen.length === 0) {
      setCartNotice('Please select at least one plan to continue.');
      return;
    }
    const summary = chosen
      .map((p) => `${p.name} (${hourCounts[p.id] ?? p.minHours} hrs)`)
      .join(', ');
    setCartNotice(`${summary} added to cart.`);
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
                Products
              </Link>
              <ChevronRight size={13} aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--primary)]">
                Hourly Administration
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h1
                  className="text-4xl sm:text-[44px] font-normal leading-[1.08] tracking-tight text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Hourly Administration
                  <span className="text-[var(--primary)]">.</span>
                </h1>
                <p className="text-base leading-relaxed text-[var(--text-secondary)] max-w-[60ch]">
                  No matter which software you have, we take the utmost care to install any
                  software over any infrastructure. Our star-studded team will configure, install,
                  and test the software before handing it over to you.
                </p>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center">
                <img
                  src={getImageSrc(hourlyAdministrationHero)}
                  alt="Hourly software installation and server administration"
                  className="w-full max-w-[440px] h-auto object-contain rounded-[var(--radius-card)]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Software Installation & Hourly Work (Balanced 2-column layout with 2x2 capability grid) */}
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
                  Software Installation &amp; Hourly Work
                  <span className="text-[var(--primary)]">.</span>
                </h2>
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  Experience the power of hundreds of technicians, staffed 24 hours a day, seven
                  days a week, 365 days a year. We&apos;ve assembled specialized teams of experts
                  to support your hosting environment and infrastructure.
                </p>
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  Whether you need scheduled software installation, configuration changes, or
                  urgent emergency server administration, our engineers handle every task with a
                  transparent 2-hour minimum block.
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

        {/* 3. Available Plans */}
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
                href="https://www.supportpro.com/requestquote.php?opt=hourlyadministration"
                target="_blank"
                rel="noreferrer"
                className={`text-sm font-semibold text-[var(--primary)] hover:underline underline-offset-4 ${FOCUS_RING}`}
              >
                Are You Looking For A Custom Plan? Request a Quote.
              </a>
            </div>

            {cartNotice && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-[12px] border border-[var(--success)] bg-[var(--surface-1)] px-4 py-3 text-sm text-[var(--success)] flex items-center justify-between gap-4"
              >
                <span>{cartNotice}</span>
                <a
                  href="#quote-form"
                  className="text-xs font-semibold text-[var(--primary)] hover:underline shrink-0"
                >
                  Proceed to quote
                </a>
              </div>
            )}

            <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6 space-y-5">
              {HOURLY_PLANS.map((plan) => {
                const isSelected = Boolean(selectedPlans[plan.id]);
                const count = hourCounts[plan.id] ?? plan.minHours;
                const total = (plan.basePrice + (count - plan.minHours) * plan.hourlyRate).toFixed(2);
                const PlanIcon = plan.id === 'emergency-admin' ? ShieldAlert : Clock;

                return (
                  <div
                    key={plan.id}
                    className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]"
                  >
                    <div className="flex items-center gap-3.5">
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        aria-label={`Select ${plan.name}`}
                        suppressHydrationWarning
                        onClick={() => togglePlan(plan.id)}
                        className={`w-5 h-5 rounded flex items-center justify-center border transition-colors shrink-0 ${FOCUS_RING} ${
                          isSelected
                            ? 'bg-[var(--primary)] border-[var(--primary)] text-[var(--primary-foreground)]'
                            : 'border-[var(--border-strong)] bg-[var(--surface-2)]'
                        }`}
                      >
                        {isSelected && <Check size={14} strokeWidth={3} aria-hidden="true" />}
                      </button>
                      <div className="w-10 h-10 rounded-[12px] bg-[var(--surface-2)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 text-[var(--primary)]">
                        <PlanIcon size={18} strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-[var(--text-primary)]">
                          {plan.name}
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)]">
                          {plan.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-6 sm:gap-8 pl-8 md:pl-0">
                      <div className="flex items-center gap-2.5">
                        <div className="inline-flex items-center rounded-[var(--radius-pill)] border border-[var(--border-strong)] bg-[var(--surface-2)] p-1">
                          <button
                            type="button"
                            suppressHydrationWarning
                            onClick={() => updateHourCount(plan, -1)}
                            disabled={count <= plan.minHours}
                            aria-label={`Decrease hours for ${plan.name}`}
                            className={`w-7 h-7 rounded-[var(--radius-pill)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--surface-1)] disabled:opacity-30 transition-colors ${FOCUS_RING}`}
                          >
                            <Minus size={13} strokeWidth={2.5} aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold text-[var(--text-primary)] select-none">
                            {count}
                          </span>
                          <button
                            type="button"
                            suppressHydrationWarning
                            onClick={() => updateHourCount(plan, 1)}
                            disabled={count >= plan.maxHours}
                            aria-label={`Increase hours for ${plan.name}`}
                            className={`w-7 h-7 rounded-[var(--radius-pill)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--surface-1)] disabled:opacity-30 transition-colors ${FOCUS_RING}`}
                          >
                            <Plus size={13} strokeWidth={2.5} aria-hidden="true" />
                          </button>
                        </div>
                        <span className="text-sm text-[var(--text-secondary)] font-medium">
                          Hours*
                        </span>
                      </div>

                      <div className="text-right min-w-[84px]">
                        <span className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                          ${total}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="flex flex-wrap items-center justify-end gap-3">
                <a href="#services" className={`rounded-[var(--radius-pill)] ${FOCUS_RING}`}>
                  <SecondaryButton type="button">
                    <span>Continue Shopping</span>
                  </SecondaryButton>
                </a>
                <PrimaryButton
                  type="button"
                  suppressHydrationWarning
                  onClick={handleAddToCart}
                >
                  <span>Add To Cart</span>
                </PrimaryButton>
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
                  <QuoteRequestForm defaultService="Hourly Administration" />
                </div>
              </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
