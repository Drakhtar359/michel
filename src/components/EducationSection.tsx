import { EDUCATION, PROFILE } from '../data/resume';
import { useInView } from '../hooks/useInView';

export function EducationSection() {
  const { ref, visible } = useInView(0.1);

  return (
    <section
      id="education"
      className="print-section scroll-mt-12 bg-[var(--surface-band)] py-24 sm:py-28 lg:py-36"
    >
      <div ref={ref} className="print-container mx-auto max-w-[1120px] px-6">
        {/* Chapter Header */}
        <div className={`reveal max-w-2xl ${visible ? 'is-visible' : ''}`}>
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            05 · Education
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-[var(--ink)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
            Academic Foundation.
          </h2>
        </div>

        {/* Editorial Degree Showcase (Zero Cards) */}
        <div className="mt-16 border-t border-[var(--hairline)] lg:mt-20">
          {EDUCATION.map((edu, idx) => (
            <article
              key={edu.index}
              style={{ transitionDelay: `${idx * 90}ms` }}
              className={`reveal print-avoid-break grid grid-cols-1 gap-8 border-b border-[var(--hairline)] py-12 lg:grid-cols-12 lg:items-baseline lg:gap-12 lg:py-16 ${
                visible ? 'is-visible' : ''
              }`}
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  {edu.eyebrow}
                </p>
                <p className="mt-4 font-[var(--font-display)] text-5xl font-semibold tracking-[-0.045em] text-[var(--ink)] sm:text-6xl lg:text-[4rem]">
                  {edu.displayStat}
                </p>
              </div>

              <div className="lg:col-span-8">
                <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-3xl">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-base font-medium text-[var(--accent-slate)] dark:text-slate-300 sm:text-lg">
                  {edu.institution}
                  {edu.meta ? (
                    <span className="font-normal text-[var(--ink-muted)]">
                      {' '}
                      · {edu.meta}
                    </span>
                  ) : null}
                </p>
                <p className="mt-5 max-w-2xl text-base leading-[1.7] text-[var(--ink-secondary)] sm:text-[17px]">
                  {edu.detail}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Multilingual Languages Strip */}
        <div
          style={{ transitionDelay: '160ms' }}
          className={`reveal print-avoid-break pt-12 lg:pt-14 ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Languages
              </p>
              <p className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[var(--ink)]">
                Multilingual Communication
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:col-span-8">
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
