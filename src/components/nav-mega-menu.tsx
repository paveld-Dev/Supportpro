'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { NavGroup } from '@/data/navigation';

const FOCUS_RING =
  'focus-visible:outline-[var(--focus-ring-width)] focus-visible:outline-solid focus-visible:outline-[var(--focus-ring-color)] focus-visible:outline-offset-[var(--focus-ring-offset)]';

interface NavMegaMenuProps {
  group: NavGroup;
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
}

export function NavMegaMenu({
  group,
  isOpen,
  pathname,
  onClose,
}: NavMegaMenuProps) {
  const isTwoCol = group.sections.length > 1;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id={`nav-menu-${group.id}`}
          role="region"
          aria-label={group.label}
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.96 }}
          transition={{ type: 'spring', damping: 26, stiffness: 360 }}
          className={`absolute left-1/2 -translate-x-1/2 top-[calc(100%+12px)] ${
            isTwoCol ? 'w-[580px]' : 'w-[310px]'
          } rounded-[var(--radius-card-lg)] bg-[var(--surface-2)] border border-[var(--border-strong)] shadow-[0_24px_60px_rgba(0,0,0,0.28)] overflow-hidden z-50 text-[var(--text-primary)]`}
        >
          {/* Columns */}
          <div
            className={`grid gap-0 p-2 ${
              isTwoCol ? 'grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {group.sections.map((section, si) => (
              <div
                key={section.heading}
                className={`p-3 ${
                  si < group.sections.length - 1 && isTwoCol
                    ? 'border-r border-[var(--border-subtle)]'
                    : ''
                }`}
              >
                <p className="px-3 mb-2 text-[11px] font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                  {section.heading}
                </p>
                <div className="space-y-1">
                  {section.items.map((it) => {
                    const Icon = it.icon;
                    const isActive = pathname === it.href;
                    return (
                      <Link
                        key={it.label}
                        href={it.href}
                        onClick={onClose}
                        aria-current={isActive ? 'page' : undefined}
                        className={`group flex items-start gap-3 px-3 py-2.5 rounded-[var(--radius-card)] border transition-all duration-150 ${FOCUS_RING} ${
                          isActive
                            ? 'border-[var(--primary)] bg-[var(--surface-1)]'
                            : 'border-transparent hover:border-[var(--border-subtle)] hover:bg-[var(--surface-1)]'
                        }`}
                      >
                        <div
                          className={`mt-0.5 w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 transition-colors duration-150 ${
                            isActive
                              ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]'
                              : 'bg-[var(--surface-1)] border-[var(--border-subtle)] text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-[var(--primary-foreground)] group-hover:border-[var(--primary)]'
                          }`}
                        >
                          <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-[13px] font-semibold leading-snug transition-colors ${
                                isActive
                                  ? 'text-[var(--primary)]'
                                  : 'text-[var(--text-primary)] group-hover:text-[var(--primary)]'
                              }`}
                            >
                              {it.label}
                            </span>
                            {it.badge && (
                              <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded-[var(--radius-pill)] bg-[var(--primary)]/15 text-[var(--primary)]">
                                {it.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[12px] text-[var(--text-secondary)] leading-snug mt-0.5 line-clamp-2">
                            {it.desc}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Services footer strip + View all services */}
          {(group.footerStrip || group.viewAllLink) && (
            <div className="border-t border-[var(--border-subtle)] bg-[var(--surface-1)] px-5 py-3 flex items-center justify-between gap-4">
              {group.footerStrip && (
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-[13px] font-medium text-[var(--text-primary)] whitespace-nowrap">
                    {group.footerStrip.label}
                  </span>
                  <Link
                    href={group.footerStrip.href}
                    onClick={onClose}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[var(--radius-pill)] bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-[var(--primary-foreground)] text-[12px] font-medium whitespace-nowrap transition-colors ${FOCUS_RING}`}
                  >
                    <span>{group.footerStrip.buttonLabel}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              )}

              {group.viewAllLink && (
                <Link
                  href={group.viewAllLink.href}
                  onClick={onClose}
                  className={`inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--text-primary)] hover:text-[var(--primary)] whitespace-nowrap transition-colors ml-auto ${FOCUS_RING}`}
                >
                  <span>{group.viewAllLink.label}</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
