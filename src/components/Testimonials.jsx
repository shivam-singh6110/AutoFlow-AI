const testimonials = [
  {
    quote:
      'We used to spend every Friday cleaning CRM exports. AutoFlow AI does it in minutes — our team reclaimed 12 hours a week.',
    name: 'Priya Sharma',
    role: 'Sales Director, TechScale',
    initials: 'PS',
  },
  {
    quote:
      'The revenue reports and charts go straight to my inbox. I finally have time to coach my reps instead of wrestling spreadsheets.',
    name: 'Marcus Chen',
    role: 'VP Sales, DataPulse',
    initials: 'MC',
  },
  {
    quote:
      '10,000 customer rows, deduped and ranked by revenue, with a chart attached — all before my morning coffee. Game changer.',
    name: 'Elena Rodriguez',
    role: 'Account Executive, CloudNine',
    initials: 'ER',
  },
];

export default function Testimonials() {
  return (
    <div className="py-16 md:py-24">
      <div className="container">
        <header className="mx-auto max-w-2xl text-center">
          <h2 id="testimonials-heading" className="section-heading">
            Loved by sales teams everywhere
          </h2>
          <p className="section-subheading mx-auto">
            Real stories from teams who replaced manual data work with intelligent automation.
          </p>
        </header>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <blockquote
              key={t.name}
              className="hover-lift flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
            >
              <p className="flex-1 text-sm leading-relaxed text-[var(--color-text-muted)]">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-6 flex items-center gap-3 border-t border-[var(--color-border)] pt-4">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ background: 'var(--color-accent-gradient)' }}
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div>
                  <cite className="not-italic text-sm font-semibold">{t.name}</cite>
                  <p className="text-xs text-[var(--color-text-muted)]">{t.role}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </div>
  );
}
