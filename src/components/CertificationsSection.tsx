import { CERTIFICATIONS } from '../data/resume';
import { useInView } from '../hooks/useInView';

export function CertificationsSection() {
  const { ref, visible } = useInView(0.1);

  return (
    <section
      id="certifications"
      className="print-section scroll-mt-12 bg-[var(--surface)] py-24 sm:py-28 lg:py-36"
    >
      <div ref={ref} className="print-container mx-auto max-w-[1120px] px-6">
        {/* Chapter Header */}
        <div className={`reveal max-w-2xl ${visible ? 'is-visible' : ''}`}>
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            04 · Certifications
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-[var(--ink)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
            Certified Project Leadership.
          </h2>
        </div>

        {/* Editorial Certification Showcase (Zero Cards) */}
        <div className="mt-16 border-t border-[var(--hairline)] lg:mt-20">
          {CERTIFICATIONS.map((cert, idx) => (
            <article
              key={cert.index}
              style={{ transitionDelay: `${idx * 90}ms` }}
              className={`reveal print-avoid-break grid grid-cols-1 gap-8 border-b border-[var(--hairline)] py-12 lg:grid-cols-12 lg:items-baseline lg:gap-12 lg:py-16 ${
                visible ? 'is-visible' : ''
              }`}
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  {cert.eyebrow}
                </p>
                <p className="mt-4 font-[var(--font-display)] text-5xl font-semibold tracking-[-0.045em] text-[var(--ink)] sm:text-6xl lg:text-[4rem]">
                  {cert.displayStat}
                </p>
              </div>

              <div className="lg:col-span-8">
                <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-3xl">
                  {cert.title}
                </h3>
                <p className="mt-2 text-base font-medium text-[var(--accent-slate)] dark:text-slate-300 sm:text-lg">
                  {cert.issuer} · {cert.year}
                </p>
                <p className="mt-5 max-w-2xl text-base leading-[1.7] text-[var(--ink-secondary)] sm:text-[17px]">
                  {cert.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
