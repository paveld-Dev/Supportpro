'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Check,
  ChevronRight,
  Clock,
  Code,
  Globe,
  Home,
  Layers,
  MapPin,
  Minus,
  Phone,
  Plus,
  Smartphone,
  UserCheck,
} from 'lucide-react';
import { Nav } from '@/components/nav';
import { SiteFooter } from '@/components/footer';
import { QuoteRequestForm } from '@/components/quote-request-form';
import { PrimaryButton, SecondaryButton } from '@/components/ui/sp-button';
import imgHireDeveloper from '@/assets/hire-a-developer-hero.png';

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

interface DevPlan {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  unitRate: number;
  minQty: number;
  maxQty: number;
  unitLabel: string;
}

const DEV_PLANS: DevPlan[] = [
  {
    id: 'hourly-programming',
    name: 'Hourly Programming Work',
    description: 'Minimum of 16 hours with additional programming work ($30/hr)',
    basePrice: 480,
    unitRate: 30,
    minQty: 16,
    maxQty: 300,
    unitLabel: 'Hours*',
  },
  {
    id: 'dedicated-programmer',
    name: 'Dedicated Programmer',
    description: 'Dedicated PHP, Angular, Node.js, React native, Meteor js, Android or IOS developers',
    basePrice: 2400,
    unitRate: 2400,
    minQty: 1,
    maxQty: 50,
    unitLabel: 'Developers*',
  },
  {
    id: 'senior-dedicated-programmer',
    name: 'Dedicated Programmer (Senior)',
    description: 'Senior dedicated PHP, Angular, Node.js, React native, Meteor js, Android or IOS developers',
    basePrice: 3400,
    unitRate: 3400,
    minQty: 1,
    maxQty: 50,
    unitLabel: 'Developers*',
  },
];

const serviceCapabilities = [
  { label: 'WHMCS & Billing Integrations', icon: Layers },
  { label: 'PHP, Node, Angular & React', icon: Code },
  { label: 'iOS & Android Mobile Apps', icon: Smartphone },
  { label: 'CMS, E-Commerce & Gateways', icon: Globe },
];

const developmentRequests = [
  'Billing system module creation and customization (E.g., WHMCS, HostBill, AutoHoster, etc.)',
  'Integration of billing systems with CMS websites (E.g., WHMCS with WordPress)',
  'CMS plugin creation (E.g., WordPress, Joomla, Drupal, etc.)',
  'Custom websites by using a CMS like Joomla, Drupal, WordPress, etc.',
  'Custom JavaScript, jQuery function development',
  'Payment gateway integration, like Authorize.net, PayPal, Stripe, etc.',
  'Custom website development using PHP frameworks like CakePHP, Laravel, YII, Zend, Angular, Node, React Native, etc.',
  'Native or hybrid mobile app development for iOS and Android platforms',
  'Social media website development featuring streaming media, community portal, etc.',
  'E-commerce software module development (E.g., Magento module creation)',
  'Browser plugin creation (E.g., Firefox, Google Chrome, etc.)',
];

export default function HireADeveloperPage() {
  const [selectedPlans, setSelectedPlans] = useState<Record<string, boolean>>({
    'hourly-programming': true,
  });
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'hourly-programming': 16,
    'dedicated-programmer': 1,
    'senior-dedicated-programmer': 1,
  });
  const [cartNotice, setCartNotice] = useState<string | null>(null);

  const togglePlan = (id: string) => {
    setSelectedPlans((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const updateQty = (plan: DevPlan, delta: number) => {
    setQuantities((prev) => {
      const current = prev[plan.id] ?? plan.minQty;
      const next = Math.min(plan.maxQty, Math.max(plan.minQty, current + delta));
      return { ...prev, [plan.id]: next };
    });
  };

  const handleAddToCart = () => {
    const chosen = DEV_PLANS.filter((p) => selectedPlans[p.id]);
    if (chosen.length === 0) {
      setCartNotice('Please select at least one plan to continue.');
      return;
    }
    const summary = chosen
      .map((p) => {
        const qty = quantities[p.id] ?? p.minQty;
        const unit = p.id === 'hourly-programming' ? 'hrs' : qty > 1 ? 'developers' : 'developer';
        return `${p.name} (${qty} ${unit})`;
      })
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
                Development
              </Link>
              <ChevronRight size={13} aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--primary)]">
                Hire a Developer
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h1
                  className="text-4xl sm:text-[44px] font-normal leading-[1.08] tracking-tight text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Hire a Developer
                  <span className="text-[var(--primary)]">.</span>
                </h1>
                <p className="text-base leading-relaxed text-[var(--text-secondary)] max-w-[60ch]">
                  Hire a Senior Software Developer to develop software for your company or for a
                  third party. Suited for small and medium scale non-IT companies for developing
                  their in-house technical requirements, or for entrepreneurs and individuals with
                  the passion for developing a software solution.
                </p>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center">
                <img
                  src={getImageSrc(imgHireDeveloper)}
                  alt="Hire a Senior Software Developer"
                  className="w-full max-w-[440px] h-auto object-contain rounded-[var(--radius-card)]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Custom Software & Configuration (Balanced 2-column layout with 2x2 capability grid) */}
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
                  Custom Software &amp; Integrations
                  <span className="text-[var(--primary)]">.</span>
                </h2>
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  A wide range of software, extending from individual website applications to
                  multi-system server software, may require custom configuration and development.
                </p>
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  Engage our developers on flexible hourly blocks starting at 16 hours, or bring
                  on a dedicated full-time developer aligned with your stack.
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

        {/* 3. Common Development Requests */}
        <section
          id="requests"
          className="py-14 lg:py-16 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8 space-y-6">
            <h2
              className="text-[30px] sm:text-[32px] font-normal leading-[1.15] tracking-tight text-[var(--text-primary)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Common Setup &amp; Development Requests
              <span className="text-[var(--primary)]">.</span>
            </h2>

            <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {developmentRequests.map((item) => (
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
                href="https://www.supportpro.com/requestquote.php?opt=hireadeveloper"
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
              {DEV_PLANS.map((plan) => {
                const isSelected = Boolean(selectedPlans[plan.id]);
                const count = quantities[plan.id] ?? plan.minQty;
                const total = (plan.basePrice + (count - plan.minQty) * plan.unitRate).toFixed(2);
                const PlanIcon = plan.id === 'hourly-programming' ? Clock : UserCheck;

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
                            onClick={() => updateQty(plan, -1)}
                            disabled={count <= plan.minQty}
                            aria-label={`Decrease quantity for ${plan.name}`}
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
                            onClick={() => updateQty(plan, 1)}
                            disabled={count >= plan.maxQty}
                            aria-label={`Increase quantity for ${plan.name}`}
                            className={`w-7 h-7 rounded-[var(--radius-pill)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--surface-1)] disabled:opacity-30 transition-colors ${FOCUS_RING}`}
                          >
                            <Plus size={13} strokeWidth={2.5} aria-hidden="true" />
                          </button>
                        </div>
                        <span className="text-sm text-[var(--text-secondary)] font-medium">
                          {plan.unitLabel}
                        </span>
                      </div>

                      <div className="text-right min-w-[96px]">
                        <span className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                          ${total}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="flex flex-wrap items-center justify-end gap-3">
                <a href="#requests" className={`rounded-[var(--radius-pill)] ${FOCUS_RING}`}>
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

        {/* 5. Request a Quote */}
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
                  <QuoteRequestForm defaultService="Hire a Developer" />
                </div>
              </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
