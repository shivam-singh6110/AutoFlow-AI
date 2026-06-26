const benefits = [
  {
    title: 'Before AutoFlow AI',
    variant: 'before',
    items: [
      'Receive 10,000-row Excel + CRM exports',
      'Manually clean duplicate customer records',
      'Spend hours finding top accounts',
      'Calculate revenue in scattered sheets',
      'Build charts and email the manager yourself',
    ],
  },
  {
    title: 'With AutoFlow AI',
    variant: 'after',
    items: [
      'Upload files or connect CRM in one step',
      'AI removes duplicates automatically',
      'Top customers ranked instantly',
      'Monthly revenue calculated in seconds',
      'Charts generated & report emailed on schedule',
    ],
  },
];

export default function Benefits() {
  return (
    <div className="border-y border-[var(--color-border)] bg-[var(--color-surface)]/30 py-16 md:py-24">
      <div className="container">
        <header className="mx-auto max-w-2xl text-center">
          <h2 id="benefits-heading" className="section-heading">
            From manual chaos to automated clarity
          </h2>
          <p className="section-subheading mx-auto">
            See how a sales team transforms their weekly reporting workflow with AutoFlow AI.
          </p>
        </header>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {benefits.map((col) => (
            <article
              key={col.title}
              className={`rounded-2xl border p-6 md:p-8 ${
                col.variant === 'after'
                  ? 'border-[var(--color-primary)]/40 bg-[var(--color-surface)]'
                  : 'border-[var(--color-border)] bg-[var(--color-background)]'
              }`}
            >
              <h3
                className={`font-[family-name:var(--font-heading)] text-lg font-bold ${
                  col.variant === 'after' ? 'gradient-text' : 'text-[var(--color-text-muted)]'
                }`}
              >
                {col.title}
              </h3>
              <ul className="mt-6 space-y-4">
                {col.items.map((item, i) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        col.variant === 'after'
                          ? 'bg-[var(--color-primary)]/20 text-[var(--color-primary-light)]'
                          : 'bg-red-500/15 text-red-400'
                      }`}
                      aria-hidden="true"
                    >
                      {col.variant === 'after' ? '✓' : i + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
