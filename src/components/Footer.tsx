import { ArrowUp, Printer } from 'lucide-react';
import { PROFILE } from '../data/resume';

interface FooterProps {
  onDownloadPdf: () => void;
}

export function Footer({ onDownloadPdf }: FooterProps) {
  return (
    <footer className="no-print border-t border-[var(--hairline)] bg-[var(--surface)]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--ink-muted)]">
          <span className="font-semibold text-[var(--ink)]">
            © 2026 {PROFILE.name}
          </span>
          <span aria-hidden="true">·</span>
          <span>Electrical Engineer &amp; PMP®</span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span className="hidden sm:inline">{PROFILE.location}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onDownloadPdf}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--surface-canvas)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-all duration-200 hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
          >
            <Printer className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Print / Save PDF</span>
          </button>

          <a
            href="#overview"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--hairline)] bg-[var(--surface-canvas)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-all duration-200 hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </footer>
  );
}
