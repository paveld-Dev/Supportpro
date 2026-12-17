'use client';

import { useId, useState } from 'react';
import {
  ArrowRight,
  Building2,
  FileText,
  Globe,
  Mail,
  Phone,
  User,
} from 'lucide-react';
import { PrimaryButton } from '@/components/ui/sp-button';

const FOCUS_RING =
  'focus-visible:outline-[var(--focus-ring-width)] focus-visible:outline-solid focus-visible:outline-[var(--focus-ring-color)] focus-visible:outline-offset-[var(--focus-ring-offset)]';

export const QUOTE_SERVICES = [
  'Cloud Support',
  'Server Management',
  'Tech Support',
  'Emergency Support',
  'Cloud Management',
  'AWS Support',
  'Google Cloud Support',
  'Azure Support',
  'DevOps Support',
  'Node Management',
  'Dedicated Server Support',
  'Dedicated Tech Support',
  'Semi-Dedicated Tech Support',
  'Dedicated Team Support',
  'Helpdesk Support',
  'Live Chat Support',
  'Hourly Administration',
  'Server Migration',
  'Server Abuse Handling',
  'Hire a Developer',
  'Hire a Development Team',
  'New Package Installation',
  'Mail Related Issues',
  'Server Hardening',
  'Server Infra Setup',
  'Service Installation',
  'Service Tweaking',
  'SSL Related',
  'Vulnerability Check and Patching',
  'Website Issues',
  'Others',
] as const;

export interface QuoteRequestFormProps {
  defaultService?: string;
  showHeader?: boolean;
  submitLabel?: string;
  messagePlaceholder?: string;
}

export function QuoteRequestForm({
  defaultService = '',
  showHeader = true,
  submitLabel = 'Request to Quote',
  messagePlaceholder = 'How We Can Help?',
}: QuoteRequestFormProps) {
  const uid = useId();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [service, setService] = useState(defaultService);
  const [helpMessage, setHelpMessage] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    email?: string;
  }>({});
  const [formSent, setFormSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setFormSent(true);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="flex-1 flex flex-col gap-4">
      {showHeader && (
        <div className="space-y-1.5 pb-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">
              Request for Quote
            </h3>
            <span className="text-xs text-[var(--text-secondary)]">
              <span className="text-[var(--primary)]">*</span> indicates required field
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Request a Quote for technical support services from SupportPRO. (We will get back to you within 12 hours)
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor={`${uid}-name`}
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Name <span className="text-[var(--primary)]" aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <User
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
              aria-hidden="true"
            />
            <input
              id={`${uid}-name`}
              required
              suppressHydrationWarning
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${uid}-name-error` : undefined}
              placeholder="Name *"
              className={`h-11 w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--surface-2)] pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] ${FOCUS_RING}`}
            />
          </div>
          {errors.name && (
            <p id={`${uid}-name-error`} role="alert" className="text-xs text-[var(--primary)]">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor={`${uid}-company`}
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Company
          </label>
          <div className="relative">
            <Building2
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
              aria-hidden="true"
            />
            <input
              id={`${uid}-company`}
              suppressHydrationWarning
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company"
              className={`h-11 w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--surface-2)] pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] ${FOCUS_RING}`}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor={`${uid}-phone`}
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Phone <span className="text-[var(--primary)]" aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <Phone
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
              aria-hidden="true"
            />
            <input
              id={`${uid}-phone`}
              required
              type="tel"
              suppressHydrationWarning
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
              placeholder="Phone *"
              className={`h-11 w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--surface-2)] pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] ${FOCUS_RING}`}
            />
          </div>
          {errors.phone && (
            <p id={`${uid}-phone-error`} role="alert" className="text-xs text-[var(--primary)]">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor={`${uid}-email`}
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Email <span className="text-[var(--primary)]" aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <Mail
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
              aria-hidden="true"
            />
            <input
              id={`${uid}-email`}
              required
              type="email"
              suppressHydrationWarning
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${uid}-email-error` : undefined}
              placeholder="Email *"
              className={`h-11 w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--surface-2)] pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] ${FOCUS_RING}`}
            />
          </div>
          {errors.email && (
            <p id={`${uid}-email-error`} role="alert" className="text-xs text-[var(--primary)]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor={`${uid}-website`}
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Website
          </label>
          <div className="relative">
            <Globe
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
              aria-hidden="true"
            />
            <input
              id={`${uid}-website`}
              type="url"
              suppressHydrationWarning
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="Website"
              className={`h-11 w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--surface-2)] pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] ${FOCUS_RING}`}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor={`${uid}-service`}
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Service
          </label>
          <select
            id={`${uid}-service`}
            suppressHydrationWarning
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={`h-11 w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--surface-2)] px-3.5 text-sm text-[var(--text-primary)] ${FOCUS_RING}`}
          >
            <option value="">Choose any service</option>
            {QUOTE_SERVICES.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5 flex-1 flex flex-col">
        <label
          htmlFor={`${uid}-help`}
          className="block text-sm font-medium text-[var(--text-primary)]"
        >
          How We Can Help?
        </label>
        <div className="relative flex-1 flex">
          <FileText
            size={15}
            className="pointer-events-none absolute left-3.5 top-3.5 text-[var(--text-secondary)]"
            aria-hidden="true"
          />
          <textarea
            id={`${uid}-help`}
            rows={4}
            suppressHydrationWarning
            value={helpMessage}
            onChange={(e) => setHelpMessage(e.target.value)}
            placeholder={messagePlaceholder}
            className={`w-full flex-1 min-h-[112px] rounded-[12px] border border-[var(--border-strong)] bg-[var(--surface-2)] pl-10 pr-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] ${FOCUS_RING}`}
          />
        </div>
      </div>

      <div className="pt-1 flex items-center justify-between gap-4">
        <PrimaryButton type="submit" suppressHydrationWarning>
          <span>{formSent ? 'Request Received' : submitLabel}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </PrimaryButton>
        {formSent && (
          <p role="status" aria-live="polite" className="text-xs text-[var(--success)] font-medium">
            Thank you. We will get back to you within 12 hours.
          </p>
        )}
      </div>
    </form>
  );
}
