import { EXPERIENCE } from '../data/resume';
import { useInView } from '../hooks/useInView';

export function ExperienceSection() {
  const { ref, visible } = useInView(0.08);

  return (
    <section
      id="experience"
      className="print-section scroll-mt-12 bg-[var(--surface)] py-16 sm:py-20 lg:py-24"
    >
      <div ref={ref} className="print-container mx-auto max-w-[1120px] px-6">
        {/* Apple Chapter Header */}
        <div className={`reveal max-w-2xl ${visible ? 'is-visible' : ''}`}>
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            02 · Experience
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.04em] text-[var(--ink)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
            Engineering Track Record.
          </h2>
          <p className="no-print mt-2.5 text-base leading-[1.55] text-[var(--ink-muted)] sm:text-[17px]">
            From feasibility and 3D CAD engineering to class approvals and
            on-site commissioning.
          </p>
        </div>

        {/* Tight Borderless Editorial Timeline Rows */}
        <div className="mt-10 border-t border-[var(--hairline)] lg:mt-12">
          {EXPERIENCE.map((item, idx) => (
            <article
              key={item.id}
              style={{ transitionDelay: `${idx * 75}ms` }}
              className={`reveal print-avoid-break group relative border-b border-[var(--hairline)] py-7 transition-colors duration-300 lg:py-8 ${
                visible ? 'is-visible' : ''
              }`}
            >
              {/* Subtle vertical timeline highlight rule on hover */}
              <span
                aria-hidden="true"
                className="no-print absolute top-7 bottom-7 -left-5 hidden w-[2px] bg-[var(--ink)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 xl:block"
              />

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-10">
                {/* Left Role Identity Column (4 cols) */}
                <div className="lg:col-span-4">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    <span className="tabular-nums text-[var(--ink)]">
                      {item.index}
                    </span>
                    <span aria-hidden="true">—</span>
                    <span>{item.period ?? item.region}</span>
                  </div>

                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-[1.35rem] sm:leading-[1.22]">
                    {item.role}
                  </h3>

                  <p className="mt-1 text-[15px] font-medium text-[var(--accent-slate)] dark:text-slate-300">
                    {item.organization}
                  </p>

                  <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                    {item.period ? `${item.region} · ${item.category}` : item.category}
                  </p>
                </div>

                {/* Right Editorial Narrative Column (8 cols) */}
                <div className="space-y-3.5 lg:col-span-8">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                      Scope
                    </p>
                    <p className="mt-1 text-[14.5px] leading-[1.58] text-[var(--ink-strong)] sm:text-[15px]">
                      {item.scope}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                      Description
                    </p>
                    <ul className="mt-1.5 space-y-1.5">
                      {item.description.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[var(--ink-secondary)] sm:text-[15px]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ink-muted)]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Clean Inline Technical Specs */}
                  <p className="pt-1 font-mono text-[11.5px] leading-relaxed text-[var(--ink-muted)]">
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
