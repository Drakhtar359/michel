import { COMPETENCIES } from '../data/resume';
import { useInView } from '../hooks/useInView';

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
        </div>

        {/* Apple 3-Column Editorial Spec Grid (Compact, Borderless, Zero Pills) */}
        <div className="print-pillars mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-10 lg:mt-14 lg:gap-14">
          {COMPETENCIES.map((pillar, pIdx) => (
            <div
              key={pillar.index}
              style={{ transitionDelay: `${pIdx * 80}ms` }}
              className={`reveal print-avoid-break border-t border-[var(--hairline-strong)] pt-5 ${
                visible ? 'is-visible' : ''
              }`}
            >
              <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                {pillar.title}
              </h3>
              <p className="no-print mt-1.5 text-[13px] leading-relaxed text-[var(--ink-muted)]">
                {pillar.subtitle}
              </p>

              <ul className="mt-5 divide-y divide-[var(--hairline)] border-t border-[var(--hairline)]">
                {pillar.items.map((item) => (
                  <li
                    key={item}
                    className="py-2.5 text-[13.5px] leading-snug text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--ink)]"
                  >
                    {item}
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
