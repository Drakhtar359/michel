import { ArrowUp, Printer } from 'lucide-react';
import { PROFILE } from '../data/resume';

interface FooterProps {
  onDownloadPdf: () => void;
}

export function Footer({ onDownloadPdf }: FooterProps) {
  return (
    <footer className="no-print border-t border-[var(--hairline)] bg-[var(--surface)]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center lg:px-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[var(--ink-muted)]">
          <span className="font-medium text-[var(--ink)]">
            © 2026 {PROFILE.name}
          </span>
          <span aria-hidden="true">·</span>
          <span>Electrical Engineer &amp; PMP®</span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span className="hidden sm:inline">{PROFILE.location}</span>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onDownloadPdf}
            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
          >
            <Printer className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Print / Save PDF</span>
          </button>
          <span className="h-3 w-[1px] bg-[var(--hairline-strong)]" aria-hidden="true" />
          <a
            href="#overview"
            className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </footer>
  );
}
