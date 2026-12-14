'use client';

import Link from 'next/link';
import { ArrowRight, ChevronRight, Home, Mail, Phone } from 'lucide-react';
import { Nav } from '@/components/nav';
import { SiteFooter } from '@/components/footer';
import { PrimaryButton, SecondaryButton } from '@/components/ui/sp-button';
import type { ServiceSubpageContent } from '@/components/service-subpage-template';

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

/**
 * Short-variant template for Free Server Checkup and Dedicated Team.
 * Omitted slots are not rendered in the DOM.
 */
export function ServiceSubpageShortTemplate({
  content,
}: {
  content: ServiceSubpageContent;
}) {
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
                {content.offerLine && (
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    {content.offerLine}
                  </p>
                )}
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

        {/* Optional: What's included (Dedicated Team) */}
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
                      <h3 className="md:col-span-4 text-base font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="md:col-span-8 text-base text-[var(--text-secondary)] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* Optional: What happens next (Free Server Checkup: 3 steps + one CTA) */}
        {content.processSteps && content.processSteps.length > 0 && (
          <section className="py-14 lg:py-16 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]">
            <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8 space-y-6">
              <SectionHeading>
                {content.processHeading || 'What happens next'}
              </SectionHeading>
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

              {content.standaloneCta && (
                <div className="pt-2">
                  <a
                    href={content.standaloneCta.href}
                    className={`inline-block rounded-[var(--radius-pill)] ${FOCUS_RING}`}
                  >
                    <PrimaryButton type="button">
                      <span>{content.standaloneCta.label}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </PrimaryButton>
                  </a>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Optional: Plans link (Dedicated Team) */}
        {content.plansBillingLine && (
          <section
            id="plans"
            className="py-14 lg:py-16 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]"
          >
            <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8">
              <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                  <SectionHeading>Plans and billing</SectionHeading>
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
            </div>
          </section>
        )}

        {/* Contact band */}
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
