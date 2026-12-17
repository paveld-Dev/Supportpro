'use client';

import Link from 'next/link';
import logoWhite from '@/assets/SupportPRO-logo (1) 1.svg';

const getImageSrc = (img: any): string => {
  if (!img) return '';
  if (typeof img === 'string') return img;
  if (typeof img === 'object' && 'src' in img) return img.src;
  return String(img);
};

export function SiteFooter() {
  return (
    <footer className="relative z-10 bg-[#1A1A18] dark:bg-[#080808] text-white/80 px-5 md:px-6 lg:px-8 pt-10 sm:pt-16 lg:pt-24 pb-24 border-t border-white/10 dark:border-white/5">
      <div className="mx-auto max-w-[1152px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 sm:gap-10 text-xs">
        {/* Brand Column */}
        <div>
          <Link href="/" className="inline-block">
            <img
              src={getImageSrc(logoWhite)}
              alt="SupportPRO Logo"
              className="h-12 md:h-14 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Contact Us */}
        <div>
          <div className="font-medium text-[var(--primary)] mb-3 sm:mb-4 text-[13px]">Contact Us</div>
          <div className="space-y-2 text-white/70 dark:text-white/60">
            <div className="font-medium text-white/90">Sales and Support</div>
            <div>
              Phone:{' '}
              <a href="tel:18476076123" className="hover:text-[#FF8101] transition-colors">
                1-(847)-607-6123
              </a>
            </div>
            <div>
              Sales:{' '}
              <a href="mailto:sales@supportpro.com" className="hover:text-[#FF8101] transition-colors">
                sales@supportpro.com
              </a>
            </div>
            <div>
              Support:{' '}
              <a href="mailto:support@supportpro.com" className="hover:text-[#FF8101] transition-colors">
                support@supportpro.com
              </a>
            </div>
            <div>
              MS Team:{' '}
              <span className="text-white/80">support@supportpro.com</span>
            </div>
            <div className="pt-1">
              <div className="font-medium text-white/90">Postal Address</div>
              <div>1020 Milwaukee Ave, #245,</div>
              <div>Deerfield, IL-60015</div>
              <div>USA</div>
            </div>
          </div>
        </div>

        {/* Industry Solutions */}
        <div>
          <div className="font-medium text-[var(--primary)] mb-3 sm:mb-4 text-[13px]">Industry Solutions</div>
          <div className="space-y-2.5 text-white/70 dark:text-white/60">
            <div>Web Hosting Services</div>
            <div>Service Providers</div>
            <div>E-Commerce Companies</div>
            <div>Software Vendors</div>
            <div>Web Developers</div>
            <div>ISPs</div>
          </div>
        </div>

        {/* About Us */}
        <div>
          <div className="font-medium text-[var(--primary)] mb-3 sm:mb-4 text-[13px]">About Us</div>
          <div className="space-y-2.5 text-white/70 dark:text-white/60">
            <div>
              <a href="https://www.supportpro.com/aboutus.php" target="_blank" rel="noreferrer" className="hover:text-[#FF8101] transition-colors">
                Company
              </a>
            </div>
            <div>
              <a href="https://www.supportpro.com/blog/" target="_blank" rel="noreferrer" className="hover:text-[#FF8101] transition-colors">
                Technical Blog
              </a>
            </div>
            <div>
              <a href="https://www.supportpro.com/careers.php" target="_blank" rel="noreferrer" className="hover:text-[#FF8101] transition-colors">
                Careers
              </a>
            </div>
            <div>
              <Link href="/#faq" className="hover:text-[#FF8101] transition-colors">
                FAQ
              </Link>
            </div>
            <div>
              <a href="https://www.supportpro.com/affiliates.php" target="_blank" rel="noreferrer" className="hover:text-[#FF8101] transition-colors">
                Affiliates
              </a>
            </div>
            <div>
              <a href="https://www.supportpro.com/partners.php" target="_blank" rel="noreferrer" className="hover:text-[#FF8101] transition-colors">
                Partners
              </a>
            </div>
            <div>
              <a href="https://www.supportpro.com/sitemap.php" target="_blank" rel="noreferrer" className="hover:text-[#FF8101] transition-colors">
                Site Map
              </a>
            </div>
          </div>
        </div>

        {/* Popular Plans */}
        <div>
          <div className="font-medium text-[var(--primary)] mb-3 sm:mb-4 text-[13px]">Popular Plans</div>
          <div className="space-y-2.5 text-white/70 dark:text-white/60">
            <div>
              <Link href="/dedicated-team-support" className="hover:text-[#FF8101] transition-colors">
                Dedicated Team Support
              </Link>
            </div>
            <div>
              <a href="https://www.supportpro.com/helpdesk-support.php" target="_blank" rel="noreferrer" className="hover:text-[#FF8101] transition-colors">
                Helpdesk Support
              </a>
            </div>
            <div>
              <a href="https://www.supportpro.com/hourly-administration.php" target="_blank" rel="noreferrer" className="hover:text-[#FF8101] transition-colors">
                Hourly Administration
              </a>
            </div>
          </div>
        </div>

        {/* Legal */}
        <div>
          <div className="font-medium text-[var(--primary)] mb-3 sm:mb-4 text-[13px]">Legal</div>
          <div className="space-y-2.5 text-white/70 dark:text-white/60">
            <div>
              <a href="https://www.supportpro.com/privacy.php" target="_blank" rel="noreferrer" className="hover:text-[#FF8101] transition-colors">
                Privacy Statement
              </a>
            </div>
            <div>
              <a href="https://www.supportpro.com/terms.php" target="_blank" rel="noreferrer" className="hover:text-[#FF8101] transition-colors">
                Terms of Use
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1152px] mt-10 sm:mt-12 pt-6 border-t border-white/10 dark:border-white/5 text-white/40 dark:text-white/30 text-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div>© 2026 SupportPRO.com. All Rights Reserved</div>
      </div>
    </footer>
  );
}
