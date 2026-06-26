import { SparkIcon } from '../assets/icons.jsx';

export default function Hero() {
  return (
    <div className="relative overflow-hidden pb-16 pt-12 md:pb-24 md:pt-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% -20%, rgba(99,102,241,0.35), transparent)',
        }}
      />

      <div className="container relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1.5 text-sm text-[var(--color-text-muted)]">
            <SparkIcon className="h-4 w-4 text-[var(--color-primary)]" />
            AI-powered data automation for sales teams
          </div>

          <h1
            id="hero-heading"
            className="font-[family-name:var(--font-heading)] text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl"
          >
            Stop spending hours on{' '}
            <span className="gradient-text">spreadsheets &amp; reports</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-text-muted)]">
            AutoFlow AI automates repetitive data tasks — clean 10,000-row Excel files, sync CRM
            data, calculate revenue, generate charts, and email your manager. All in one click.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#cta"
              className="btn-primary inline-flex items-center rounded-xl px-6 py-3 text-sm font-semibold text-white"
              style={{ background: 'var(--color-accent-gradient)' }}
            >
              Start automating free
            </a>
            <a
              href="#dashboard"
              className="inline-flex items-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-3 text-sm font-semibold transition-colors duration-[180ms] ease-out hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-hover)]"
            >
              See it in action
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[var(--color-border)] pt-8">
            <div>
              <dt className="text-sm text-[var(--color-text-muted)]">Rows processed</dt>
              <dd className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold">10M+</dd>
            </div>
            <div>
              <dt className="text-sm text-[var(--color-text-muted)]">Time saved</dt>
              <dd className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold">85%</dd>
            </div>
            <div>
              <dt className="text-sm text-[var(--color-text-muted)]">Teams</dt>
              <dd className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold">2,400+</dd>
            </div>
          </dl>
        </div>

        <div className="relative" aria-hidden="true">
          <div
            className="hover-lift rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-2xl"
            style={{ boxShadow: 'var(--shadow-glow)' }}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-[var(--color-text-muted)]">
                Sales Report — AutoFlow
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                Running
              </span>
            </div>

            <div className="space-y-3">
              {[
                { label: 'Cleaning duplicate customers', progress: 100 },
                { label: 'Identifying top 50 accounts', progress: 100 },
                { label: 'Calculating monthly revenue', progress: 78 },
                { label: 'Generating charts & emailing manager', progress: 45 },
              ].map((task) => (
                <div key={task.label} className="rounded-lg bg-[var(--color-background)] p-3">
                  <div className="mb-2 flex justify-between text-xs">
                    <span className="text-[var(--color-text-muted)]">{task.label}</span>
                    <span className="font-medium">{task.progress}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[var(--color-surface-hover)]">
                    <div
                      className="h-full rounded-full transition-all duration-[350ms] ease-in-out"
                      style={{
                        width: `${task.progress}%`,
                        background: 'var(--color-accent-gradient)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
