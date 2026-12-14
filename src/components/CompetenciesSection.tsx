import { COMPETENCIES } from '../data/resume';

export function CompetenciesSection() {
  return (
    <section
      id="competencies"
      className="print-section scroll-mt-20 border-b border-[var(--hairline)] bg-[var(--surface-subtle)] py-20 lg:py-24"
    >
      <div className="print-container mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="print-grid-12 mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              SEC.03 // TECHNICAL STACK
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-3xl">
              Core Competencies &amp; Technical Matrix
            </h2>
          </div>
          <div className="no-print lg:col-span-7">
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)]">
              Structured across three core engineering and management pillars —
              integrating formal PMI delivery governance with hands-on
              electrical, maritime, automation, and analytical capabilities.
            </p>
          </div>
        </div>

        {/* 3-Pillar Matrix */}
        <div className="print-pillars grid grid-cols-1 gap-6 md:grid-cols-3">
          {COMPETENCIES.map((pillar) => (
            <div
              key={pillar.index}
              className="print-avoid-break group flex flex-col border border-[var(--hairline)] bg-[var(--surface)] transition-colors duration-150 hover:border-[var(--hairline-strong)]"
            >
              {/* Pillar Header */}
              <div className="border-b border-[var(--hairline)] px-6 py-5">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  <span>PILLAR {pillar.index}</span>
                  <span className="text-[var(--accent-slate)] dark:text-[var(--accent)]">
                    {pillar.code}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-semibold tracking-tight text-[var(--ink)]">
                  {pillar.title}
                </h3>
                <p className="no-print mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {pillar.subtitle}
                </p>
              </div>

              {/* Pillar Spec List */}
              <ul className="flex-1 divide-y divide-[var(--hairline)] px-6 py-2">
                {pillar.items.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 py-3 text-sm leading-snug text-[var(--ink-secondary)]"
                  >
                    <span className="mt-0.5 font-mono text-[10px] tabular-nums text-[var(--ink-muted)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
