import { Award, GraduationCap } from 'lucide-react';
import { CREDENTIALS, PROFILE } from '../data/resume';

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="print-section scroll-mt-20 border-b border-[var(--hairline)] py-20 lg:py-24"
    >
      <div className="print-container mx-auto max-w-6xl px-6 lg:px-8">
        <div className="print-grid-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Rail */}
          <div className="print-aside lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                SEC.04 // CREDENTIALS
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-3xl">
                Education, Certifications &amp; Languages
              </h2>
              <p className="no-print mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
                Formal electrical engineering qualification complemented by
                globally recognized PMI project management certification and
                trilingual fluency.
              </p>
            </div>
          </div>

          {/* Right Credentials Grid */}
          <div className="lg:col-span-8">
            <div className="print-credentials grid grid-cols-1 gap-6 sm:grid-cols-2">
              {CREDENTIALS.map((cred) => {
                const Icon = cred.type === 'Certification' ? Award : GraduationCap;
                return (
                  <article
                    key={cred.index}
                    className="print-avoid-break group flex flex-col justify-between border border-[var(--hairline)] bg-[var(--surface)] p-6 transition-colors duration-150 hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-subtle)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                          <Icon className="h-3.5 w-3.5 text-[var(--accent-slate)] dark:text-[var(--accent)]" strokeWidth={1.75} />
                          <span>{cred.type}</span>
                        </span>
                        <span className="border border-[var(--hairline)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[var(--ink-secondary)]">
                          {cred.meta}
                        </span>
                      </div>

                      <h3 className="mt-4 text-base font-semibold leading-snug tracking-tight text-[var(--ink)] sm:text-lg">
                        {cred.title}
                      </h3>

                      <p className="mt-1.5 text-sm font-medium text-[var(--accent-slate)] dark:text-[var(--accent)]">
                        {cred.issuer}
                      </p>
                    </div>

                    <p className="mt-4 border-t border-[var(--hairline)] pt-4 text-xs leading-relaxed text-[var(--ink-muted)]">
                      {cred.detail}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* Languages Specification Bar */}
            <div className="print-avoid-break mt-6 border border-[var(--hairline)] bg-[var(--surface)]">
              <div className="flex items-center justify-between border-b border-[var(--hairline)] bg-[var(--surface-subtle)] px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <span>LANGUAGE PROFICIENCY</span>
                <span>TRILINGUAL · FULL PROFESSIONAL</span>
              </div>
              <div className="grid grid-cols-1 divide-y divide-[var(--hairline)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {PROFILE.languages.map((lang, idx) => (
                  <div key={lang.name} className="flex items-center justify-between px-5 py-3.5 sm:block">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-semibold text-[var(--ink)]">
                        {lang.name}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-[var(--ink-muted)] sm:mt-1">
                      {lang.level}
                    </p>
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
