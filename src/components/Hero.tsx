import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Compass,
  Globe,
  GraduationCap,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { METRICS, PROFILE } from '../data/resume';

const METRIC_ICONS = [Award, GraduationCap, Globe, Compass] as const;

export function Hero() {
  return (
    <section
      id="overview"
      className="print-hero hero-backdrop scroll-mt-20 overflow-hidden border-b border-[var(--hairline)]"
    >
      {/* Subtle Masked Architectural Grid */}
      <div
        className="no-print hero-grid-overlay pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />

      <div className="print-container relative mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-24 lg:pb-24">
        {/* Asymmetric Hero Layout */}
        <div className="print-grid-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Identity & Narrative (7 cols) */}
          <div className="lg:col-span-7">
            {/* Refined Availability Pill */}
            <div className="no-print mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--hairline)] bg-[var(--surface-card)]/90 px-3.5 py-1.5 shadow-xs backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-slate-500/60 opacity-75 dark:bg-slate-300/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2C3E50] dark:bg-slate-200" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-[var(--ink-secondary)]">
                {PROFILE.location} · Open to EU &amp; International Roles
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-[-0.035em] text-[var(--ink)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]">
              {PROFILE.name}
            </h1>

            <p className="mt-3.5 text-base font-medium tracking-[-0.01em] text-[var(--accent-slate)] dark:text-slate-300 sm:text-lg">
              {PROFILE.title}
            </p>

            {/* Location & Languages Badges */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs text-[var(--ink-muted)] sm:text-[13px]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--surface-canvas)] px-3 py-1 font-medium text-[var(--ink-secondary)]">
                <MapPin
                  className="h-3.5 w-3.5 text-[var(--accent-slate)] dark:text-slate-300"
                  strokeWidth={1.75}
                />
                <span>Based in {PROFILE.location}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--surface-canvas)] px-3 py-1 font-medium text-[var(--ink-secondary)]">
                <Globe
                  className="h-3.5 w-3.5 text-[var(--accent-slate)] dark:text-slate-300"
                  strokeWidth={1.75}
                />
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
            <p className="mt-7 max-w-2xl text-[15px] leading-[1.78] text-[var(--ink-secondary)] sm:text-base sm:leading-[1.8]">
              {PROFILE.summary}
            </p>

            {/* Primary CTAs */}
            <div className="no-print mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-ink)] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
              >
                <span>Get in Touch</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </a>

              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-card)] px-6 py-3 text-sm font-medium text-[var(--ink)] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--ink)]/30 hover:bg-[var(--surface-canvas)] hover:shadow-sm"
              >
                <span>View Technical Profile</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-[var(--ink-muted)] transition-colors duration-200 hover:bg-[var(--accent-soft)] hover:text-[var(--ink)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </a>
            </div>
          </div>

          {/* Right Sculpted Executive Dossier Bento Card (5 cols) */}
          <aside className="no-print lg:col-span-5">
            <div className="elevated-card overflow-hidden rounded-2xl">
              {/* Top Slate Gradient Header */}
              <div className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#2C3E50] px-6 py-5 text-white dark:from-[#161C27] dark:via-[#1E2534] dark:to-[#242D3E]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-300">
                    <ShieldCheck className="h-3.5 w-3.5 text-slate-200" strokeWidth={1.75} />
                    <span>Executive Dossier</span>
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] text-slate-100">
                    REV 2026
                  </span>
                </div>
                <p className="mt-3 font-[var(--font-display)] text-lg font-semibold tracking-tight text-white">
                  Technical &amp; Delivery Profile
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Complex System Integration · Maritime Retrofits · Automation
                </p>
              </div>

              {/* Specification Rows */}
              <dl className="divide-y divide-[var(--hairline)] px-6 py-2">
                {PROFILE.dossierSpecs.map((spec) => (
                  <div
                    key={spec.key}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                      {spec.key}
                    </dt>
                    <dd className="text-right text-xs font-semibold text-[var(--ink)] sm:text-[13px]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>

        {/* Key Metrics / Impact Strip (4 Sculpted Bento Cards) */}
        <div className="print-metrics mt-14 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((metric, idx) => {
            const Icon = METRIC_ICONS[idx] ?? Award;
            return (
              <div
                key={metric.index}
                className="print-avoid-break elevated-card elevated-card-lift group rounded-2xl p-5 sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="no-print flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-subtle)] text-[var(--accent-slate)] transition-colors duration-200 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)] dark:text-slate-300">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.1em] text-[var(--ink-muted)]">
                    {metric.index}
                  </span>
                </div>
                <p className="mt-4 font-[var(--font-display)] text-base font-bold tracking-tight text-[var(--ink)]">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {metric.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
