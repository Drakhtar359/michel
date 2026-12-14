import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/resume';
import { useInView } from '../hooks/useInView';

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

export function ContactSection({ onNotify }: ContactSectionProps) {
  const { ref, visible } = useInView(0.08);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    onNotify(`Copied ${PROFILE.email} to clipboard`);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete all required fields before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmitted(true);
    onNotify('Inquiry prepared — ready for direct email dispatch');
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Inquiry from ${name.trim() || 'Website Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  )}`;

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    setError(null);
  };

  return (
    <section
      id="contact"
      className="no-print scroll-mt-20 bg-[var(--surface-canvas)] py-20 lg:py-28"
    >
      <div ref={ref} className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Contact Block */}
          <div className={`reveal lg:col-span-5 ${visible ? 'is-visible' : ''}`}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--surface-card)] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              <span>05</span>
              <span className="h-1 w-1 rounded-full bg-[var(--ink-muted)]" />
              <span>Contact</span>
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-[2rem] sm:leading-[1.15]">
              Direct Contact &amp; Availability
            </h2>

            <p className="mt-4 text-sm leading-[1.75] text-[var(--ink-muted)]">
              Available for senior electrical engineering, project management,
              system integration, and technical delivery roles across Europe and
              international engagements.
            </p>

            {/* Elevated Contact Channels Card */}
            <div className="elevated-card mt-8 divide-y divide-[var(--hairline)] overflow-hidden rounded-2xl">
              {/* Email with Copy-to-Clipboard */}
              <div className="p-5">
                <div className="flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Direct Email</span>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="truncate font-mono text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent-slate)] dark:hover:text-slate-300"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy contact address to clipboard"
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-all duration-200 active:scale-95 ${
                      copied
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'border-[var(--hairline-strong)] bg-[var(--surface-canvas)] text-[var(--ink)] hover:border-[var(--ink)]/40 hover:bg-[var(--surface-subtle)]'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Location Indicator */}
              <div className="p-5">
                <div className="flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Location &amp; Mobility</span>
                </div>
                <p className="mt-2.5 text-sm font-medium leading-snug text-[var(--ink)]">
                  {PROFILE.locationFull}
                </p>
              </div>

              {/* LinkedIn */}
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                      <Linkedin className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Professional Network</span>
                    </div>
                    <p className="mt-1.5 truncate font-mono text-xs text-[var(--ink-secondary)]">
                      {PROFILE.linkedinHandle}
                    </p>
                  </div>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-canvas)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-all duration-200 hover:border-[var(--ink)]/40 hover:bg-[var(--surface-subtle)]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Modern Contact Form */}
          <div
            style={{ transitionDelay: '100ms' }}
            className={`reveal lg:col-span-7 ${visible ? 'is-visible' : ''}`}
          >
            <div className="elevated-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-5">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-[var(--ink)]">
                    Send a Message
                  </h3>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    For project leadership inquiries, engineering roles, or
                    advisory discussions.
                  </p>
                </div>
                <span className="hidden rounded-full border border-[var(--hairline)] bg-[var(--surface-canvas)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)] sm:inline">
                  Direct Inquiry
                </span>
              </div>

              {submitted ? (
                <div className="mt-6 space-y-5">
                  <div className="rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-canvas)] p-5">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--accent-slate)] dark:text-slate-300">
                      Status · Message Ready
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      Thank you,{' '}
                      <span className="font-semibold text-[var(--ink)]">
                        {name.trim()}
                      </span>
                      . Your inquiry is formatted and ready. Launch your email
                      client below to send directly to{' '}
                      <span className="font-mono text-xs text-[var(--ink)]">
                        {PROFILE.email}
                      </span>
                      , or copy the address on the left.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-medium text-[var(--accent-ink)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <Mail className="h-4 w-4" strokeWidth={1.75} />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="cursor-pointer rounded-full border border-[var(--hairline-strong)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-canvas)]"
                    >
                      Compose Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[var(--ink-secondary)]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="mt-2 w-full rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-canvas)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 transition-all duration-200 focus:border-[var(--accent-slate)] focus:bg-[var(--surface-card)] focus:ring-4 focus:ring-[var(--accent-soft)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[var(--ink-secondary)]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@organization.com"
                        className="mt-2 w-full rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-canvas)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 transition-all duration-200 focus:border-[var(--accent-slate)] focus:bg-[var(--surface-card)] focus:ring-4 focus:ring-[var(--accent-soft)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[var(--ink-secondary)]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Outline the role, project scope, or inquiry..."
                      className="mt-2 w-full resize-y rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-canvas)] px-4 py-3 text-sm leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 transition-all duration-200 focus:border-[var(--accent-slate)] focus:bg-[var(--surface-card)] focus:ring-4 focus:ring-[var(--accent-soft)] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-subtle)] px-4 py-2.5 text-xs font-medium text-[var(--ink)]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                      Response within 24–48 business hours.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-ink)] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
                    >
                      <span>Send Message</span>
                      <Send className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
