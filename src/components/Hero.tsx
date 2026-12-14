import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { METRICS, PROFILE } from '../data/resume';
import { useInView } from '../hooks/useInView';

export function Hero() {
  const { ref: metricsRef, visible: metricsVisible } = useInView(0.15);

  return (
    <section id="overview" className="scroll-mt-12 bg-[var(--surface)]">
      {/* Full-Bleed Editorial Hero Band — Symmetrical Vertical Alignment */}
      <div className="print-hero mx-auto max-w-[1120px] px-6 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Typography Column */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              {PROFILE.location} · {PROFILE.secondaryLocation}
            </p>

            <h1 className="mt-4 text-5xl font-semibold tracking-[-0.045em] text-[var(--ink)] sm:text-6xl lg:text-[4.75rem] lg:leading-[1.02]">
              {PROFILE.name}
            </h1>

            <p className="mt-4 text-xl font-medium tracking-[-0.02em] text-[var(--ink-strong)] sm:text-2xl lg:text-[1.625rem] lg:leading-[1.28]">
              {PROFILE.title}
            </p>

            <p className="mt-3 text-sm text-[var(--ink-muted)] sm:text-[15px]">
              Based in {PROFILE.location} · Secondary: {PROFILE.secondaryLocation}
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              {PROFILE.languagesSummary}
            </p>

            {/* Print-Only Inline Contact Line */}
            <div className="print-only mt-3 border-t border-b border-[var(--hairline)] py-1.5 font-mono text-[8.5pt] text-[var(--ink-secondary)]">
              <span>{PROFILE.email}</span>
              <span className="mx-2">·</span>
              <span>{PROFILE.linkedinHandle}</span>
              <span className="mx-2">·</span>
              <span>
                {PROFILE.location} / {PROFILE.secondaryLocation}
              </span>
            </div>

            <p className="mt-7 max-w-[580px] text-base leading-[1.68] text-[var(--ink-secondary)] sm:text-[17px] sm:leading-[1.72]">
              {PROFILE.summary}
            </p>

            {/* Classic Apple CTA Row: One Slim Pill + Clean Chevron Links */}
            <div className="no-print mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-[14px] font-medium tracking-[-0.01em] text-[var(--accent-ink)] transition-opacity duration-200 hover:opacity-85"
              >
                Get in Touch
              </a>

              <a
                href="#experience"
                className="group inline-flex items-center gap-0.5 text-[15px] font-medium tracking-[-0.01em] text-[var(--accent-link)] transition-opacity duration-200 hover:opacity-75"
              >
                <span>View Technical Profile</span>
                <ChevronRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-[15px] font-medium tracking-[-0.01em] text-[var(--ink-muted)] transition-colors duration-200 hover:text-[var(--ink)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                />
              </a>
            </div>
          </div>

          {/* Symmetrically Aligned Frameless Studio Portrait */}
          <div className="portrait-entrance relative mx-auto w-full max-w-[380px] sm:max-w-[420px] lg:col-span-5 lg:max-w-none">
            <div className="print-portrait overflow-hidden rounded-[24px] bg-[#d6dae8] dark:bg-[#1a1d26]">
              <img
                src={PROFILE.portraitSrc}
                alt="Michel Akl — Electrical Engineer and PMP-certified Project Leader"
                width={1200}
                height={1800}
                loading="eager"
                decoding="async"
                className="portrait-image block aspect-[4/5] w-full object-cover object-[center_14%]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full-Bleed Obsidian Keynote Impact Band (Zero Cards) */}
      <div className="keynote-band bg-[var(--surface-keynote)] text-white">
        <div
          ref={metricsRef}
          className="print-container mx-auto max-w-[1120px] px-6 py-16 sm:py-20 lg:py-24"
        >
          <div className="print-metrics grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/12">
            {METRICS.map((metric, idx) => (
              <div
                key={metric.index}
                style={{ transitionDelay: `${idx * 80}ms` }}
                className={`reveal print-avoid-break lg:px-8 first:lg:pl-0 last:lg:pr-0 ${
                  metricsVisible ? 'is-visible' : ''
                }`}
              >
                <p className="keynote-metric-value font-[var(--font-display)] text-4xl font-semibold tracking-[-0.035em] sm:text-[2.75rem] sm:leading-none">
                  {metric.stat}
                </p>
                <p className="mt-4 text-[15px] font-medium tracking-[-0.01em] text-white">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#a1a1a6]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
