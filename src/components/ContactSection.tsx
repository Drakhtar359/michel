import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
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
    onNotify('Inquiry prepared and ready for direct email dispatch');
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
      className="no-print scroll-mt-12 bg-[var(--surface)] py-24 sm:py-28 lg:py-36"
    >
      <div ref={ref} className="mx-auto max-w-[1120px] px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-16">
          {/* Left Direct Editorial Contact Block */}
          <div className={`reveal lg:col-span-5 ${visible ? 'is-visible' : ''}`}>
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              06 · Contact
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-[var(--ink)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
              Let&apos;s work together.
            </h2>
            <p className="mt-5 text-base leading-[1.68] text-[var(--ink-muted)]">
              Available for senior electrical engineering, project management,
              complex system integration, and international delivery roles.
            </p>

            {/* Open Typographic Contact Channels */}
            <div className="mt-10 divide-y divide-[var(--hairline)] border-t border-[var(--hairline)]">
              <div className="py-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Direct Email
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-lg font-medium tracking-[-0.015em] text-[var(--ink)] transition-opacity hover:opacity-70"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy contact address to clipboard"
                    className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent-link)] transition-opacity hover:opacity-70"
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

              <div className="py-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Phone
                </p>
                <div className="mt-2.5 space-y-1.5 text-[15px]">
                  {PROFILE.phones.map((phone) => (
                    <div key={phone.code} className="flex items-baseline gap-3">
                      <span className="w-6 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                        {phone.code}
                      </span>
                      <a
                        href={phone.href}
                        className="font-mono text-[14.5px] font-medium tabular-nums text-[var(--ink-strong)] transition-opacity hover:opacity-70"
                      >
                        {phone.display}
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div className="py-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Locations
                </p>
                <div className="mt-2.5 space-y-1 text-[15px]">
                  <p className="font-medium text-[var(--ink-strong)]">
                    {PROFILE.location}
                  </p>
                  <p className="font-medium text-[var(--ink-strong)]">
                    {PROFILE.secondaryLocation}
                  </p>
                  <p className="pt-1 text-xs text-[var(--ink-muted)]">
                    {PROFILE.availability}
                  </p>
                </div>
              </div>

              <div className="py-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Network
                </p>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-2 inline-flex items-center gap-1 text-[15px] font-medium text-[var(--accent-link)] transition-opacity hover:opacity-75"
                >
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Right Open Minimalist Contact Form */}
          <div
            style={{ transitionDelay: '100ms' }}
            className={`reveal lg:col-span-7 lg:pt-10 ${
              visible ? 'is-visible' : ''
            }`}
          >
            {submitted ? (
              <div className="border-t border-[var(--hairline)] pt-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Message Ready
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-[var(--ink)]">
                  Thank you, {name.trim()}.
                </h3>
                <p className="mt-3 max-w-lg text-base leading-[1.68] text-[var(--ink-secondary)]">
                  Your message has been prepared. Open your email client below
                  to send directly to{' '}
                  <span className="font-mono text-sm text-[var(--ink)]">
                    {PROFILE.email}
                  </span>
                  .
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-ink)] transition-opacity hover:opacity-85"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.75} />
                    <span>Open in Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer text-sm font-medium text-[var(--accent-link)] transition-opacity hover:opacity-75"
                  >
                    Compose Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[var(--ink-muted)]"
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
                      placeholder="Your name"
                      className="mt-2 w-full rounded-xl border border-[var(--hairline)] bg-[var(--surface-input)] px-4 py-3.5 text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-muted)]/55 transition-colors duration-200 focus:border-[var(--ink)]/40 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[var(--ink-muted)]"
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
                      className="mt-2 w-full rounded-xl border border-[var(--hairline)] bg-[var(--surface-input)] px-4 py-3.5 text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-muted)]/55 transition-colors duration-200 focus:border-[var(--ink)]/40 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[var(--ink-muted)]"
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
                    placeholder="Share details regarding a role, project scope, or inquiry..."
                    className="mt-2 w-full resize-y rounded-xl border border-[var(--hairline)] bg-[var(--surface-input)] px-4 py-3.5 text-[15px] leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)]/55 transition-colors duration-200 focus:border-[var(--ink)]/40 focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[var(--ink)]">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="text-xs text-[var(--ink-muted)]">
                    Typical response within 24–48 business hours.
                  </span>
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] px-7 py-3 text-[14px] font-medium text-[var(--accent-ink)] transition-opacity duration-200 hover:opacity-85"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
