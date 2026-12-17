'use client';

import React from 'react';
import { ArrowRight, type LucideIcon } from 'lucide-react';
import ParticleBadge from '@/components/MagicBadge';

interface SubpageFeatureCardProps {
  icon: LucideIcon;
  title: string;
  description?: string;
}

/**
 * Horizontal dark-surface feature/service card with orange icon, title/description,
 * right arrow, and warm orange hover glow — used across subpages.
 */
export function SubpageFeatureCard({
  icon: IconComp,
  title,
  description,
}: SubpageFeatureCardProps) {
  return (
    <ParticleBadge
      enableStars={true}
      clickEffect={true}
      particleCount={4}
      enableTilt={false}
      className="relative w-full h-full rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-[#141414] hover:border-[#FF8101]/65 hover:bg-gradient-to-br hover:from-[#FF8101]/10 hover:via-[#FF8101]/[0.03] hover:to-white dark:hover:from-[#FF8101]/20 dark:hover:via-[#FF8101]/[0.06] dark:hover:to-[#141414] p-5 flex items-center gap-4 transition-all duration-300 shadow-sm hover:shadow-lg group cursor-pointer !items-center !justify-between"
    >
      <div className="w-full flex items-center gap-4">
        <div className="w-11 h-11 rounded-xl bg-[#FF8101]/[0.06] dark:bg-white/[0.04] text-[#FF8101] flex items-center justify-center shrink-0 border border-[#FF8101]/15 dark:border-white/5 group-hover:border-[#FF8101]/40 transition-colors duration-300">
          <IconComp size={22} strokeWidth={1.5} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-[15px] font-semibold text-ink dark:text-white leading-snug tracking-tight group-hover:text-[#FF8101] transition-colors">
            {title}
          </h3>
          {description && (
            <p className="text-[12.5px] text-muted-foreground dark:text-white/55 leading-snug mt-1 line-clamp-2">
              {description}
            </p>
          )}
        </div>
        <ArrowRight
          size={15}
          className="text-[#FF8101] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </div>
    </ParticleBadge>
  );
}
