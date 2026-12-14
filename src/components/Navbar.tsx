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

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[var(--hairline)] bg-[var(--surface)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        {/* Brand Monogram */}
        <a
          href="#overview"
          className="group flex items-center gap-3 text-[var(--ink)] no-underline"
          aria-label="Michel Akl — Back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[var(--ink)] bg-[var(--ink)] font-mono text-xs font-semibold tracking-wider text-[var(--surface)] transition-colors duration-200 group-hover:bg-[var(--accent-slate)] group-hover:border-[var(--accent-slate)] group-hover:text-white">
            {PROFILE.monogram}
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight text-[var(--ink)]">
              {PROFILE.name}
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              B.E. EE · PMP®
            </span>
          </div>
        </a>

        {/* Desktop Anchor Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-3 py-2 text-xs font-medium tracking-wide transition-colors duration-150 ${
                  isActive
                    ? 'text-[var(--ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <span className="mr-1.5 font-mono text-[10px] opacity-60">
                  {item.index}
                </span>
                {item.label}
                <span
                  className={`absolute inset-x-3 -bottom-[17px] h-[2px] transition-opacity duration-200 ${
                    isActive
                      ? 'bg-[var(--ink)] opacity-100'
                      : 'bg-transparent opacity-0'
                  }`}
                />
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
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--hairline)] bg-transparent text-[var(--ink-secondary)] transition-colors duration-150 hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]"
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
            className="hidden cursor-pointer items-center gap-2 border border-[var(--hairline-strong)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--ink)] transition-colors duration-150 hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--surface)] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Download CV (PDF)</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--hairline)] text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--hairline)] bg-[var(--surface)] px-6 py-4 lg:hidden">
          <nav className="flex flex-col divide-y divide-[var(--hairline)]" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavClick}
                  className={`flex items-center justify-between py-3 text-sm transition-colors ${
                    isActive
                      ? 'font-semibold text-[var(--ink)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[var(--ink-muted)]">
                    {item.index}
                  </span>
                </a>
              );
            })}
          </nav>
          <div className="mt-4 border-t border-[var(--hairline)] pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDownloadPdf();
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-[var(--surface)] transition-colors hover:bg-[var(--accent-slate)] hover:border-[var(--accent-slate)]"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Download CV (PDF)</span>
            </button>
          </div>
        </div>
      )}

      {/* Smooth Scroll Progress Indicator */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[var(--accent-slate)] transition-[width] duration-75 ease-out dark:bg-[var(--accent)]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}
