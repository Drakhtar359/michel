import { ArrowDownRight, ArrowUpRight, Globe, MapPin } from 'lucide-react';
import { METRICS, PROFILE } from '../data/resume';

export function Hero() {
  return (
    <section
      id="overview"
      className="print-hero arch-grid-bg scroll-mt-20 border-b border-[var(--hairline)]"
    >
      <div className="print-container mx-auto max-w-6xl px-6 pt-16 pb-14 sm:pt-20 sm:pb-16 lg:px-8 lg:pt-24 lg:pb-20">
        {/* Top Dossier Index Strip */}
        <div className="no-print mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline)] pb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-1.5 w-1.5 bg-[var(--accent-slate)] dark:bg-[var(--accent)]" />
            <span>SEC.01 // EXECUTIVE OVERVIEW</span>
          </div>
          <div className="flex items-center gap-4">
            <span>DOSSIER · REV 2026</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">EU / INTERNATIONAL</span>
          </div>
        </div>

        {/* Asymmetric Editorial Hero Grid */}
        <div className="print-grid-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Identity & Summary (8 cols) */}
          <div className="lg:col-span-8">
            <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              {PROFILE.name}
            </h1>

            <p className="mt-3 font-mono text-sm font-medium tracking-tight text-[var(--accent-slate)] dark:text-[var(--accent)] sm:text-[15px]">
              {PROFILE.title}
            </p>

            {/* Location & Languages Bar */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--ink-muted)] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent-slate)] dark:text-[var(--accent)]" strokeWidth={1.75} />
                <span>Based in {PROFILE.location}</span>
              </span>
              <span className="hidden h-3 w-[1px] bg-[var(--hairline-strong)] sm:inline-block" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 shrink-0 text-[var(--accent-slate)] dark:text-[var(--accent)]" strokeWidth={1.75} />
                <span>{PROFILE.languagesSummary}</span>
              </span>
            </div>

            {/* Print-Only Direct Contact Bar */}
            <div className="print-only mt-2 border-t border-b border-[var(--hairline)] py-1.5 font-mono text-[8.5pt] text-[var(--ink-secondary)]">
              <span>{PROFILE.email}</span>
              <span className="mx-2">·</span>
              <span>{PROFILE.linkedinHandle}</span>
              <span className="mx-2">·</span>
              <span>{PROFILE.locationFull}</span>
            </div>

            {/* Executive Summary */}
            <p className="mt-7 max-w-2xl text-[15px] leading-[1.72] text-[var(--ink-secondary)] sm:text-base sm:leading-[1.75]">
              {PROFILE.summary}
            </p>

            {/* Primary CTAs */}
            <div className="no-print mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--surface)] transition-colors duration-150 hover:border-[var(--accent-slate)] hover:bg-[var(--accent-slate)] hover:text-white"
              >
                <span>Get in Touch</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
              </a>

              <a
                href="#experience"
                className="inline-flex items-center gap-2 border border-[var(--hairline-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors duration-150 hover:border-[var(--ink)] hover:bg-[var(--surface-subtle)]"
              >
                <span>View Technical Profile</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink-muted)] transition-colors duration-150 hover:text-[var(--ink)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {/* Right Engineering Title-Block Specification Card (4 cols) */}
          <aside className="no-print lg:col-span-4 lg:flex lg:flex-col lg:justify-end">
            <div className="border border-[var(--hairline)] bg-[var(--surface)]">
              <div className="flex items-center justify-between border-b border-[var(--hairline)] bg-[var(--surface-subtle)] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <span>SPECIFICATION BLOCK</span>
                <span>REF. MA-EE</span>
              </div>
              <dl className="divide-y divide-[var(--hairline)]">
                {PROFILE.dossierSpecs.map((spec) => (
                  <div
                    key={spec.key}
                    className="grid grid-cols-12 items-baseline gap-2 px-4 py-2.5"
                  >
                    <dt className="col-span-5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                      {spec.key}
                    </dt>
                    <dd className="col-span-7 text-right text-xs font-medium text-[var(--ink)]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>

        {/* Key Metrics / Impact Strip (4-Column Hairline Grid) */}
        <div className="mt-14 border border-[var(--hairline)] bg-[var(--surface)] sm:mt-16">
          <div className="print-metrics grid grid-cols-1 divide-y divide-[var(--hairline)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
            {METRICS.map((metric, idx) => (
              <div
                key={metric.index}
                className={`print-avoid-break group p-5 transition-colors duration-150 hover:bg-[var(--surface-subtle)] sm:p-6 ${
                  idx % 2 === 0 ? 'sm:border-r sm:border-[var(--hairline)]' : ''
                } ${
                  idx < 2 ? 'sm:border-b sm:border-[var(--hairline)] lg:border-b-0' : ''
                } ${
                  idx < METRICS.length - 1 ? 'lg:border-r lg:border-[var(--hairline)]' : ''
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  <span>IDX.{metric.index}</span>
                  <span className="h-1 w-4 bg-[var(--hairline-strong)] transition-colors duration-150 group-hover:bg-[var(--accent-slate)] dark:group-hover:bg-[var(--accent)]" />
                </div>
                <p className="mt-3 text-base font-semibold tracking-tight text-[var(--ink)]">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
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
