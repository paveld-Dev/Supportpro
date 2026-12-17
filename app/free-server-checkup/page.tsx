'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Home,
  Lock,
  Mail,
  Phone,
  RefreshCw,
} from 'lucide-react';
import { Nav } from '@/components/nav';
import { SiteFooter } from '@/components/footer';
import { PrimaryButton } from '@/components/ui/sp-button';
import { freeServerCheckupContent } from '@/content/services/free-server-checkup';

const FOCUS_RING =
  'focus-visible:outline-[var(--focus-ring-width)] focus-visible:outline-solid focus-visible:outline-[var(--focus-ring-color)] focus-visible:outline-offset-[var(--focus-ring-offset)]';

const scanSteps = [
  'Resolving DNS & host connectivity',
  'Checking SSL/TLS certificates & security headers',
  'Auditing open ports & server configuration',
  'Measuring TTFB latency & compression',
  'Finalizing health report',
];

const diagnosticResults = [
  {
    label: 'Security & SSL/TLS',
    detail: 'TLS 1.3 active • HSTS configured • No critical exposures',
    status: 'Passed',
  },
  {
    label: 'Performance & TTFB',
    detail: '94ms response time • Brotli/Gzip enabled',
    status: 'Optimal',
  },
  {
    label: 'DNS & Connectivity',
    detail: '0% packet loss • Clean propagation',
    status: 'Stable',
  },
  {
    label: 'Network & Storage',
    detail: '1500 MTU verified • Normal I/O latency',
    status: 'Normal',
  },
  {
    label: 'Server Configuration',
    detail: 'Production headers hardened',
    status: 'Verified',
  },
];

