import { EXPERIENCE } from '../data/resume';
import { useInView } from '../hooks/useInView';

export function ExperienceSection() {
  const { ref, visible } = useInView(0.08);

  return (
    <section
      id="experience"
      className="print-section scroll-mt-12 bg-[var(--surface)] py-24 sm:py-28 lg:py-36"
    >
      <div ref={ref} className="print-container mx-auto max-w-[1120px] px-6">
        {/* Apple Chapter Header */}
        <div
          className={`reveal max-w-2xl ${visible ? 'is-visible' : ''}`}
        >
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            02 · Experience
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-[var(--ink)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
            Engineering Track Record.
          </h2>
          <p className="no-print mt-4 text-lg leading-[1.55] text-[var(--ink-muted)] sm:text-xl">
            From feasibility and 3D CAD engineering to class approvals and
            on-site commissioning.
          </p>
        </div>

        {/* Borderless Full-Width Editorial Timeline Rows */}
        <div className="mt-16 border-t border-[var(--hairline)] lg:mt-20">
          {EXPERIENCE.map((item, idx) => (
            <article
              key={item.id}
              style={{ transitionDelay: `${idx * 90}ms` }}
              className={`reveal print-avoid-break group relative border-b border-[var(--hairline)] py-12 transition-colors duration-300 lg:py-16 ${
                visible ? 'is-visible' : ''
              }`}
            >
              {/* Subtle vertical timeline highlight rule on hover */}
              <span
                aria-hidden="true"
                className="no-print absolute top-12 bottom-12 -left-6 hidden w-[2px] bg-[var(--ink)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 xl:block"
              />

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Left Role Identity Column (5 cols) */}
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    <span className="tabular-nums text-[var(--ink)]">
                      {item.index}
                    </span>
                    <span aria-hidden="true">—</span>
                    <span>{item.region}</span>
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-[1.75rem] sm:leading-[1.18]">
                    {item.role}
                  </h3>

                  <p className="mt-2 text-base font-medium text-[var(--accent-slate)] dark:text-slate-300">
                    {item.organization}
                  </p>

                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    {item.category}
                  </p>
                </div>

                {/* Right Editorial Narrative Column (7 cols) */}
                <div className="space-y-6 lg:col-span-7">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                      Description
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {item.description.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-base leading-[1.65] text-[var(--ink-strong)] sm:text-[17px]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ink-muted)]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                      Execution
                    </p>
                    <p className="mt-2 text-base leading-[1.68] text-[var(--ink-secondary)] sm:text-[17px]">
                      {item.execution}
                    </p>
                  </div>

                  {/* Clean Inline Technical Specs (No Pill Boxes) */}
                  <p className="pt-2 font-mono text-[12px] leading-relaxed text-[var(--ink-muted)]">
                    {item.specs.join('  ·  ')}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
