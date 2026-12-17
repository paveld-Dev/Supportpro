'use client';

import { QuoteRequestForm } from '@/components/quote-request-form';

export function InsidePageOrbital({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 280"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <ellipse
        cx="220"
        cy="140"
        rx="170"
        ry="95"
        transform="rotate(-18 220 140)"
        stroke="var(--primary)"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      <ellipse
        cx="230"
        cy="145"
        rx="125"
        ry="68"
        transform="rotate(14 230 145)"
        stroke="var(--primary)"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      <circle cx="118" cy="112" r="2.5" fill="var(--primary)" fillOpacity="0.65" />
      <circle cx="295" cy="88" r="2" fill="var(--primary)" fillOpacity="0.5" />
      <circle cx="245" cy="212" r="2" fill="var(--primary)" fillOpacity="0.45" />
    </svg>
  );
}

export function InsideSectionEyebrow({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2.5 mb-3">
      <span className="h-0.5 w-4 rounded-full bg-[var(--primary)]" aria-hidden="true" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
        {label}
      </span>
    </div>
  );
}

export function InsideContactPanel({
  heading = 'Request for Quote',
  description = 'Request a Quote for technical support services from SupportPRO. (We will get back to you within 12 hours)',
  submitLabel = 'Submit',
  defaultService = '',
}: {
  heading?: string;
  description?: string;
  submitLabel?: string;
  defaultService?: string;
}) {
  return (
    <section id="contact" className="py-14 sm:py-20 bg-[var(--bg-base)]">
      <div className="mx-auto max-w-[1152px] px-5 md:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[var(--radius-card-lg)] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6 sm:p-10 lg:p-12">
          <InsidePageOrbital className="absolute -bottom-14 -right-14 w-[280px] opacity-50" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 min-w-0 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Request a Quote
              </p>
              <h2
                className="text-[30px] sm:text-[36px] font-normal leading-[1.1] text-[var(--text-primary)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {heading}
              </h2>
              <div className="h-0.5 w-10 rounded-full bg-[var(--primary)]" aria-hidden="true" />
              <p className="pt-1 text-[14px] leading-[1.6] text-[var(--text-secondary)] max-w-[36ch]">
                {description}
              </p>
            </div>

            <div className="lg:col-span-7 min-w-0 lg:border-l lg:border-[var(--border-subtle)] lg:pl-10">
              <QuoteRequestForm
                defaultService={defaultService}
                showHeader={false}
                submitLabel={submitLabel}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
