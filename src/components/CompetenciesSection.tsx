import { Briefcase, Cpu, SlidersHorizontal } from 'lucide-react';
import { COMPETENCIES } from '../data/resume';
import { useInView } from '../hooks/useInView';

const PILLAR_ICONS = [Briefcase, Cpu, SlidersHorizontal] as const;

export function CompetenciesSection() {
  const { ref, visible } = useInView(0.08);

  return (
    <section
      id="competencies"
      className="print-section scroll-mt-20 border-b border-[var(--hairline)] bg-[var(--surface-canvas)] py-20 lg:py-28"
    >
      <div
        ref={ref}
        className="print-container mx-auto max-w-6xl px-5 sm:px-6 lg:px-8"
      >
        {/* Section Header */}
        <div
          className={`reveal print-grid-12 mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12 ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--surface-card)] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              <span>03</span>
              <span className="h-1 w-1 rounded-full bg-[var(--ink-muted)]" />
              <span>Technical Stack</span>
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-[2rem] sm:leading-[1.15]">
              Core Competencies &amp; Technical Matrix
            </h2>
          </div>
          <div className="no-print lg:col-span-6">
            <p className="max-w-xl text-sm leading-[1.75] text-[var(--ink-muted)] lg:ml-auto">
              Structured across three core engineering and management pillars —
              integrating formal PMI delivery governance with hands-on
              electrical, maritime, automation, and analytical capabilities.
            </p>
          </div>
        </div>

        {/* 3-Pillar Sculpted Bento Matrix */}
        <div className="print-pillars grid grid-cols-1 gap-6 md:grid-cols-3">
          {COMPETENCIES.map((pillar, pIdx) => {
            const Icon = PILLAR_ICONS[pIdx] ?? Briefcase;
            return (
              <div
                key={pillar.index}
                style={{ transitionDelay: `${pIdx * 90}ms` }}
                className={`reveal print-avoid-break elevated-card elevated-card-lift group flex flex-col overflow-hidden rounded-2xl ${
                  visible ? 'is-visible' : ''
                }`}
              >
                {/* Pillar Top Section */}
                <div className="border-b border-[var(--hairline)] p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="no-print flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-subtle)] text-[var(--accent-slate)] transition-colors duration-200 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)] dark:text-slate-300">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                    </span>
                    <span className="rounded-full border border-[var(--hairline)] bg-[var(--surface-canvas)] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                      {pillar.code}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight text-[var(--ink)]">
                    {pillar.title}
                  </h3>
                  <p className="no-print mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {pillar.subtitle}
                  </p>
                </div>

                {/* Competency Items */}
                <ul className="flex-1 space-y-1.5 p-4">
                  {pillar.items.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl px-3 py-2.5 text-[13.5px] leading-snug text-[var(--ink-secondary)] transition-colors duration-150 hover:bg-[var(--surface-canvas)] hover:text-[var(--ink)]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[var(--surface-subtle)] font-mono text-[10px] font-medium tabular-nums text-[var(--ink-muted)]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-medium">{item}</span>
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
