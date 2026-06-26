export const PRICING_CONFIG = {
  billing: {
    monthly: { multiplier: 1, label: 'Monthly' },
    annual: { multiplier: 0.8, label: 'Annual', discountLabel: 'Save 20%' },
  },
  currencies: {
    INR: { symbol: '₹', tariff: 1.0, locale: 'en-IN' },
    USD: { symbol: '$', tariff: 0.012, locale: 'en-US' },
    EUR: { symbol: '€', tariff: 0.011, locale: 'de-DE' },
  },
  tiers: [
    {
      id: 'starter',
      name: 'Starter',
      baseRate: 999,
      description: 'For individuals automating basic reports',
      features: [
        'Up to 5 automations / month',
        'Excel & CSV import',
        'Duplicate data cleaning',
        'Basic chart generation',
        'Email support',
      ],
      highlighted: false,
    },
    {
      id: 'pro',
      name: 'Pro',
      baseRate: 2499,
      description: 'For sales teams scaling data workflows',
      features: [
        'Unlimited automations',
        'CRM + Excel sync',
        'Top customer analytics',
        'Monthly revenue reports',
        'Auto email to managers',
        'Priority support',
      ],
      highlighted: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      baseRate: 4999,
      description: 'For orgs with complex data pipelines',
      features: [
        'Everything in Pro',
        'Custom AI workflows',
        'SSO & audit logs',
        'Dedicated success manager',
        'SLA & on-prem options',
        'API access',
      ],
      highlighted: false,
    },
  ],
};

export function computePrice(baseRate, currency, billingCycle) {
  const { tariff } = PRICING_CONFIG.currencies[currency];
  const { multiplier } = PRICING_CONFIG.billing[billingCycle];
  return Math.round(baseRate * tariff * multiplier);
}

export function formatPrice(amount, currency) {
  const { symbol, locale } = PRICING_CONFIG.currencies[currency];
  const formatted = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(amount);
  return `${symbol}${formatted}`;
}

export function getBillingPeriodLabel(billingCycle) {
  return billingCycle === 'annual' ? '/yr' : '/mo';
}
