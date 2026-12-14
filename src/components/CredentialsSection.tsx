import { Award, CheckCircle2, Globe2, GraduationCap } from 'lucide-react';
import { CREDENTIALS, PROFILE } from '../data/resume';
import { useInView } from '../hooks/useInView';

export function CredentialsSection() {
  const { ref, visible } = useInView(0.08);

  return (
    <section
      id="credentials"
      className="print-section scroll-mt-20 border-b border-[var(--hairline)] bg-[var(--surface)] py-20 lg:py-28"
    >
      <div
        ref={ref}
        className="print-container mx-auto max-w-6xl px-5 sm:px-6 lg:px-8"
      >
        <div className="print-grid-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Rail */}
          <div className="print-aside lg:col-span-4">
            <div
              className={`reveal lg:sticky lg:top-28 ${
                visible ? 'is-visible' : ''
              }`}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--surface-canvas)] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                <span>04</span>
                <span className="h-1 w-1 rounded-full bg-[var(--ink-muted)]" />
                <span>Credentials</span>
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-[2rem] sm:leading-[1.15]">
                Education, Certifications &amp; Languages
              </h2>
              <p className="no-print mt-4 text-sm leading-[1.75] text-[var(--ink-muted)]">
                Formal electrical engineering qualification complemented by
                globally recognized PMI project management certification and
                trilingual fluency.
              </p>
            </div>
          </div>

          {/* Right Sculpted Credentials & Languages Bento */}
          <div className="lg:col-span-8">
            <div className="print-credentials grid grid-cols-1 gap-6 sm:grid-cols-2">
              {CREDENTIALS.map((cred, idx) => {
                const Icon = cred.type === 'Certification' ? Award : GraduationCap;
                return (
                  <article
                    key={cred.index}
                    style={{ transitionDelay: `${idx * 90}ms` }}
                    className={`reveal print-avoid-break elevated-card elevated-card-lift group flex flex-col justify-between overflow-hidden rounded-2xl ${
                      visible ? 'is-visible' : ''
                    }`}
                  >
                    {/* Subtle Architectural Top Accent Line */}
                    <div className="h-1 w-full bg-gradient-to-r from-[#0F172A] via-[#334155] to-[#64748B] opacity-85 dark:from-slate-300 dark:via-slate-500 dark:to-slate-700" />

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="no-print flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-subtle)] text-[var(--accent-slate)] transition-colors duration-200 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)] dark:text-slate-300">
                            <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                          </span>
                          <span className="rounded-full border border-[var(--hairline)] bg-[var(--surface-canvas)] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--ink-secondary)]">
                            {cred.meta}
                          </span>
                        </div>

                        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                          {cred.type}
                        </p>

                        <h3 className="mt-1.5 text-lg font-bold leading-snug tracking-tight text-[var(--ink)]">
                          {cred.title}
                        </h3>

                        <p className="mt-1.5 text-sm font-medium text-[var(--accent-slate)] dark:text-slate-300">
                          {cred.issuer}
                        </p>
                      </div>

                      <p className="mt-5 border-t border-[var(--hairline)] pt-4 text-xs leading-relaxed text-[var(--ink-muted)]">
                        {cred.detail}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Trilingual Proficiency Bento Bar */}
            <div
              style={{ transitionDelay: '180ms' }}
              className={`reveal print-avoid-break elevated-card mt-6 overflow-hidden rounded-2xl ${
                visible ? 'is-visible' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline)] bg-[var(--surface-canvas)] px-6 py-3.5">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  <Globe2 className="h-3.5 w-3.5 text-[var(--accent-slate)] dark:text-slate-300" strokeWidth={1.75} />
                  <span>Language Proficiency</span>
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                  Trilingual · Full Professional
                </span>
              </div>

              <div className="grid grid-cols-1 divide-y divide-[var(--hairline)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {PROFILE.languages.map((lang) => (
                  <div key={lang.name} className="p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-[var(--font-display)] text-sm font-bold text-[var(--ink)]">
                        {lang.name}
                      </span>
                      <CheckCircle2
                        className="no-print h-4 w-4 text-[var(--accent-slate)] dark:text-slate-300"
                        strokeWidth={1.75}
                      />
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                      {lang.level}
                    </p>
                    {/* Segmented Fluency Bar */}
                    <div
                      className="no-print mt-3 grid grid-cols-5 gap-1"
                      aria-hidden="true"
                    >
                      {[0, 1, 2, 3, 4].map((seg) => (
                        <span
                          key={seg}
                          className="h-1 rounded-full bg-[var(--accent-slate)]/80 dark:bg-slate-300/80"
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
