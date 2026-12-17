'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronRight,
  Home,
  Plus,
} from 'lucide-react';
import { Nav } from '@/components/nav';
import { SiteFooter } from '@/components/footer';
import { PrimaryButton } from '@/components/ui/sp-button';
import { CaseStudyDetail } from '@/components/case-study-detail';
import {
  CASE_STUDIES,
  CASE_STUDY_CATEGORIES,
  getCaseStudyBySlug,
  type CaseStudyCategory,
} from '@/data/case-studies';

const INITIAL_VISIBLE = 11;

const FOCUS_RING =
  'focus-visible:outline-[var(--focus-ring-width)] focus-visible:outline-solid focus-visible:outline-[var(--focus-ring-color)] focus-visible:outline-offset-[var(--focus-ring-offset)]';

export function ArmiaCaseStudiesIndex() {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<'All' | CaseStudyCategory>('All');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  const selectedStudy = selectedSlug ? getCaseStudyBySlug(selectedSlug) : undefined;

  useEffect(() => {
    const syncFromUrl = () => {
      const slug = new URLSearchParams(window.location.search).get('study');
      setSelectedSlug(slug && getCaseStudyBySlug(slug) ? slug : null);
    };
    const handleReset = () => {
      setSelectedSlug(null);
      if (window.location.search) {
        window.history.pushState({}, '', '/case-studies');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('case-studies:reset', handleReset);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('case-studies:reset', handleReset);
    };
  }, []);

  const openStudy = (slug: string) => {
    setSelectedSlug(slug);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', `/case-studies?study=${encodeURIComponent(slug)}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (selectedStudy) {
    return (
      <CaseStudyDetail
        study={selectedStudy}
        onBack={() => {
          setSelectedSlug(null);
          if (typeof window !== 'undefined') {
            window.history.pushState({}, '', '/case-studies');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        onSelectStudy={openStudy}
      />
    );
  }

  const filtered =
    activeCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.filterCategory === activeCategory);

  const visibleStudies = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleCategoryChange = (cat: 'All' | CaseStudyCategory) => {
    setActiveCategory(cat);
    setVisibleCount(INITIAL_VISIBLE);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] font-sans flex flex-col">
      <Nav />

      <main className="flex-1">
        {/* 1. Case Studies Header, Filter Chips & Grid */}
        <section className="pt-24 pb-14 lg:pt-28 lg:pb-16 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]">
          <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8">
            <div className="space-y-4 mb-8">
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
                <span aria-current="page" className="font-medium text-[var(--primary)]">
                  Case Studies
                </span>
              </nav>

              <h1
                className="text-4xl sm:text-[44px] font-normal leading-[1.08] tracking-tight text-[var(--text-primary)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Case Studies
                <span className="text-[var(--primary)]">.</span>
              </h1>
              <p className="text-base leading-relaxed text-[var(--text-secondary)] max-w-[60ch]">
                Platforms we have built and supported for clients across health, logistics,
                hospitality, e-commerce, and media.
              </p>
            </div>
            <div
              role="group"
              aria-label="Filter case studies by industry"
              className="flex flex-wrap gap-2 mb-8"
            >
              {CASE_STUDY_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`rounded-[var(--radius-pill)] px-4 py-2 text-[12px] sm:text-[13px] font-medium transition-colors border cursor-pointer ${FOCUS_RING} ${
                      isActive
                        ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]'
                        : 'bg-[var(--surface-1)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--primary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleStudies.map((item, idx) => {
                const isFeatured = idx === 0 && visibleStudies.length > 1;

                if (isFeatured) {
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => openStudy(item.slug)}
                      className={`group md:col-span-2 lg:col-span-2 text-left grid grid-cols-1 sm:grid-cols-12 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] overflow-hidden transition-colors hover:border-[var(--primary)] cursor-pointer ${FOCUS_RING}`}
                    >
                      <div className="sm:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-4">
                        <div className="space-y-2.5">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                            {item.industry}
                          </p>
                          <h2 className="text-[22px] sm:text-[26px] font-semibold leading-[1.2] tracking-[-0.01em] text-[var(--text-primary)] group-hover:text-[var(--primary)] transition-colors">
                            {item.cardTitle}
                          </h2>
                        </div>

                        <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--primary)] transition-colors">
                          <span>Read the case study</span>
                          <ArrowRight size={14} />
                        </span>
                      </div>

                      <div className="sm:col-span-7 relative min-h-[220px] sm:min-h-[270px] overflow-hidden bg-[var(--surface-2)]">
                        <img
                          src={item.imageSrc}
                          alt={item.imageAlt}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          className="hidden sm:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[var(--surface-1)] to-transparent"
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  );
                }

                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => openStudy(item.slug)}
                    className={`group text-left flex flex-col rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] overflow-hidden transition-colors hover:border-[var(--primary)] cursor-pointer ${FOCUS_RING}`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface-2)] shrink-0">
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[var(--surface-1)] to-transparent"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="w-full px-5 pb-5 pt-2 flex-1 flex flex-col justify-between gap-3">
                      <div className="flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)] mb-1 truncate">
                            {item.industry}
                          </p>
                          <h2 className="text-[17px] sm:text-[18px] font-semibold leading-[1.25] tracking-[-0.01em] text-[var(--text-primary)] group-hover:text-[var(--primary)] transition-colors line-clamp-2">
                            {item.cardTitle}
                          </h2>
                        </div>
                        <span
                          aria-hidden="true"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] transition-transform duration-200 group-hover:translate-x-0.5"
                        >
                          <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {hasMore && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 6)}
                  className={`inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--border-strong)] bg-[var(--surface-1)] px-6 py-2.5 text-[13px] font-medium text-[var(--text-primary)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors cursor-pointer ${FOCUS_RING}`}
                >
                  <span>Load more case studies</span>
                  <Plus size={14} />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 3. Request a Quote */}
        <section id="quick-inquiry" className="py-14 lg:py-16 bg-[var(--bg-base)]">
          <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8">
            <div className="rounded-[12px] border border-[var(--border-subtle)] border-t-2 border-t-[var(--primary)] bg-[var(--surface-1)] p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h2
                  className="text-[28px] sm:text-[32px] font-normal leading-[1.15] tracking-tight text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Request a Quote
                  <span className="text-[var(--primary)]">.</span>
                </h2>
                <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                  Request a Quote for technical support services from SupportPRO. (We will get back
                  to you within 12 hours)
                </p>
              </div>
              <PrimaryButton
                href="https://www.supportpro.com/requestquote.php"
                target="_blank"
                rel="noreferrer"
                className="shrink-0"
              >
                <span>Request to Quote</span>
                <ArrowRight size={15} aria-hidden="true" />
              </PrimaryButton>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
