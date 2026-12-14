'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useTransform,
} from 'motion/react';
import { ChevronDown, ArrowRight, Menu, X } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { navGroups, directNavLink } from '@/data/navigation';
import { NavMegaMenu } from '@/components/nav-mega-menu';
import logoWhite from '@/assets/SupportPRO-logo (1) 1.svg';
import logoBlack from '@/assets/SupportPRO-logo black.svg';

export const navItems = navGroups;

const FOCUS_RING =
  'focus-visible:outline-[var(--focus-ring-width)] focus-visible:outline-solid focus-visible:outline-[var(--focus-ring-color)] focus-visible:outline-offset-[var(--focus-ring-offset)]';

const getImageSrc = (img: any): string => {
  if (!img) return '';
  if (typeof img === 'string') return img;
  if (typeof img === 'object' && 'src' in img) return img.src;
  return String(img);
};

export function Nav() {
  const { scrollY } = useScroll();
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const { theme, setTheme, mounted } = useTheme();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const pathname = usePathname() || '/';

  const navRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const isPast = latest > 500;
    if (isPast !== isScrolledPastHero) {
      setIsScrolledPastHero(isPast);
    }
  });

  // Close open desktop dropdown on Escape and return focus to its trigger
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (openMenu) {
          const trigger = triggerRefs.current[openMenu];
          setOpenMenu(null);
          trigger?.focus();
        } else if (mobileMenuOpen) {
          setMobileMenuOpen(false);
        }
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [openMenu, mobileMenuOpen]);

  const bg = useTransform(
    scrollY,
    [0, 200],
    ['rgba(17,17,17,0.88)', 'rgba(17,17,17,0.96)']
  );

  // In light mode, show the black SupportPRO emblem logo; in dark mode, show white logo.
  const isLogoBlack = mounted && theme === 'light';
  const currentLogo = isLogoBlack ? logoBlack : logoWhite;

  const isGroupActive = (groupId: string) => {
    const group = navGroups.find((g) => g.id === groupId);
    if (!group) return false;
    const matchInSections = group.sections.some((sec) =>
      sec.items.some((it) => it.href === pathname)
    );
    const matchFooter = group.footerStrip?.href === pathname;
    return matchInSections || matchFooter;
  };

  const isCaseStudiesActive = pathname.startsWith(directNavLink.href);

  return (
    <>
      {/* ── Main nav ── */}
      <nav
        ref={navRef}
        aria-label="Main navigation"
        className="fixed top-4 left-0 right-0 z-50 mx-auto flex max-w-[1152px] items-center justify-between px-5 md:px-6 lg:px-8"
        onMouseLeave={() => setOpenMenu(null)}
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center self-center shrink-0"
        >
          <Link
            href="/"
            className={`flex items-center gap-2 min-w-0 rounded-[var(--radius-pill)] ${FOCUS_RING}`}
          >
            <img
              src={getImageSrc(currentLogo)}
              alt="SupportPRO Logo"
              suppressHydrationWarning
              className="h-12 sm:h-14 md:h-16 w-auto object-contain transition-opacity duration-200 -translate-y-1 sm:-translate-y-1.5"
            />
          </Link>
        </motion.div>

        {/* Nav pill */}
        <motion.div
          style={{ backgroundColor: bg }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative flex items-center gap-1 rounded-[var(--radius-pill)] backdrop-blur-md px-2 py-1.5 text-sm text-[#F5F5F2] border border-white/10 shrink-0"
        >
          {/* Desktop mega-menu triggers (1024px+) */}
          {navGroups.map((group) => {
            const isOpen = openMenu === group.id;
            const isActive = isGroupActive(group.id);
            return (
              <div
                key={group.id}
                className="hidden lg:block relative"
                onMouseEnter={() => setOpenMenu(group.id)}
              >
                <button
                  ref={(el) => {
                    triggerRefs.current[group.id] = el;
                  }}
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  aria-controls={`nav-menu-${group.id}`}
                  onClick={() => setOpenMenu(isOpen ? null : group.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setOpenMenu(isOpen ? null : group.id);
                    }
                  }}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-[var(--radius-pill)] transition font-medium whitespace-nowrap ${FOCUS_RING} ${
                    isActive
                      ? 'text-[var(--primary)] bg-white/10'
                      : isOpen
                      ? 'text-white bg-white/10'
                      : 'text-[#F5F5F2] hover:bg-white/10'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    size={13}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <NavMegaMenu
                  group={group}
                  isOpen={isOpen}
                  pathname={pathname}
                  onClose={() => setOpenMenu(null)}
                />
              </div>
            );
          })}

          {/* 5th top-level item: Case studies */}
          <Link
            href={directNavLink.href}
            aria-current={isCaseStudiesActive ? 'page' : undefined}
            onClick={() => {
              setOpenMenu(null);
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new Event('case-studies:reset'));
              }
            }}
            className={`hidden lg:flex items-center px-3 py-1.5 rounded-[var(--radius-pill)] transition font-medium whitespace-nowrap ${FOCUS_RING} ${
              isCaseStudiesActive
                ? 'text-[var(--primary)] bg-white/10'
                : 'text-[#F5F5F2] hover:bg-white/10'
            }`}
          >
            {directNavLink.label}
          </Link>

          {/* Divider */}
          <span
            className="mx-1 h-4 w-px bg-white/20 hidden lg:block"
            aria-hidden="true"
          />

          {/* Login CTA */}
          <Link
            href="/clientlogin"
            className={`px-4 py-1.5 rounded-[var(--radius-pill)] bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-[var(--primary-foreground)] font-medium whitespace-nowrap transition-colors ${FOCUS_RING}`}
          >
            Login
          </Link>

          {/* Divider */}
          <span
            className="mx-1 h-4 w-px bg-white/20 hidden lg:block"
            aria-hidden="true"
          />

          {/* Theme toggle */}
          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle dark mode"
            suppressHydrationWarning
            className={`relative flex h-8 w-8 items-center justify-center rounded-[var(--radius-pill)] hover:bg-white/15 transition-all duration-200 text-[#F5F5F2] shrink-0 ${FOCUS_RING}`}
          >
            {mounted ? (
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.svg
                    key="sun"
                    initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                  </motion.svg>
                ) : (
                  <motion.svg
                    key="moon"
                    initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </motion.svg>
                )}
              </AnimatePresence>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            )}
          </button>

          {/* Mobile menu toggle (below 1024px) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
            aria-expanded={mobileMenuOpen}
            className={`lg:hidden relative flex h-8 w-8 items-center justify-center rounded-[var(--radius-pill)] hover:bg-white/15 transition-all duration-200 text-[#F5F5F2] shrink-0 ${FOCUS_RING}`}
          >
            {mobileMenuOpen ? (
              <X size={16} aria-hidden="true" />
            ) : (
              <Menu size={16} aria-hidden="true" />
            )}
          </button>
        </motion.div>
      </nav>

      {/* Mobile Accordion Menu (< 1024px) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[var(--bg-base)]/98 backdrop-blur-xl lg:hidden pt-24 px-5 pb-8 overflow-y-auto"
          >
            <div className="mx-auto max-w-[640px] flex flex-col gap-2">
              {navGroups.map((group) => {
                const isExpanded = openMobileGroup === group.id;
                const isActive = isGroupActive(group.id);
                return (
                  <div
                    key={group.id}
                    className="rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--surface-1)] overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setOpenMobileGroup(isExpanded ? null : group.id)
                      }
                      className={`w-full flex items-center justify-between px-4 py-3.5 text-left text-[15px] font-medium transition-colors ${FOCUS_RING} ${
                        isActive
                          ? 'text-[var(--primary)]'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className={`text-[var(--text-secondary)] transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--surface-2)]"
                        >
                          <div className="p-3 space-y-4">
                            {group.sections.map((sec) => (
                              <div key={sec.heading} className="space-y-1.5">
                                <p className="px-2 text-[11px] font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                                  {sec.heading}
                                </p>
                                {sec.items.map((it) => {
                                  const Icon = it.icon;
                                  const itemActive = pathname === it.href;
                                  return (
                                    <Link
                                      key={it.label}
                                      href={it.href}
                                      aria-current={itemActive ? 'page' : undefined}
                                      onClick={() => setMobileMenuOpen(false)}
                                      className={`flex items-start gap-3 px-2.5 py-2 rounded-xl transition-colors ${FOCUS_RING} ${
                                        itemActive
                                          ? 'bg-[var(--surface-1)] text-[var(--primary)]'
                                          : 'hover:bg-[var(--surface-1)]'
                                      }`}
                                    >
                                      <div className="mt-0.5 w-8 h-8 rounded-xl bg-[var(--surface-1)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 text-[var(--primary)]">
                                        <Icon
                                          size={16}
                                          strokeWidth={1.75}
                                          aria-hidden="true"
                                        />
                                      </div>
                                      <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-2">
                                          <span className="text-[14px] font-medium text-[var(--text-primary)]">
                                            {it.label}
                                          </span>
                                          {it.badge && (
                                            <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded-[var(--radius-pill)] bg-[var(--primary)]/15 text-[var(--primary)]">
                                              {it.badge}
                                            </span>
                                          )}
                                        </div>
                                        <p className="text-[12px] text-[var(--text-secondary)] leading-snug mt-0.5">
                                          {it.desc}
                                        </p>
                                      </div>
                                    </Link>
                                  );
                                })}
                              </div>
                            ))}

                            {(group.footerStrip || group.viewAllLink) && (
                              <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 px-2">
                                {group.footerStrip && (
                                  <Link
                                    href={group.footerStrip.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[var(--radius-pill)] bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-[var(--primary-foreground)] text-[12px] font-medium ${FOCUS_RING}`}
                                  >
                                    <span>{group.footerStrip.label}</span>
                                    <ArrowRight size={13} aria-hidden="true" />
                                  </Link>
                                )}
                                {group.viewAllLink && (
                                  <Link
                                    href={group.viewAllLink.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`inline-flex items-center gap-1 text-[12px] font-medium text-[var(--text-primary)] hover:text-[var(--primary)] ${FOCUS_RING}`}
                                  >
                                    <span>{group.viewAllLink.label}</span>
                                    <ArrowRight size={13} aria-hidden="true" />
                                  </Link>
                                )}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <Link
                href={directNavLink.href}
                aria-current={isCaseStudiesActive ? 'page' : undefined}
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (typeof window !== 'undefined') {
                    window.dispatchEvent(new Event('case-studies:reset'));
                  }
                }}
                className={`px-4 py-3.5 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--surface-1)] text-[15px] font-medium ${FOCUS_RING} ${
                  isCaseStudiesActive
                    ? 'text-[var(--primary)]'
                    : 'text-[var(--text-primary)]'
                }`}
              >
                {directNavLink.label}
              </Link>

              <div className="pt-3">
                <Link
                  href="/clientlogin"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block w-full py-3 rounded-[var(--radius-pill)] bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-[var(--primary-foreground)] text-center font-medium ${FOCUS_RING}`}
                >
                  Login
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
