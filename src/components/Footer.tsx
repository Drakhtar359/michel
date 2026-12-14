import { PROFILE } from '../data/resume';

export function Footer() {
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

          <p className="text-[12px] text-[var(--ink-muted)]">
            Built by{' '}
            <a
              href="https://mozuk.net"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#28ada4] transition-opacity hover:opacity-80"
            >
              Mozuk
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
