import { ArrowUp, Printer } from 'lucide-react';
import { PROFILE } from '../data/resume';

interface FooterProps {
  onDownloadPdf: () => void;
}

export function Footer({ onDownloadPdf }: FooterProps) {
  return (
    <footer className="no-print bg-[var(--surface)]">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--hairline)] py-7 text-[12px] text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Copyright © 2026 {PROFILE.name}.</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline">
              {PROFILE.location} · {PROFILE.secondaryLocation}
            </span>
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onDownloadPdf}
              className="inline-flex cursor-pointer items-center gap-1.5 text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              <Printer className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Print / Save PDF</span>
            </button>

            <a
              href="#overview"
              className="inline-flex items-center gap-1 text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
