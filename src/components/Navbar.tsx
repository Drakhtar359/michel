import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/resume';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  activeSection: string;
}

export function Navbar({ theme, onToggleTheme, activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateProgress = () => {
      const bar = progressBarRef.current;
      if (!bar) return;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / docHeight))
          : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
      updateProgress();
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <header className="no-print apple-nav-glass sticky top-0 z-50 border-b border-[var(--hairline)]">
      <div className="mx-auto flex h-12 max-w-[1120px] items-center justify-between px-6">
        {/* Minimal Apple-Style Wordmark */}
        <a
          href="#overview"
          className="text-[13px] font-semibold tracking-[-0.015em] text-[var(--ink)] no-underline transition-opacity hover:opacity-75"
          aria-label="Michel Akl — Back to top"
        >
          {PROFILE.name}
        </a>

        {/* Clean Single-Row Anchor Links */}
        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-[12px] tracking-[-0.005em] transition-colors duration-200 ${
                  isActive
                    ? 'font-medium text-[var(--ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Minimal Right Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[var(--ink-muted)] transition-colors duration-200 hover:bg-black/5 hover:text-[var(--ink)] dark:hover:bg-white/10"
          >
            {theme === 'light' ? (
              <Moon className="h-3.5 w-3.5" strokeWidth={1.75} />
            ) : (
              <Sun className="h-3.5 w-3.5" strokeWidth={1.75} />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center text-[var(--ink)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Full-Width Minimal Mobile Sheet */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-out lg:hidden ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="border-t border-[var(--hairline)] bg-[var(--surface)] px-6 py-4">
          <nav
            className="flex flex-col divide-y divide-[var(--hairline)]"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 text-[15px] transition-colors ${
                    isActive
                      ? 'font-semibold text-[var(--ink)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Frame-Locked GPU-Composited Scroll Progress Hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-transparent"
        aria-hidden="true"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-[var(--ink)]/75 will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </header>
  );
}