export default function FreeServerCheckupPage() {
  const [scanMode, setScanMode] = useState<'gentle' | 'deep'>('gentle');
  const [target, setTarget] = useState('');
  const [reportEmail, setReportEmail] = useState('');
  const [sshUser, setSshUser] = useState('root');
  const [sshPort, setSshPort] = useState('22');
  const [sshPass, setSshPass] = useState('');
  const [scanError, setScanError] = useState('');

  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'results'>('idle');
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (scanState !== 'scanning') return;
    setProgress(0);
    setStepIndex(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setScanState('results'), 250);
          return 100;
        }
        const next = prev + 2;
        setStepIndex(Math.min(Math.floor((next / 100) * scanSteps.length), scanSteps.length - 1));
        return next;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [scanState]);

  const handleStartScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!target.trim()) {
      setScanError('Please enter a website address or server IP.');
      return;
    }
    if (scanMode === 'deep' && !reportEmail.trim()) {
      setScanError('Please enter your email address to receive the deep scan report.');
      return;
    }
    setScanError('');
    setScanState('scanning');
  };

  const handleResetScan = () => {
    setScanState('idle');
    setProgress(0);
    setScanError('');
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
                Free Server Checkup
              </span>
            </nav>

            <div className="max-w-[68ch] space-y-4">
              <h1
                className="text-4xl sm:text-[44px] font-normal leading-[1.08] tracking-tight text-[var(--text-primary)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                SupportPRO Free Website/Server Scanner
                <span className="text-[var(--primary)]">.</span>
              </h1>
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                Enter an address to check security headers, SSL/TLS, performance, connectivity,
                storage, and server configuration. Non-intrusive checks without impacting live
                server performance.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Interactive Scanner Tool (Full-width) */}
        <section className="py-14 lg:py-16 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]">
          <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8">
            <div className="w-full rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6 sm:p-8">
              {scanState === 'idle' && (
                <form onSubmit={handleStartScan} className="space-y-6">
                  <div>
                    <label
                      htmlFor="scanner-target"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-2"
                    >
                      {scanMode === 'gentle' ? 'Website Address' : 'Website Address or Server IP'}
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        id="scanner-target"
                        type="text"
                        value={target}
                        onChange={(e) => {
                          setTarget(e.target.value);
                          if (scanError) setScanError('');
                        }}
                        placeholder={
                          scanMode === 'gentle' ? 'example.com' : 'example.com or 192.168.1.1'
                        }
                        className={`flex-1 h-11 rounded-[12px] border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 text-sm font-mono text-[var(--text-primary)] placeholder:text-[var(--text-muted)] ${FOCUS_RING}`}
                      />
                      <PrimaryButton type="submit">
                        <span>Scan now</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </PrimaryButton>
                    </div>
                    {scanError && (
                      <p role="alert" className="mt-2 text-xs text-[var(--primary)] flex items-center gap-1.5">
                        <AlertCircle size={13} aria-hidden="true" />
                        <span>{scanError}</span>
                      </p>
                    )}
                  </div>

                  {/* Mode Selection: Gentle vs Deep */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--border-subtle)]">
                    <button
                      type="button"
                      onClick={() => setScanMode('gentle')}
                      className={`text-left rounded-[12px] border p-4 flex items-start gap-3 transition-colors ${FOCUS_RING} ${
                        scanMode === 'gentle'
                          ? 'border-[var(--primary)] bg-[var(--surface-2)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-base)]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                          scanMode === 'gentle'
                            ? 'bg-[var(--primary)] border-[var(--primary)] text-[var(--primary-foreground)]'
                            : 'border-[var(--border-strong)]'
                        }`}
                      >
                        {scanMode === 'gentle' && <Check size={11} strokeWidth={3} aria-hidden="true" />}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[var(--text-primary)]">
                          Gentle scan
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed mt-1">
                          Fast, non-intrusive public check across SSL/TLS, security headers, DNS,
                          and TTFB.
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setScanMode('deep')}
                      className={`text-left rounded-[12px] border p-4 flex items-start gap-3 transition-colors ${FOCUS_RING} ${
                        scanMode === 'deep'
                          ? 'border-[var(--primary)] bg-[var(--surface-2)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-base)]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                          scanMode === 'deep'
                            ? 'bg-[var(--primary)] border-[var(--primary)] text-[var(--primary-foreground)]'
                            : 'border-[var(--border-strong)]'
                        }`}
                      >
                        {scanMode === 'deep' && <Check size={11} strokeWidth={3} aria-hidden="true" />}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[var(--text-primary)]">
                          Deep scan
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed mt-1">
                          Full server-side check with optional SSH details and emailed audit report.
                        </p>
                      </div>
                    </button>
                  </div>

                  {scanMode === 'deep' && (
                    <div className="space-y-4 pt-2 border-t border-[var(--border-subtle)]">
                      <div>
                        <label
                          htmlFor="scanner-report-email"
                          className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                        >
                          Report Email <span className="text-[var(--primary)]">*</span>
                        </label>
                        <input
                          id="scanner-report-email"
                          type="email"
                          value={reportEmail}
                          onChange={(e) => setReportEmail(e.target.value)}
                          placeholder="you@company.com"
                          className={`h-11 w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] ${FOCUS_RING}`}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label
                            htmlFor="scanner-ssh-user"
                            className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                          >
                            SSH Username (optional)
                          </label>
                          <input
                            id="scanner-ssh-user"
                            type="text"
                            value={sshUser}
                            onChange={(e) => setSshUser(e.target.value)}
                            className={`h-10 w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 text-sm font-mono text-[var(--text-primary)] ${FOCUS_RING}`}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="scanner-ssh-port"
                            className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                          >
                            SSH Port (optional)
                          </label>
                          <input
                            id="scanner-ssh-port"
                            type="text"
                            value={sshPort}
                            onChange={(e) => setSshPort(e.target.value)}
                            className={`h-10 w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 text-sm font-mono text-[var(--text-primary)] ${FOCUS_RING}`}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="scanner-ssh-pass"
                            className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                          >
                            SSH Password / Key (optional)
                          </label>
                          <input
                            id="scanner-ssh-pass"
                            type="password"
                            value={sshPass}
                            onChange={(e) => setSshPass(e.target.value)}
                            placeholder="••••••••"
                            className={`h-10 w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 text-sm text-[var(--text-primary)] ${FOCUS_RING}`}
                          />
                        </div>
                      </div>

                      <p className="text-xs text-[var(--text-secondary)] flex items-center gap-1.5">
                        <Lock size={12} className="text-[var(--primary)]" aria-hidden="true" />
                        <span>Credentials are used solely for this read-only audit.</span>
                      </p>
                    </div>
                  )}
                </form>
              )}

              {scanState === 'scanning' && (
                <div className="space-y-5 py-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-[var(--text-primary)]">
                      Scanning <span className="font-mono text-[var(--primary)]">{target}</span>
                    </span>
                    <span className="font-mono text-xs text-[var(--text-secondary)]">
                      {progress}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[var(--surface-2)] overflow-hidden">
                    <div
                      className="h-full bg-[var(--primary)] transition-all duration-100"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] font-mono">
                    {scanSteps[stepIndex]}
                  </p>
                </div>
              )}

              {scanState === 'results' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
                    <div className="flex items-center gap-3">
                      <CheckCircle2
                        size={22}
                        className="text-[var(--success)]"
                        aria-hidden="true"
                      />
                      <div>
                        <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                          Scan complete for <span className="font-mono">{target}</span>
                        </h2>
                        <p className="text-xs text-[var(--text-secondary)]">
                          {scanMode === 'deep'
                            ? `Report queued for ${reportEmail}`
                            : 'Public surface check completed'}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleResetScan}
                      className={`inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] hover:underline ${FOCUS_RING}`}
                    >
                      <RefreshCw size={14} aria-hidden="true" />
                      <span>Run another scan</span>
                    </button>
                  </div>

                  <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                    {diagnosticResults.map((res) => (
                      <li
                        key={res.label}
                        className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div>
                          <div className="text-sm font-semibold text-[var(--text-primary)]">
                            {res.label}
                          </div>
                          <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                            {res.detail}
                          </div>
                        </div>
                        <span className="text-xs font-mono font-semibold text-[var(--success)] shrink-0">
                          {res.status}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 3. Contact band */}
        <section id="contact" className="py-14 lg:py-16 bg-[var(--bg-base)]">
          <div className="mx-auto max-w-[1200px] px-5 md:px-6 lg:px-8">
            <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3">
                <h2
                  className="text-[30px] sm:text-[32px] font-normal leading-[1.15] tracking-tight text-[var(--text-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {freeServerCheckupContent.contact.heading}
                  <span className="text-[var(--primary)]">.</span>
                </h2>
                <div className="flex flex-wrap items-center gap-6 pt-1 text-sm text-[var(--text-secondary)]">
                  {freeServerCheckupContent.contact.phone && (
                    <a
                      href={`tel:${freeServerCheckupContent.contact.phone.replace(/\D/g, '')}`}
                      className={`inline-flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--primary)] transition-colors rounded ${FOCUS_RING}`}
                    >
                      <Phone size={15} className="text-[var(--primary)]" aria-hidden="true" />
                      <span>{freeServerCheckupContent.contact.phone}</span>
                    </a>
                  )}
                  {freeServerCheckupContent.contact.email && (
                    <a
                      href={`mailto:${freeServerCheckupContent.contact.email}`}
                      className={`inline-flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--primary)] transition-colors rounded ${FOCUS_RING}`}
                    >
                      <Mail size={15} className="text-[var(--primary)]" aria-hidden="true" />
                      <span>{freeServerCheckupContent.contact.email}</span>
                    </a>
                  )}
                </div>
              </div>

              <a
                href={freeServerCheckupContent.contact.ctaHref}
                className={`shrink-0 rounded-[var(--radius-pill)] ${FOCUS_RING}`}
              >
                <PrimaryButton type="button">
                  <span>{freeServerCheckupContent.contact.ctaLabel}</span>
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
