import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/resume';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onDownloadPdf: () => void;
  activeSection: string;
  scrollProgress: number;
}

export function Navbar({
  theme,
  onToggleTheme,
  onDownloadPdf,
  activeSection,
  scrollProgress,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <header
      className={`no-print sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[var(--hairline)] bg-[var(--surface-glass)] backdrop-blur-xl shadow-[var(--shadow-nav)]'
          : 'border-b border-transparent bg-[var(--surface)]/70 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        {/* Brand Monogram */}
        <a
          href="#overview"
          className="group flex items-center gap-3 text-[var(--ink)] no-underline"
          aria-label="Michel Akl — Back to top"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F172A] to-[#2C3E50] font-mono text-xs font-semibold tracking-wider text-white shadow-sm transition-transform duration-300 ease-out group-hover:scale-[1.04] dark:from-[#E2E8F0] dark:to-[#94A3B8] dark:text-[#090B0F]">
            {PROFILE.monogram}
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-[var(--font-display)] text-sm font-bold tracking-tight text-[var(--ink)]">
              {PROFILE.name}
            </span>
            <span className="mt-1 font-mono text-[10px] tracking-[0.08em] text-[var(--ink-muted)]">
              EE · PMP®
            </span>
          </div>
        </a>

        {/* Desktop Floating Pill Navigation */}
        <nav
          className="hidden items-center gap-1 rounded-full border border-[var(--hairline)] bg-[var(--surface-canvas)]/90 p-1 backdrop-blur-md lg:flex"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[var(--surface-card)] text-[var(--ink)] shadow-sm ring-1 ring-[var(--hairline)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--surface-card)] text-[var(--ink-secondary)] shadow-xs transition-all duration-200 hover:border-[var(--hairline-strong)] hover:text-[var(--ink)] active:scale-95"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Sun className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>

          <button
            type="button"
            onClick={onDownloadPdf}
            className="hidden cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[var(--accent-ink)] shadow-sm transition-all duration-200 hover:opacity-90 hover:shadow-md active:scale-[0.98] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={2} />
            <span>Download CV (PDF)</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--surface-card)] text-[var(--ink)] transition-all duration-200 hover:border-[var(--hairline-strong)] active:scale-95 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Drawer */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-out lg:hidden ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="mx-4 mb-4 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-card)] p-3 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                    isActive
                      ? 'bg-[var(--surface-subtle)] font-semibold text-[var(--ink)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-canvas)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                    {item.index}
                  </span>
                </a>
              );
            })}
          </nav>
          <div className="mt-3 border-t border-[var(--hairline)] pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDownloadPdf();
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-xs font-medium text-[var(--accent-ink)] transition-opacity hover:opacity-90"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Download CV (PDF)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Smooth Scroll Progress Indicator */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#2C3E50] via-[#0F172A] to-[#475569] transition-[width] duration-100 ease-out dark:from-[#64748B] dark:via-[#CBD5E1] dark:to-[#F8FAFC]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}
