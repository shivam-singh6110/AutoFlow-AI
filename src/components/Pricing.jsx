import { memo, useCallback, useEffect, useRef } from 'react';
import {
  PRICING_CONFIG,
  computePrice,
  formatPrice,
  getBillingPeriodLabel,
} from '../config/pricingMatrix.js';
import { CheckIcon } from '../assets/icons.jsx';

function PricingComponent() {
  const currencyRef = useRef('INR');
  const billingRef = useRef('monthly');
  const priceRefs = useRef({});
  const periodRefs = useRef({});
  const annualBadgeRef = useRef(null);
  const monthlyToggleRef = useRef(null);
  const annualToggleRef = useRef(null);

  const updateToggleUI = useCallback(() => {
    const isAnnual = billingRef.current === 'annual';
    if (monthlyToggleRef.current) {
      monthlyToggleRef.current.setAttribute('aria-pressed', String(!isAnnual));
      monthlyToggleRef.current.classList.toggle('is-active', !isAnnual);
    }
    if (annualToggleRef.current) {
      annualToggleRef.current.setAttribute('aria-pressed', String(isAnnual));
      annualToggleRef.current.classList.toggle('is-active', isAnnual);
    }
    if (annualBadgeRef.current) {
      annualBadgeRef.current.hidden = !isAnnual;
    }
  }, []);

  const updateAllPrices = useCallback(() => {
    const currency = currencyRef.current;
    const billing = billingRef.current;
    const period = getBillingPeriodLabel(billing);

    PRICING_CONFIG.tiers.forEach((tier) => {
      const priceEl = priceRefs.current[tier.id];
      const periodEl = periodRefs.current[tier.id];
      if (priceEl) {
        priceEl.textContent = formatPrice(computePrice(tier.baseRate, currency, billing), currency);
      }
      if (periodEl) {
        periodEl.textContent = period;
      }
    });
  }, []);

  useEffect(() => {
    updateAllPrices();
    updateToggleUI();
  }, [updateAllPrices, updateToggleUI]);

  const handleBillingChange = useCallback(
    (cycle) => {
      if (billingRef.current === cycle) return;
      billingRef.current = cycle;
      updateToggleUI();
      updateAllPrices();
    },
    [updateAllPrices, updateToggleUI]
  );

  const handleCurrencyChange = useCallback(
    (event) => {
      currencyRef.current = event.target.value;
      updateAllPrices();
    },
    [updateAllPrices]
  );

  return (
    <div className="pricing-section">
      <div className="container">
        <header className="mx-auto max-w-2xl text-center">
          <h2 id="pricing-heading" className="section-heading">
            Simple, transparent pricing
          </h2>
          <p className="section-subheading mx-auto">
            Choose the plan that fits your team. All prices computed dynamically with regional
            tariffs and annual discounts.
          </p>
        </header>

        <div className="pricing-controls">
          <div className="pricing-toggle-group" role="group" aria-label="Billing cycle">
            <button
              type="button"
              ref={monthlyToggleRef}
              className="pricing-toggle-btn is-active"
              aria-pressed="true"
              onClick={() => handleBillingChange('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              ref={annualToggleRef}
              className="pricing-toggle-btn"
              aria-pressed="false"
              onClick={() => handleBillingChange('annual')}
            >
              Annual
            </button>
          </div>

          <label className="pricing-currency-label">
            <span>Currency</span>
            <select
              defaultValue="INR"
              onChange={handleCurrencyChange}
              className="pricing-currency-select"
              aria-label="Select currency"
            >
              {Object.keys(PRICING_CONFIG.currencies).map((code) => (
                <option key={code} value={code}>
                  {code} ({PRICING_CONFIG.currencies[code].symbol})
                </option>
              ))}
            </select>
          </label>
        </div>

        <p ref={annualBadgeRef} hidden className="pricing-discount-badge">
          {PRICING_CONFIG.billing.annual.discountLabel}
        </p>

        <div className="pricing-grid">
          {PRICING_CONFIG.tiers.map((tier) => (
            <article
              key={tier.id}
              className={`pricing-card${tier.highlighted ? ' pricing-card--highlighted' : ''}`}
            >
              {tier.highlighted && (
                <span className="pricing-card-badge">Most popular</span>
              )}

              <h3 className="pricing-card-title">{tier.name}</h3>
              <p className="pricing-card-desc">{tier.description}</p>

              <div className="pricing-card-price-row">
                <span
                  ref={(el) => {
                    priceRefs.current[tier.id] = el;
                  }}
                  className="pricing-card-price"
                  aria-live="polite"
                />
                <span
                  ref={(el) => {
                    periodRefs.current[tier.id] = el;
                  }}
                  className="pricing-card-period"
                />
              </div>

              <ul className="pricing-card-features">
                {tier.features.map((feature) => (
                  <li key={feature} className="pricing-card-feature">
                    <CheckIcon className="h-4 w-4" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`pricing-card-cta ${
                  tier.highlighted
                    ? 'pricing-card-cta--highlighted'
                    : 'pricing-card-cta--default'
                }`}
              >
                Get started
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

const Pricing = memo(PricingComponent);
export default Pricing;
