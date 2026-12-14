import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/resume';
import { useInView } from '../hooks/useInView';

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

export function ContactSection({ onNotify }: ContactSectionProps) {
  const { ref, visible } = useInView(0.08);
  const [copied, setCopied] = useState(false);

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

  return (
    <section
      id="contact"
      className="no-print scroll-mt-12 bg-[var(--surface)] py-20 sm:py-24 lg:py-28"
    >
      <div ref={ref} className="mx-auto max-w-[1120px] px-6">
        {/* Editorial Header */}
        <div className={`reveal max-w-2xl ${visible ? 'is-visible' : ''}`}>
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            06 · Contact
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-[var(--ink)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
            Let&apos;s work together.
          </h2>
          <p className="mt-4 text-base leading-[1.68] text-[var(--ink-muted)] sm:text-[17px]">
            Available for senior electrical engineering, project management,
            complex system integration, and international delivery roles.
          </p>
        </div>

        {/* Open 4-Column Direct Contact Channels */}
        <div
          style={{ transitionDelay: '90ms' }}
          className={`reveal mt-12 grid grid-cols-1 gap-10 border-t border-[var(--hairline)] pt-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-8 lg:pt-12 ${
            visible ? 'is-visible' : ''
          }`}
        >
          {/* Direct Email */}
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Direct Email
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-3 block break-all text-[15.5px] font-medium tracking-[-0.01em] text-[var(--ink)] underline-offset-4 transition-opacity hover:underline hover:opacity-75"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy contact address to clipboard"
              className="mt-3 inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent-link)] transition-opacity hover:opacity-70"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          {/* Clickable Phone Numbers */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Phone
            </p>
            <div className="mt-3 space-y-2">
              {PROFILE.phones.map((phone) => (
                <div key={phone.code} className="flex items-baseline gap-2.5">
                  <span className="w-6 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                    {phone.code}
                  </span>
                  <a
                    href={phone.href}
                    className="font-mono text-[14.5px] font-medium tabular-nums text-[var(--ink)] underline-offset-4 transition-opacity hover:underline hover:opacity-75"
                  >
                    {phone.display}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Locations */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Locations
            </p>
            <div className="mt-3 space-y-1 text-[15px]">
              <p className="font-medium text-[var(--ink-strong)]">
                {PROFILE.location}
              </p>
              <p className="font-medium text-[var(--ink-strong)]">
                {PROFILE.secondaryLocation}
              </p>
              <p className="pt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                {PROFILE.availability}
              </p>
            </div>
          </div>

          {/* LinkedIn */}
          <div className="lg:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Network
            </p>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-3 inline-flex items-center gap-1 text-[15px] font-medium text-[var(--accent-link)] transition-opacity hover:opacity-75"
            >
              <span>LinkedIn</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
