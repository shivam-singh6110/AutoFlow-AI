import { ChartIcon } from '../assets/icons.jsx';

const stats = [
  { label: 'Customers processed', value: '10,247', change: '+12%' },
  { label: 'Duplicates removed', value: '1,834', change: 'Auto' },
  { label: 'Monthly revenue', value: '₹42.6L', change: '+8.3%' },
  { label: 'Reports sent', value: '156', change: 'This week' },
];

export default function Dashboard() {
  return (
    <div className="py-16 md:py-24">
      <div className="container">
        <header className="mx-auto max-w-2xl text-center">
          <h2 id="dashboard-heading" className="section-heading">
            Your data command center
          </h2>
          <p className="section-subheading mx-auto">
            Monitor automations, track revenue insights, and watch reports flow to stakeholders —
            without touching a single spreadsheet cell.
          </p>
        </header>

        <div className="mt-12 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="flex items-center gap-2 border-b border-[var(--color-border)] px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-red-400/80" aria-hidden="true" />
            <span className="h-3 w-3 rounded-full bg-yellow-400/80" aria-hidden="true" />
            <span className="h-3 w-3 rounded-full bg-green-400/80" aria-hidden="true" />
            <span className="ml-2 text-xs text-[var(--color-text-muted)]">AutoFlow Dashboard</span>
          </div>

          <div className="grid gap-4 p-4 md:grid-cols-4 md:p-6">
            {stats.map((stat) => (
              <article
                key={stat.label}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-4"
              >
                <p className="text-xs text-[var(--color-text-muted)]">{stat.label}</p>
                <p className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-emerald-400">{stat.change}</p>
              </article>
            ))}
          </div>

          <div className="grid gap-4 border-t border-[var(--color-border)] p-4 md:grid-cols-2 md:p-6">
            <article className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold">Revenue trend</h3>
                <ChartIcon className="h-5 w-5 text-[var(--color-primary)]" />
              </div>
              <div className="flex h-32 items-end gap-2" role="img" aria-label="Bar chart showing revenue trend">
                {[40, 55, 45, 70, 60, 85, 75, 90].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-sm transition-all duration-[180ms] ease-out hover:opacity-80"
                    style={{
                      height: `${h}%`,
                      background: i === 7 ? 'var(--color-accent-gradient)' : 'rgba(99,102,241,0.35)',
                    }}
                  />
                ))}
              </div>
            </article>

            <article className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-5">
              <h3 className="text-sm font-semibold">Recent automations</h3>
              <ul className="mt-4 space-y-3">
                {[
                  'CRM sync completed — 2,341 records',
                  'Top 50 customers report generated',
                  'Weekly revenue email sent to manager',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[var(--color-text-muted)]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
