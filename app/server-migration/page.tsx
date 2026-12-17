'use client';

import { useState } from 'react';
import Link from 'next/link';
import { QuoteRequestForm } from '@/components/quote-request-form';
import {
  Activity,
  ArrowRightLeft,
  Check,
  ChevronRight,
  Home,
  Layers,
  MapPin,
  Minus,
  Phone,
  Plus,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { Nav } from '@/components/nav';
import { SiteFooter } from '@/components/footer';
import { PrimaryButton, SecondaryButton } from '@/components/ui/sp-button';
import serverMigrationHero from '@/assets/server-migration-hero.png';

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
  price: number;
}

const MIGRATION_PLANS: PlanItem[] = [
  {
    id: 'basic-server-migration',
    name: 'Server Migration',
    description: 'Basic Server Migration (normally $100 up to 400 accounts)',
    price: 100,
  },
];

const serviceCapabilities = [
  { label: 'cPanel, Plesk, CWP & DirectAdmin', icon: Server },
  { label: 'Bare-Metal & Hacked Server Moves', icon: ArrowRightLeft },
  { label: 'Up to 400 Accounts Included', icon: Layers },
  { label: 'Optional Environment Setup (+$50)', icon: ShieldCheck },
];

const migrationNotes = [
  'Move server contents from one server to a new server and verify all sites and applications are up and running',
  'If you have a hacked server, we can safely migrate your contents to a clean server',
  'Normally $100 up to 400 accounts; rates may vary based on migration complexity',
  'An account can be a subdomain or main domain account; add-on domains and parked domains are not considered extra',
  'Optional new server environment setup matching the old server is available for an additional $50',
];

export default function ServerMigrationPage() {
  const [selectedPlans, setSelectedPlans] = useState<Record<string, boolean>>({
    'basic-server-migration': true,
  });
  const [serverCounts, setServerCounts] = useState<Record<string, number>>({
    'basic-server-migration': 1,
  });
  const [cartNotice, setCartNotice] = useState<string | null>(null);

  const togglePlan = (id: string) => {
    setSelectedPlans((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const updateServerCount = (id: string, delta: number) => {
    setServerCounts((prev) => {
      const current = prev[id] ?? 1;
      const next = Math.min(99, Math.max(1, current + delta));
      return { ...prev, [id]: next };
    });
  };

  const handleAddToCart = () => {
    const chosen = MIGRATION_PLANS.filter((p) => selectedPlans[p.id]);
    if (chosen.length === 0) {
      setCartNotice('Please select a migration plan to continue.');
      return;
    }
    const summary = chosen
      .map((p) => `${p.name} (${serverCounts[p.id] ?? 1} server${(serverCounts[p.id] ?? 1) > 1 ? 's' : ''})`)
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
                Server Migration
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h1
                  className="text-4xl sm:text-[44px] font-normal leading-[1.08] tracking-tight text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Server Migration
                  <span className="text-[var(--primary)]">.</span>
                </h1>
                <p className="text-base leading-relaxed text-[var(--text-secondary)] max-w-[60ch]">
                  Our certified technicians are experts in migrations across different control
                  panels such as cPanel, Plesk, CentOS Web Panel, DirectAdmin, and bare-metal
                  servers. We move your server contents from one server to another and make sure all
                  sites and applications are up and running.
                </p>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center">
                <img
                  src={getImageSrc(serverMigrationHero)}
                  alt="Server migration across cPanel, Plesk, CWP, DirectAdmin, and bare-metal servers"
                  className="w-full max-w-[440px] h-auto object-contain rounded-[var(--radius-card)]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Server Migration & Backup Restoration (Balanced 2-column layout with 2x2 capability grid) */}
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
                  Server Migration &amp; Backup Restoration
                  <span className="text-[var(--primary)]">.</span>
                </h2>
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  We move your server contents from one server to a new server and verify that all
                  sites and applications are up and running. Even if you have a hacked server, we
                  can migrate your clean contents to a new server.
                </p>
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  The cost of the service is normally $100 up to 400 accounts. If you need us to
                  set up the new server matching the same environment as the old server, it is
                  available for an additional $50.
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

        {/* 3. Account Rules & Migration Scope */}
        <section
          id="details"
          className="py-14 lg:py-16 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8 space-y-6">
            <h2
              className="text-[30px] sm:text-[32px] font-normal leading-[1.15] tracking-tight text-[var(--text-primary)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              What Our Migration Covers
              <span className="text-[var(--primary)]">.</span>
            </h2>

            <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {migrationNotes.map((item) => (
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
                href="https://www.supportpro.com/requestquote.php?opt=servermigration"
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
              {MIGRATION_PLANS.map((plan) => {
                const isSelected = Boolean(selectedPlans[plan.id]);
                const count = serverCounts[plan.id] ?? 1;
                const total = (plan.price * count).toFixed(2);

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
                        <Activity size={18} strokeWidth={1.75} aria-hidden="true" />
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
                            onClick={() => updateServerCount(plan.id, -1)}
                            disabled={count <= 1}
                            aria-label={`Decrease server count for ${plan.name}`}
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
                            onClick={() => updateServerCount(plan.id, 1)}
                            aria-label={`Increase server count for ${plan.name}`}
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
                          ${total}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="flex flex-wrap items-center justify-end gap-3">
                <a href="#details" className={`rounded-[var(--radius-pill)] ${FOCUS_RING}`}>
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

        {/* 5. Contact Us */}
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
                  <QuoteRequestForm defaultService="Server Migration" />
                </div>
              </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
