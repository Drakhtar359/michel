import { useEffect, useRef, useState } from 'react';
import { EDUCATION, PROFILE } from '../data/resume';
import { useInView } from '../hooks/useInView';

export function EducationSection() {
  const { ref, visible } = useInView(0.1);
  const languagesRef = useRef<HTMLDivElement | null>(null);
  const [fillProgress, setFillProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFillProgress(1);
      return;
    }

    let rafId: number | null = null;

    const updateSliderFill = () => {
      const el = languagesRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const startY = vh * 0.94;
        const endY = vh * 0.52;
        const raw = (startY - rect.top) / (startY - endY);
        const clamped = Math.max(0, Math.min(1, raw));
        // Smooth Apple cubic ease-out curve
        const eased = 1 - Math.pow(1 - clamped, 3);
        setFillProgress(eased);
      }
      rafId = null;
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateSliderFill);
      }
    };

    updateSliderFill();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      id="education"
      className="print-section scroll-mt-12 bg-[var(--surface-band)] py-24 sm:py-28 lg:py-36"
    >
      <div ref={ref} className="print-container mx-auto max-w-[1120px] px-6">
        {/* Chapter Header */}
        <div className={`reveal max-w-2xl ${visible ? 'is-visible' : ''}`}>
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            05 · Education
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-[var(--ink)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
            Academic Foundation.
          </h2>
        </div>

        {/* Editorial Degree Showcase (Zero Cards) */}
        <div className="mt-16 border-t border-[var(--hairline)] lg:mt-20">
          {EDUCATION.map((edu, idx) => (
            <article
              key={edu.index}
              style={{ transitionDelay: `${idx * 90}ms` }}
              className={`reveal print-avoid-break grid grid-cols-1 gap-8 border-b border-[var(--hairline)] py-12 lg:grid-cols-12 lg:items-baseline lg:gap-12 lg:py-16 ${
                visible ? 'is-visible' : ''
              }`}
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  {edu.eyebrow}
                </p>
                <p className="mt-4 font-[var(--font-display)] text-5xl font-semibold tracking-[-0.045em] text-[var(--ink)] sm:text-6xl lg:text-[4rem]">
                  {edu.displayStat}
                </p>
              </div>

              <div className="lg:col-span-8">
                <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-3xl">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-base font-medium text-[var(--accent-slate)] dark:text-slate-300 sm:text-lg">
                  {edu.institution}
                  {edu.meta ? (
                    <span className="font-normal text-[var(--ink-muted)]">
                      {' '}
                      · {edu.meta}
                    </span>
                  ) : null}
                </p>
                <p className="mt-5 max-w-2xl text-base leading-[1.7] text-[var(--ink-secondary)] sm:text-[17px]">
                  {edu.detail}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Multilingual Languages Strip with Scroll-Driven Sliders */}
        <div
          ref={languagesRef}
          style={{ transitionDelay: '160ms' }}
          className={`reveal print-avoid-break pt-12 lg:pt-14 ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Languages
              </p>
              <p className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[var(--ink)]">
                Multilingual Communication
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 lg:col-span-8">
              {PROFILE.languages.map((lang) => {
                const currentFill = lang.proficiency * fillProgress;
                return (
                  <div key={lang.name} className="space-y-2.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                        {lang.name}
                      </p>
                      <p className="font-mono text-[12px] text-[var(--ink-muted)]">
                        {lang.level}
                      </p>
                    </div>

                    {/* Scroll-Driven Precision Slider */}
                    <div
                      role="meter"
                      aria-label={`${lang.name} proficiency: ${lang.level}`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={lang.proficiency}
                      className="no-print relative flex h-3 items-center"
                    >
                      {/* Track */}
                      <div className="h-[4px] w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/12">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#2C3E50] to-[#0F172A] transition-[width] duration-150 ease-out dark:from-[#94A3B8] dark:to-[#F5F5F7]"
                          style={{ width: `${currentFill}%` }}
                        />
                      </div>
                      {/* Tactile Slider Thumb */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-[1.5px] border-[var(--surface-band)] bg-[var(--ink)] shadow-xs transition-[left,opacity] duration-150 ease-out"
                        style={{
                          left: `calc(${currentFill}% - ${(currentFill / 100) * 10}px)`,
                          opacity: fillProgress > 0.04 ? 1 : 0,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
