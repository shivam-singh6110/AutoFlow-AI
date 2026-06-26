const logos = [
  { name: 'SalesForce', abbr: 'SF' },
  { name: 'HubSpot', abbr: 'HS' },
  { name: 'Microsoft', abbr: 'MS' },
  { name: 'Slack', abbr: 'SL' },
  { name: 'Notion', abbr: 'NT' },
  { name: 'Zapier', abbr: 'ZP' },
];

export default function Logos() {
  return (
    <div className="border-y border-[var(--color-border)] bg-[var(--color-surface)]/50 py-10">
      <div className="container">
        <p id="logos-heading" className="mb-8 text-center text-sm font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
          Trusted by data-driven sales teams worldwide
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-8 md:gap-12" aria-label="Partner logos">
          {logos.map((logo) => (
            <li key={logo.name}>
              <div
                className="flex h-10 w-20 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-xs font-bold tracking-wider text-[var(--color-text-muted)] transition-colors duration-[180ms] ease-out hover:border-[var(--color-primary)] hover:text-[var(--color-text)]"
                role="img"
                aria-label={logo.name}
              >
                {logo.abbr}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
