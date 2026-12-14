import { EXPERIENCE } from '../data/resume';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="print-section scroll-mt-20 border-b border-[var(--hairline)] py-20 lg:py-24"
    >
      <div className="print-container mx-auto max-w-6xl px-6 lg:px-8">
        <div className="print-grid-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Editorial Index Column */}
          <div className="print-aside lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                SEC.02 // TRACK RECORD
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-3xl">
                Experience &amp; Engineering Track Record
              </h2>
              <p className="no-print mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
                End-to-end engineering leadership spanning maritime regulatory
                retrofits, electrical distribution, building automation, and
                embedded hardware delivery.
              </p>
              <div className="no-print mt-6 hidden border-t border-[var(--hairline)] pt-4 font-mono text-[11px] text-[var(--ink-muted)] lg:block">
                <div className="flex justify-between py-1">
                  <span>ENGAGEMENTS</span>
                  <span className="tabular-nums text-[var(--ink)]">03 ROLES</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>EXECUTION MODE</span>
                  <span className="text-[var(--ink)]">OFFICE &amp; FIELD</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Vertical Timeline Column */}
          <div className="lg:col-span-8">
            <div className="relative border-l border-[var(--hairline)] pl-6 sm:pl-8">
              <div className="space-y-8">
                {EXPERIENCE.map((item) => (
                  <article
                    key={item.id}
                    className="print-avoid-break group relative border border-[var(--hairline)] bg-[var(--surface)] p-6 transition-all duration-200 hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-subtle)] sm:p-7"
                  >
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className="no-print absolute top-7 -left-[29px] flex h-2.5 w-2.5 items-center justify-center border border-[var(--hairline-strong)] bg-[var(--surface)] transition-colors duration-200 group-hover:border-[var(--ink)] group-hover:bg-[var(--ink)] sm:-left-[37px]"
                    />

                    {/* Subtle Left Edge Accent on Hover */}
                    <span
                      aria-hidden="true"
                      className="no-print pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-transparent transition-colors duration-200 group-hover:bg-[var(--accent-slate)] dark:group-hover:bg-[var(--accent)]"
                    />

                    {/* Role Header */}
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--hairline)] pb-4">
                      <div>
                        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                          <span>EXP.{item.index}</span>
                          <span>·</span>
                          <span>{item.category}</span>
                        </div>
                        <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[var(--ink)] sm:text-xl">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-[var(--accent-slate)] dark:text-[var(--accent)]">
                          {item.organization}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                        {item.region}
                      </span>
                    </div>

                    {/* Structured Scope & Execution */}
                    <dl className="mt-5 space-y-4">
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-4">
                        <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink-muted)] sm:col-span-3 sm:pt-0.5">
                          Scope
                        </dt>
                        <dd className="text-sm leading-[1.68] text-[var(--ink-secondary)] sm:col-span-9">
                          {item.scope}
                        </dd>
                      </div>

                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-4">
                        <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink-muted)] sm:col-span-3 sm:pt-0.5">
                          Execution
                        </dt>
                        <dd className="text-sm leading-[1.68] text-[var(--ink-secondary)] sm:col-span-9">
                          {item.execution}
                        </dd>
                      </div>
                    </dl>

                    {/* Technical Spec Tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--hairline)] pt-4">
                      {item.specs.map((spec) => (
                        <span
                          key={spec}
                          className="border border-[var(--hairline)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-[10px] tracking-[0.04em] text-[var(--ink-secondary)] transition-colors duration-150 group-hover:border-[var(--hairline-strong)] group-hover:bg-[var(--surface)]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
