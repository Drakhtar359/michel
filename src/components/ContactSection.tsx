import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/resume';

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

export function ContactSection({ onNotify }: ContactSectionProps) {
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
      className="no-print scroll-mt-20 bg-[var(--surface-subtle)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Contact Block */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              SEC.05 // CONTACT
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-3xl">
              Direct Contact &amp; Availability
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
              Available for senior electrical engineering, project management,
              system integration, and technical delivery roles across Europe and
              international engagements.
            </p>

            {/* Structured Contact Channels */}
            <div className="mt-8 divide-y divide-[var(--hairline)] border border-[var(--hairline)] bg-[var(--surface)]">
              {/* Email with Copy-to-Clipboard */}
              <div className="p-5">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>DIRECT EMAIL</span>
                  </span>
                  <span>CLICK TO COPY</span>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="truncate font-mono text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent-slate)] dark:hover:text-[var(--accent)]"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address to clipboard"
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-[var(--hairline-strong)] bg-[var(--surface-subtle)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--ink)] transition-colors duration-150 hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--surface)]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={2} />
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
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>LOCATION &amp; MOBILITY</span>
                </div>
                <p className="mt-2.5 text-sm font-medium leading-snug text-[var(--ink)]">
                  {PROFILE.locationFull}
                </p>
              </div>

              {/* LinkedIn Link */}
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      PROFESSIONAL NETWORK
                    </p>
                    <p className="mt-1 font-mono text-xs text-[var(--ink-secondary)]">
                      {PROFILE.linkedinHandle}
                    </p>
                  </div>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[var(--hairline)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--ink)] transition-colors hover:border-[var(--ink)] hover:bg-[var(--surface-subtle)]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Minimal Contact Form */}
          <div className="lg:col-span-7">
            <div className="border border-[var(--hairline)] bg-[var(--surface)] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-4">
                <div>
                  <h3 className="text-base font-semibold tracking-tight text-[var(--ink)]">
                    Send a Message
                  </h3>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    For project leadership inquiries, engineering roles, or
                    advisory discussions.
                  </p>
                </div>
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] sm:inline">
                  FORM.01
                </span>
              </div>

              {submitted ? (
                <div className="mt-6 space-y-5">
                  <div className="border border-[var(--hairline-strong)] bg-[var(--surface-subtle)] p-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-slate)] dark:text-[var(--accent)]">
                      STATUS // MESSAGE READY
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      Thank you, <span className="font-medium text-[var(--ink)]">{name.trim()}</span>.
                      Your message has been formatted. Launch your email client
                      below to send directly to{' '}
                      <span className="font-mono text-xs text-[var(--ink)]">
                        {PROFILE.email}
                      </span>
                      , or copy the address on the left.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--surface)] transition-colors hover:border-[var(--accent-slate)] hover:bg-[var(--accent-slate)] hover:text-white"
                    >
                      <Mail className="h-4 w-4" strokeWidth={1.75} />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="cursor-pointer border border-[var(--hairline-strong)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)] hover:bg-[var(--surface-subtle)]"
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
                        className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]"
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
                        className="mt-2 w-full border border-[var(--hairline)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 transition-colors focus:border-[var(--ink)] focus:bg-[var(--surface)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]"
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
                        className="mt-2 w-full border border-[var(--hairline)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 transition-colors focus:border-[var(--ink)] focus:bg-[var(--surface)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]"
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
                      className="mt-2 w-full resize-y border border-[var(--hairline)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 transition-colors focus:border-[var(--ink)] focus:bg-[var(--surface)] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="border-l-2 border-[var(--accent-slate)] bg-[var(--surface-subtle)] px-3 py-2 font-mono text-xs text-[var(--ink)]"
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
                      className="inline-flex cursor-pointer items-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--surface)] transition-colors duration-150 hover:border-[var(--accent-slate)] hover:bg-[var(--accent-slate)] hover:text-white"
                    >
                      <span>Send Message</span>
                      <Send className="h-3.5 w-3.5" strokeWidth={1.75} />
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
