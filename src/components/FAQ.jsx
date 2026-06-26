const faqs = [
  {
    q: 'What file formats does AutoFlow AI support?',
    a: 'AutoFlow AI supports Excel (.xlsx, .xls), CSV, and direct CRM integrations including Salesforce and HubSpot. Upload files or connect your CRM — we handle the rest.',
  },
  {
    q: 'How does duplicate data cleaning work?',
    a: 'Our AI analyzes customer records across columns like email, phone, and company name to identify and merge duplicates intelligently — preserving the most complete record.',
  },
  {
    q: 'Can I schedule automated reports?',
    a: 'Yes. Set weekly or monthly schedules to generate revenue reports, charts, and email them to managers or stakeholders automatically.',
  },
  {
    q: 'Is my data secure?',
    a: 'All data is encrypted in transit and at rest. We are SOC 2 compliant and never use your data to train public models. Enterprise plans include SSO and audit logs.',
  },
  {
    q: 'What currencies are supported in pricing?',
    a: 'AutoFlow AI pricing is available in INR (₹), USD ($), and EUR (€) with regional tariff adjustments. Toggle billing between monthly and annual for a 20% discount.',
  },
];

export default function FAQ() {
  return (
    <div className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/30 py-16 md:py-24">
      <div className="container">
        <header className="mx-auto max-w-2xl text-center">
          <h2 id="faq-heading" className="section-heading">
            Frequently asked questions
          </h2>
          <p className="section-subheading mx-auto">
            Everything you need to know about automating your data workflows.
          </p>
        </header>

        <div className="mx-auto mt-12 max-w-2xl space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] transition-colors duration-[180ms] ease-out open:border-[var(--color-primary)]/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                {faq.q}
                <span
                  className="shrink-0 text-[var(--color-text-muted)] transition-transform duration-[180ms] ease-out group-open:rotate-180"
                  aria-hidden="true"
                >
                  ▾
                </span>
              </summary>
              <div className="accordion-panel overflow-hidden px-5 pb-4">
                <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
