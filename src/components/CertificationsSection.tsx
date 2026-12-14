import { CERTIFICATIONS } from '../data/resume';
import { useInView } from '../hooks/useInView';

export function CertificationsSection() {
  const { ref, visible } = useInView(0.08);

  return (
    <section
      id="certifications"
      className="print-section scroll-mt-12 bg-[var(--surface)] py-24 sm:py-28 lg:py-32"
    >
      <div ref={ref} className="print-container mx-auto max-w-[1120px] px-6">
        {/* Chapter Header */}
        <div className={`reveal max-w-2xl ${visible ? 'is-visible' : ''}`}>
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            04 · Certifications
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-[var(--ink)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
            Certifications &amp; Training.
          </h2>
        </div>

        {/* Compact Hairline-Divided Certification List (Newest to Oldest, Zero Cards) */}
        <div className="mt-14 border-t border-[var(--hairline)] lg:mt-16">
          {CERTIFICATIONS.map((cert, idx) => (
            <article
              key={cert.index}
              style={{ transitionDelay: `${idx * 45}ms` }}
              className={`reveal print-avoid-break group grid grid-cols-1 gap-2 border-b border-[var(--hairline)] py-5 transition-colors duration-200 hover:bg-[var(--surface-band)]/55 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-3 sm:py-5 lg:py-6 ${
                visible ? 'is-visible' : ''
              }`}
            >
              {/* Index & Issued Date */}
              <div className="flex items-center gap-3 font-mono text-[12px] tabular-nums text-[var(--ink-muted)] sm:col-span-3">
                <span className="text-[11px] opacity-65">{cert.index}</span>
                <span className="font-medium text-[var(--ink-secondary)]">
                  {cert.issued}
                </span>
              </div>

              {/* Title & Issuer */}
              <div className="sm:col-span-6">
                <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--ink)] sm:text-[17px]">
                  {cert.title}
                </h3>
                <p className="mt-0.5 text-[14px] text-[var(--ink-muted)]">
                  {cert.issuer}
                </p>
              </div>

              {/* Optional Location */}
              <div className="sm:col-span-3 sm:text-right">
                {cert.location && (
                  <span className="font-mono text-[11px] tracking-[0.04em] text-[var(--ink-muted)]">
                    {cert.location}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
