import { Briefcase, Cpu, SlidersHorizontal } from 'lucide-react';
import { COMPETENCIES } from '../data/resume';
import { useInView } from '../hooks/useInView';

const PILLAR_ICONS = [Briefcase, Cpu, SlidersHorizontal] as const;

export function CompetenciesSection() {
  const { ref, visible } = useInView(0.08);

  return (
    <section
      id="competencies"
      className="print-section scroll-mt-12 bg-[var(--surface-band)] py-16 sm:py-20 lg:py-24"
    >
      <div ref={ref} className="print-container mx-auto max-w-[1120px] px-6">
        {/* Chapter Header */}
        <div className={`reveal max-w-2xl ${visible ? 'is-visible' : ''}`}>
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            03 · Core Competencies
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.04em] text-[var(--ink)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
            Technical Capabilities.
          </h2>
          <p className="no-print mt-2.5 text-base leading-[1.55] text-[var(--ink-muted)] sm:text-[17px]">
            Three integrated engineering and project management pillars.
          </p>
        </div>

        {/* Compact UI-Friendly Capability Rows */}
        <div className="mt-10 border-t border-[var(--hairline)] lg:mt-12">
          {COMPETENCIES.map((pillar, pIdx) => {
            const Icon = PILLAR_ICONS[pIdx] ?? Briefcase;
            return (
              <div
                key={pillar.index}
                style={{ transitionDelay: `${pIdx * 80}ms` }}
                className={`reveal print-avoid-break grid grid-cols-1 gap-5 border-b border-[var(--hairline)] py-7 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-8 ${
                  visible ? 'is-visible' : ''
                }`}
              >
                {/* Left Pillar Identity */}
                <div className="flex items-start gap-3.5 lg:col-span-4">
                  <span className="no-print mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--accent-slate)] ring-1 ring-[var(--hairline)] dark:text-slate-300">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-[1.15rem]">
                      {pillar.title}
                    </h3>
                    <p className="no-print mt-1 text-[13px] leading-snug text-[var(--ink-muted)]">
                      {pillar.subtitle}
                    </p>
                  </div>
                </div>

                {/* Right Compact UI Skill Chips */}
                <ul className="flex flex-wrap gap-2 lg:col-span-8">
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--surface)] px-3.5 py-1.5 text-[13px] font-medium tracking-[-0.005em] text-[var(--ink-strong)] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--hairline-strong)] hover:text-[var(--ink)] hover:shadow-xs"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-slate)]/75 dark:bg-slate-400"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
