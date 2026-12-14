import { COMPETENCIES } from '../data/resume';
import { useInView } from '../hooks/useInView';

export function CompetenciesSection() {
  const { ref, visible } = useInView(0.08);

  return (
    <section
      id="competencies"
      className="print-section scroll-mt-12 bg-[var(--surface-band)] py-24 sm:py-28 lg:py-36"
    >
      <div ref={ref} className="print-container mx-auto max-w-[1120px] px-6">
        {/* Chapter Header */}
        <div className={`reveal max-w-2xl ${visible ? 'is-visible' : ''}`}>
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            03 · Core Competencies
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-[var(--ink)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
            Technical Capabilities.
          </h2>
          <p className="no-print mt-4 text-lg leading-[1.55] text-[var(--ink-muted)] sm:text-xl">
            Three integrated engineering and project management pillars —
            structured like a technical specification.
          </p>
        </div>

        {/* Apple Tech Specs Horizontal Specification Rows (Zero Cards) */}
        <div className="mt-16 border-t border-[var(--hairline)] lg:mt-20">
          {COMPETENCIES.map((pillar, pIdx) => (
            <div
              key={pillar.index}
              style={{ transitionDelay: `${pIdx * 90}ms` }}
              className={`reveal print-avoid-break grid grid-cols-1 gap-8 border-b border-[var(--hairline)] py-12 lg:grid-cols-12 lg:gap-12 lg:py-16 ${
                visible ? 'is-visible' : ''
              }`}
            >
              {/* Left Pillar Title */}
              <div className="lg:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  {pillar.index} · {pillar.code}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-[1.625rem] sm:leading-[1.2]">
                  {pillar.title}
                </h3>
                <p className="no-print mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {pillar.subtitle}
                </p>
              </div>

              {/* Right 2-Column Clean Spec Grid */}
              <ul className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2 lg:col-span-8 lg:pt-6">
                {pillar.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] leading-[1.55] font-medium text-[var(--ink-strong)] sm:text-base"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-[1.5px] w-3 shrink-0 bg-[var(--ink-muted)]/60"
                    />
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
