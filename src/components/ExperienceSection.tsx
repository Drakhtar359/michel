import { Building2, Layers, Wrench } from 'lucide-react';
import { EXPERIENCE } from '../data/resume';
import { useInView } from '../hooks/useInView';

const ROLE_ICONS = [Building2, Layers, Wrench] as const;

export function ExperienceSection() {
  const { ref, visible } = useInView(0.08);

  return (
    <section
      id="experience"
      className="print-section scroll-mt-20 border-b border-[var(--hairline)] bg-[var(--surface)] py-20 lg:py-28"
    >
      <div
        ref={ref}
        className="print-container mx-auto max-w-6xl px-5 sm:px-6 lg:px-8"
      >
        <div className="print-grid-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Sticky Left Rail */}
          <div className="print-aside lg:col-span-4">
            <div
              className={`reveal lg:sticky lg:top-28 ${
                visible ? 'is-visible' : ''
              }`}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--surface-canvas)] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                <span>02</span>
                <span className="h-1 w-1 rounded-full bg-[var(--ink-muted)]" />
                <span>Track Record</span>
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-[2rem] sm:leading-[1.15]">
                Experience &amp; Engineering Delivery
              </h2>

              <p className="no-print mt-4 text-sm leading-[1.75] text-[var(--ink-muted)]">
                End-to-end engineering leadership spanning maritime regulatory
                retrofits, electrical distribution, smart building automation,
                and embedded systems prototyping.
              </p>

              {/* Compact Summary Bento Pill */}
              <div className="no-print mt-7 hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface-canvas)] p-4 lg:block">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                      Engagements
                    </p>
                    <p className="mt-1 font-[var(--font-display)] text-sm font-bold text-[var(--ink)]">
                      03 Key Roles
                    </p>
                  </div>
                  <div className="border-l border-[var(--hairline)] pl-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                      Execution
                    </p>
                    <p className="mt-1 font-[var(--font-display)] text-sm font-bold text-[var(--ink)]">
                      Office &amp; Field
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Fluid Vertical Timeline */}
          <div className="lg:col-span-8">
            <div className="relative pl-6 sm:pl-9">
              {/* Vertical Gradient Timeline Rail */}
              <div
                aria-hidden="true"
                className="no-print absolute top-4 bottom-4 left-[7px] w-[2px] rounded-full bg-gradient-to-b from-[#0F172A]/40 via-[#64748B]/25 to-transparent dark:from-slate-300/40 dark:via-slate-500/25"
              />

              <div className="space-y-6">
                {EXPERIENCE.map((item, idx) => {
                  const Icon = ROLE_ICONS[idx] ?? Building2;
                  return (
                    <article
                      key={item.id}
                      style={{ transitionDelay: `${idx * 90}ms` }}
                      className={`reveal print-avoid-break elevated-card elevated-card-lift group relative rounded-2xl p-6 sm:p-7 ${
                        visible ? 'is-visible' : ''
                      }`}
                    >
                      {/* Smooth Timeline Node */}
                      <span
                        aria-hidden="true"
                        className="no-print absolute top-8 -left-[24px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--hairline-strong)] bg-[var(--surface)] transition-all duration-300 group-hover:scale-110 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] sm:-left-[36px]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-slate)] transition-colors duration-300 group-hover:bg-[var(--accent-ink)] dark:bg-slate-300" />
                      </span>

                      {/* Role Header */}
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <span className="no-print mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-subtle)] text-[var(--accent-slate)] transition-colors duration-200 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)] dark:text-slate-300">
                            <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                          </span>
                          <div>
                            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                              <span>EXP.{item.index}</span>
                              <span>·</span>
                              <span>{item.category}</span>
                            </div>
                            <h3 className="mt-1 text-lg font-bold tracking-tight text-[var(--ink)] sm:text-xl">
                              {item.role}
                            </h3>
                            <p className="mt-0.5 text-sm font-medium text-[var(--accent-slate)] dark:text-slate-300">
                              {item.organization}
                            </p>
                          </div>
                        </div>

                        <span className="rounded-full border border-[var(--hairline)] bg-[var(--surface-canvas)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                          {item.region}
                        </span>
                      </div>

                      {/* Structured Scope & Execution Wells */}
                      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-canvas)] p-4 transition-colors duration-200 group-hover:bg-[var(--surface-subtle)]/70">
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                            Scope
                          </p>
                          <p className="mt-2 text-[13.5px] leading-[1.68] text-[var(--ink-secondary)]">
                            {item.scope}
                          </p>
                        </div>

                        <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-canvas)] p-4 transition-colors duration-200 group-hover:bg-[var(--surface-subtle)]/70">
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                            Execution
                          </p>
                          <p className="mt-2 text-[13.5px] leading-[1.68] text-[var(--ink-secondary)]">
                            {item.execution}
                          </p>
                        </div>
                      </div>

                      {/* Sleek Spec Pill Tags */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.specs.map((spec) => (
                          <span
                            key={spec}
                            className="rounded-full border border-[var(--hairline)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)] transition-colors duration-200 group-hover:border-[var(--hairline-strong)]"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
