export default function CTA() {
  return (
    <div className="py-16 md:py-24">
      <div className="container">
        <div
          className="relative overflow-hidden rounded-3xl border border-[var(--color-primary)]/30 px-6 py-12 text-center md:px-16 md:py-16"
          style={{
            background:
              'radial-gradient(ellipse 80% 80% at 50% 120%, rgba(99,102,241,0.2), transparent), var(--color-surface)',
          }}
        >
          <h2 id="cta-heading" className="section-heading mx-auto max-w-xl">
            Ready to automate your data workflow?
          </h2>
          <p className="section-subheading mx-auto mt-4">
            Join 2,400+ sales teams who stopped wrestling spreadsheets and started closing deals.
            Start your free 14-day trial — no credit card required.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#pricing"
              className="btn-primary inline-flex rounded-xl px-8 py-3.5 text-sm font-semibold text-white"
              style={{ background: 'var(--color-accent-gradient)' }}
            >
              Start free trial
            </a>
            <a
              href="#features"
              className="inline-flex rounded-xl border border-[var(--color-border)] px-8 py-3.5 text-sm font-semibold transition-colors duration-[180ms] ease-out hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-hover)]"
            >
              Explore features
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
