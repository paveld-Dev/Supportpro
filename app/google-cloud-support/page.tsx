'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Boxes,
  Check,
  ChevronRight,
  Cpu,
  FileText,
  HardDrive,
  Home,
  Layers,
  Mail,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import { Nav } from '@/components/nav';
import { SiteFooter } from '@/components/footer';
import { QuoteRequestForm } from '@/components/quote-request-form';
import { PrimaryButton, SecondaryButton } from '@/components/ui/sp-button';
import gcpHeroIllustration from '@/assets/illustration/google-cloud-hero.png';
import imgGcpServices from '@/assets/illustration/cloud-monitoring.png';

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

const gcpCoreProducts = [
  { label: 'Google Compute Engine', icon: Cpu },
  { label: 'Google App Engine', icon: Layers },
  { label: 'Google Cloud Storage', icon: HardDrive },
  { label: 'Google Container Engine', icon: Boxes },
];

const gcpSupportItems = [
  'Safe migrations to Google Compute Engine from any platform',
  '24/7 technical support from a certified team',
  '24/7 vigilant monitoring on all services and proactive response',
  'Setup private or hybrid cloud',
  'Performance optimization of server instances',
  'Utilization reviews to reduce monthly billing',
  'Secured and robust infrastructure management',
  'As needed services from your development/production staff',
  'Experts in creating a scalable infrastructure based on your budget and requirements',
];

export default function GoogleCloudSupportPage() {
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [projectScope, setProjectScope] = useState('');
  const [errors, setErrors] = useState<{
    fullName?: string;
    workEmail?: string;
    projectScope?: string;
  }>({});
  const [formSent, setFormSent] = useState(false);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!workEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) {
      nextErrors.workEmail = 'Please enter a valid work email address.';
    }
    if (!projectScope.trim()) {
      nextErrors.projectScope = 'Please describe your project scope and requirements.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setFormSent(true);
    }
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
                Services
              </Link>
              <ChevronRight size={13} aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--primary)]">
                Google Cloud Support
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h1
                  className="text-4xl sm:text-[44px] font-normal leading-[1.08] tracking-tight text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Google Cloud Support
                  <span className="text-[var(--primary)]">.</span>
                </h1>
                <p className="text-base leading-relaxed text-[var(--text-secondary)] max-w-[60ch]">
                  Google Cloud Platform is a suite of public cloud computing services offered by
                  Google. The cloud platform includes a range of hosted services for compute,
                  storage, and application development that run on Google&apos;s hardware. The new
                  platform services can be accessed by software developers, cloud administrators
                  and other enterprise IT professionals over the internet.
                </p>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center">
                <img
                  src={getImageSrc(gcpHeroIllustration)}
                  alt="Google Cloud Support"
                  className="w-full max-w-[380px] h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Google Cloud Support Services + 4 Core Products */}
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
                  Google Cloud Support Services
                  <span className="text-[var(--primary)]">.</span>
                </h2>
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  Google Cloud Platform is the fastest growing public Cloud Platform Service in the
                  world and is a suite of cloud computing services that run on the same
                  infrastructure that Google uses internally for its end-user products. We provide
                  unbiased support on best-fit cloud solutions to organizations around the globe by
                  consistently delivering high-quality expertise and end-to-end support. We can
                  ensure that our cloud experts can help you get the most out of the service by
                  providing the support on a range of choices and building and scaling the
                  Compute, Storage and Databases, Networking, Data Transfer, API Platform,
                  Management Tools, and Developer Tools.
                </p>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <p className="text-sm font-medium text-[var(--text-secondary)]">
                  Cloud Experts at SupportPRO are specialized on all Google core computing
                  products such as:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {gcpCoreProducts.map((prod) => {
                    const Icon = prod.icon;
                    return (
                      <div
                        key={prod.label}
                        className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-5 flex flex-col gap-3"
                      >
                        <Icon
                          size={20}
                          strokeWidth={1.6}
                          className="text-[var(--primary)]"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-semibold text-[var(--text-primary)] leading-snug">
                          {prod.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Explore your Google Cloud Support with Support PRO */}
        <section
          id="includes"
          className="py-14 lg:py-16 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h2
                    className="text-[30px] sm:text-[32px] font-normal leading-[1.15] tracking-tight text-[var(--text-primary)]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Explore your Google Cloud Support with Support PRO
                    <span className="text-[var(--primary)]">:</span>
                  </h2>
                  <a
                    href="#quote-form"
                    className={`text-sm font-semibold text-[var(--primary)] hover:underline underline-offset-4 ${FOCUS_RING}`}
                  >
                    Request a Quote.
                  </a>
                </div>

                <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                  {gcpSupportItems.map((item) => (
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

              <div className="lg:col-span-5 flex items-center justify-center">
                <img
                  src={getImageSrc(imgGcpServices)}
                  alt="Google Cloud Support Services"
                  className="w-full max-w-[360px] h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Contact Us */}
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
                  <QuoteRequestForm defaultService="Google Cloud Support" />
                </div>
              </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
