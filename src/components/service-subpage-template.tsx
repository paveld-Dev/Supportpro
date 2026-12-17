'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Home,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
} from 'lucide-react';
import { Nav } from '@/components/nav';
import { SiteFooter } from '@/components/footer';
import { PrimaryButton, SecondaryButton } from '@/components/ui/sp-button';
import { ServiceSubpageShortTemplate } from '@/components/service-subpage-short-template';

const FOCUS_RING =
  'focus-visible:outline-[var(--focus-ring-width)] focus-visible:outline-solid focus-visible:outline-[var(--focus-ring-color)] focus-visible:outline-offset-[var(--focus-ring-offset)]';

export interface ServiceIncludedItem {
  title: string;
  detail?: string;
}

export interface ServiceProcessStep {
  step: string;
  detail: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceSubpageContent {
  slug: string;
  variant?: 'full' | 'short';
  breadcrumbParent?: { label: string; href: string };
  /** Sentence-case service name without trailing period */
  title: string;
  /** One-sentence summary */
  summary: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  /** Optional single-line offer note (used on Free Server Checkup) */
  offerLine?: string;
  hideHeroButtons?: boolean;
  illustration: unknown;
  illustrationAlt: string;
  /** Heading override for slot 2 (e.g. "Supported services" on vendor pages) */
  includedHeading?: string;
  included?: ServiceIncludedItem[];
  /** Heading override for slot 3 (e.g. "What we monitor and when" or "What happens next") */
  processHeading?: string;
  processSteps?: ServiceProcessStep[];
  /** Optional placeholder text rendered when processSteps are not supplied */
  processPlaceholder?: string;
  /** Optional standalone CTA rendered below processSteps (Free Server Checkup) */
  standaloneCta?: {
    label: string;
    href: string;
  };
  /** One billing line; no pricing on the subpage */
  plansBillingLine?: string;
  plansLinkLabel?: string;
  /** Optional interactive plan pricing row */
  planRow?: {
    title: string;
    subtitle: string;
    unitLabel: string;
    unitPrice: number;
    continueHref: string;
    addToCartHref: string;
  };
  faqs?: ServiceFaqItem[];
  contact: {
    heading: string;
    ctaLabel: string;
    ctaHref: string;
    phone?: string;
    email?: string;
    supportEmail?: string;
    address?: string;
  };
}

const getImageSrc = (img: unknown): string => {
  if (!img) return '';
  if (typeof img === 'string') return img;
  if (typeof img === 'object' && img !== null && 'src' in img) {
    return String((img as { src: string }).src);
  }
  return String(img);
};

function SectionHeading({ children }: { children: string }) {
  return (
    <h2
      className="text-[30px] sm:text-[32px] font-normal leading-[1.15] tracking-tight text-[var(--text-primary)]"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      {children}
      <span className="text-[var(--primary)]">.</span>
    </h2>
  );
}

export function ServiceSubpageTemplate({
  content,
}: {
  content: ServiceSubpageContent;
}) {
  const [planSelected, setPlanSelected] = useState(true);
  const [packCount, setPackCount] = useState(1);

  if (content.variant === 'short') {
    return <ServiceSubpageShortTemplate content={content} />;
  }

  const parentCrumb = content.breadcrumbParent || {
    label: 'Services',
    href: '/#services',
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
                href={parentCrumb.href}
                className={`hover:text-[var(--primary)] transition-colors rounded ${FOCUS_RING}`}
              >
                {parentCrumb.label}
              </Link>
              <ChevronRight size={13} aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--primary)]">
                {content.title}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h1
                  className="text-4xl sm:text-[44px] font-normal leading-[1.08] tracking-tight text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {content.title}
                  <span className="text-[var(--primary)]">.</span>
                </h1>
                <p className="text-base leading-relaxed text-[var(--text-secondary)] max-w-[60ch]">
                  {content.summary}
                </p>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center">
                <img
                  src={getImageSrc(content.illustration)}
                  alt={content.illustrationAlt}
                  className="w-full max-w-[380px] h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. What's included / Supported services */}
        {content.included && content.included.length > 0 && (
          <section className="py-14 lg:py-16 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]">
            <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8 space-y-6">
              <SectionHeading>
                {content.includedHeading || 'What is included'}
              </SectionHeading>
              <ol className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {content.included.map((item, idx) => (
                  <li
                    key={item.title}
                    className="py-4 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8"
                  >
                    <span className="font-mono text-xs tracking-wider text-[var(--primary)] shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6">
                      <h3
                        className={`${
                          item.detail ? 'md:col-span-4' : 'md:col-span-12'
                        } text-base font-semibold text-[var(--text-primary)]`}
                      >
                        {item.title}
                      </h3>
                      {item.detail && (
                        <p className="md:col-span-8 text-base text-[var(--text-secondary)] leading-relaxed">
                          {item.detail}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* 3. How we work / What we monitor and when */}
        {((content.processSteps && content.processSteps.length > 0) ||
          content.processPlaceholder) && (
          <section className="py-14 lg:py-16 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]">
            <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8 space-y-6">
              <SectionHeading>
                {content.processHeading || 'How we work'}
              </SectionHeading>
              {content.processSteps && content.processSteps.length > 0 ? (
                <ol className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                  {content.processSteps.map((item, idx) => (
                    <li
                      key={item.step}
                      className="py-4 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8"
                    >
                      <span className="font-mono text-xs tracking-wider text-[var(--primary)] shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6">
                        <h3 className="md:col-span-4 text-base font-semibold text-[var(--text-primary)]">
                          {item.step}
                        </h3>
                        <p className="md:col-span-8 text-base text-[var(--text-secondary)] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="text-base text-[var(--text-secondary)]">
                  {content.processPlaceholder}
                </p>
              )}
            </div>
          </section>
        )}

        {/* 4. Plans */}
        {content.plansBillingLine && (
          <section
            id="plans"
            className="py-14 lg:py-16 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]"
          >
            <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8 space-y-5">
              <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                  <SectionHeading>
                    {content.planRow ? 'Available Plans' : 'Plans and billing'}
                  </SectionHeading>
                  <p className="text-base text-[var(--text-secondary)] max-w-[60ch]">
                    {content.plansBillingLine}
                  </p>
                </div>
                <Link
                  href="/dedicated-tech-support"
                  className={`shrink-0 rounded-[var(--radius-pill)] ${FOCUS_RING}`}
                >
                  <SecondaryButton type="button">
                    <span>
                      {content.plansLinkLabel ||
                        'View Dedicated Tech Support plans'}
                    </span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </SecondaryButton>
                </Link>
              </div>

              {content.planRow && (
                <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
                    <div className="flex items-start gap-3.5">
                      <button
                        type="button"
                        aria-pressed={planSelected}
                        aria-label={`Select ${content.planRow.title}`}
                        onClick={() => setPlanSelected(!planSelected)}
                        className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border transition-colors ${FOCUS_RING} ${
                          planSelected
                            ? 'bg-[var(--primary)] border-[var(--primary)] text-[var(--primary-foreground)]'
                            : 'border-[var(--border-strong)] bg-[var(--surface-2)]'
                        }`}
                      >
                        {planSelected && (
                          <Check size={14} strokeWidth={3} aria-hidden="true" />
                        )}
                      </button>
                      <div>
                        <h3 className="text-base font-semibold text-[var(--text-primary)]">
                          {content.planRow.title}
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                          {content.planRow.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-6 sm:gap-8 pl-8 md:pl-0">
                      <div className="flex items-center gap-2.5">
                        <div className="inline-flex items-center rounded-[var(--radius-pill)] border border-[var(--border-strong)] bg-[var(--surface-2)] p-1">
                          <button
                            type="button"
                            onClick={() =>
                              setPackCount((prev) => Math.max(1, prev - 1))
                            }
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
                            onClick={() =>
                              setPackCount((prev) => Math.min(99, prev + 1))
                            }
                            aria-label="Increase quantity"
                            className={`w-7 h-7 rounded-[var(--radius-pill)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--surface-1)] transition-colors ${FOCUS_RING}`}
                          >
                            <Plus size={13} strokeWidth={2.5} aria-hidden="true" />
                          </button>
                        </div>
                        <span className="text-sm text-[var(--text-secondary)] font-medium">
                          {content.planRow.unitLabel}
                        </span>
                      </div>

                      <div className="text-right min-w-[84px]">
                        <span className="text-xl font-bold text-[var(--text-primary)]">
                          ${(content.planRow.unitPrice * packCount).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
                    <Link
                      href={content.planRow.continueHref}
                      className={`rounded-[var(--radius-pill)] ${FOCUS_RING}`}
                    >
                      <SecondaryButton type="button">
                        <span>Continue Shopping</span>
                      </SecondaryButton>
                    </Link>
                    <a
                      href={content.planRow.addToCartHref}
                      className={`rounded-[var(--radius-pill)] ${FOCUS_RING}`}
                    >
                      <PrimaryButton type="button">
                        <span>Add To Cart</span>
                      </PrimaryButton>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* 5. Contact band */}
        <section id="contact" className="py-14 lg:py-16 bg-[var(--bg-base)]">
          <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8">
            <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3">
                <SectionHeading>{content.contact.heading}</SectionHeading>
                <div className="flex flex-wrap items-center gap-6 pt-1 text-sm text-[var(--text-secondary)]">
                  {content.contact.phone && (
                    <a
                      href={`tel:${content.contact.phone.replace(/\D/g, '')}`}
                      className={`inline-flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--primary)] transition-colors rounded ${FOCUS_RING}`}
                    >
                      <Phone
                        size={15}
                        className="text-[var(--primary)]"
                        aria-hidden="true"
                      />
                      <span>{content.contact.phone}</span>
                    </a>
                  )}
                  {content.contact.email && (
                    <a
                      href={`mailto:${content.contact.email}`}
                      className={`inline-flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--primary)] transition-colors rounded ${FOCUS_RING}`}
                    >
                      <Mail
                        size={15}
                        className="text-[var(--primary)]"
                        aria-hidden="true"
                      />
                      <span>{content.contact.email}</span>
                    </a>
                  )}
                  {content.contact.supportEmail && (
                    <a
                      href={`mailto:${content.contact.supportEmail}`}
                      className={`inline-flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--primary)] transition-colors rounded ${FOCUS_RING}`}
                    >
                      <Mail
                        size={15}
                        className="text-[var(--primary)]"
                        aria-hidden="true"
                      />
                      <span>{content.contact.supportEmail}</span>
                    </a>
                  )}
                  {content.contact.address && (
                    <span className="inline-flex items-center gap-2 text-[var(--text-secondary)]">
                      <MapPin
                        size={15}
                        className="text-[var(--primary)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{content.contact.address}</span>
                    </span>
                  )}
                </div>
              </div>

              <a
                href={content.contact.ctaHref}
                className={`shrink-0 rounded-[var(--radius-pill)] ${FOCUS_RING}`}
              >
                <PrimaryButton type="button">
                  <span>{content.contact.ctaLabel}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </PrimaryButton>
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
