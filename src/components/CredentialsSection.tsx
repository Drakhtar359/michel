import { CREDENTIALS, PROFILE } from '../data/resume';
import { useInView } from '../hooks/useInView';

export function CredentialsSection() {
  const { ref, visible } = useInView(0.08);

  return (
    <section
      id="credentials"
      className="print-section scroll-mt-12 bg-[var(--surface)] py-24 sm:py-28 lg:py-36"
    >
      <div ref={ref} className="print-container mx-auto max-w-[1120px] px-6">
        {/* Chapter Header */}
        <div className={`reveal max-w-2xl ${visible ? 'is-visible' : ''}`}>
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            04 · Education &amp; Credentials
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-[var(--ink)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
            Certified &amp; Trained.
          </h2>
        </div>

        {/* Two Monumental Typographic Columns (Zero Cards) */}
        <div className="mt-16 grid grid-cols-1 border-t border-[var(--hairline)] lg:mt-20 lg:grid-cols-2 lg:divide-x lg:divide-[var(--hairline)]">
          {CREDENTIALS.map((cred, idx) => (
            <article
              key={cred.index}
              style={{ transitionDelay: `${idx * 100}ms` }}
              className={`reveal print-avoid-break py-12 lg:py-16 ${
                idx === 0
                  ? 'border-b border-[var(--hairline)] lg:border-b-0 lg:pr-14'
                  : 'lg:pl-14'
              } ${visible ? 'is-visible' : ''}`}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                {cred.eyebrow}
              </p>

              <p className="mt-5 font-[var(--font-display)] text-5xl font-semibold tracking-[-0.045em] text-[var(--ink)] sm:text-6xl">
                {cred.displayStat}
              </p>

              <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-2xl">
                {cred.title}
              </h3>

              <p className="mt-2 text-base font-medium text-[var(--accent-slate)] dark:text-slate-300">
                {cred.issuer}
                {cred.type === 'Certification' ? `, ${cred.meta}` : ''}
              </p>

              <p className="mt-4 max-w-md text-[15px] leading-[1.68] text-[var(--ink-muted)]">
                {cred.detail}
              </p>
            </article>
          ))}
        </div>

        {/* Minimal Trilingual Horizontal Spec Strip */}
        <div
          style={{ transitionDelay: '180ms' }}
          className={`reveal print-avoid-break border-t border-[var(--hairline)] pt-12 lg:pt-14 ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-baseline">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Languages
              </p>
              <p className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[var(--ink)]">
                Trilingual Communication
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8">
              {PROFILE.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="border-t border-[var(--hairline)] pt-4 sm:border-t-0 sm:pt-0"
                >
                  <p className="text-lg font-semibold tracking-[-0.02em] text-[var(--ink)]">
                    {lang.name}
                  </p>
                  <p className="mt-1 font-mono text-[12px] text-[var(--ink-muted)]">
                    {lang.level}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
