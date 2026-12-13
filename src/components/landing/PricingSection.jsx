import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/Pricing.css';

const PLANS = [
  {
    name: 'Starter',
    description: 'Everything students need to explore career tracks and daily work routines.',
    monthlyPrice: '₹0',
    yearlyPrice: '₹0',
    monthlyPeriod: 'forever',
    yearlyPeriod: 'forever',
    popular: false,
    ctaLabel: 'Start free →',
    ctaTo: '/careers',
    ctaVariant: 'gold',
    features: [
      'All 14 interactive career simulators',
      'Skills roadmap & salary growth charts',
      'Daily routine & 10-year timelines',
      'Save & compare bookmark tracks'
    ]
  },
  {
    name: 'Pro Learner',
    description: 'For job seekers actively preparing resumes, portfolios, and tech interviews.',
    monthlyPrice: '₹499',
    yearlyPrice: '₹4,190',
    monthlyPeriod: '/month',
    yearlyPeriod: '/year',
    popular: true,
    ctaLabel: 'Get started →',
    ctaTo: '/signup',
    ctaVariant: 'rose',
    features: [
      'Everything in Starter, plus:',
      'Unlimited AI Career Mentor sessions',
      'ATS Resume & GitHub match analyzer',
      'Role-specific interview prep checklists',
      'Live Dev.to industry trend feeds'
    ]
  },
  {
    name: 'Campus & Teams',
    description: 'Built for colleges, coding bootcamps, and placement cells across India.',
    monthlyPrice: '₹2,499',
    yearlyPrice: '₹20,990',
    monthlyPeriod: '/month',
    yearlyPeriod: '/year',
    popular: false,
    ctaLabel: 'Talk with mentor →',
    ctaTo: '/mentor',
    ctaVariant: 'gold',
    features: [
      'Everything in Pro Learner',
      'Batch career readiness benchmarks',
      'Curated project roadmaps per cohort',
      'Priority onboarding & custom tracks'
    ]
  }
];

function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="pricing-section" id="pricing">
      <div className="pricing-header">
        <div style={{ marginBottom: '16px' }}>
          <span className="neo-eyebrow">Pricing</span>
        </div>
        <h2 className="section-title">
          Simple plans with <span className="neo-highlight-rose">no</span> hidden fees
        </h2>
        <p className="section-subtitle" style={{ marginBottom: 0 }}>
          Start simulating your tech career for free in India. Upgrade only when you want unlimited mentor guidance.
        </p>
      </div>

      <div className="pricing-toggle-row">
        <span
          className={`pricing-toggle-label ${!isYearly ? 'active' : ''}`}
          onClick={() => setIsYearly(false)}
        >
          Monthly
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={isYearly}
          aria-label="Toggle annual billing"
          className="pricing-switch"
          onClick={() => setIsYearly((prev) => !prev)}
        >
          <span className="pricing-switch-thumb" />
        </button>
        <span
          className={`pricing-toggle-label ${isYearly ? 'active' : ''}`}
          onClick={() => setIsYearly(true)}
        >
          Yearly
        </span>
        <span className="pricing-save-badge">SAVE 30%</span>
      </div>

      <div className="pricing-grid">
        {PLANS.map((plan) => (
          <article
            key={plan.name}
            className={`pricing-card ${plan.popular ? 'pricing-card--popular' : ''}`}
          >
            {plan.popular ? (
              <div className="pricing-card-popular-banner">Most popular</div>
            ) : (
              <div className="pricing-card-topbar" aria-hidden="true" />
            )}

            <div className="pricing-card-body">
              <h3 className="pricing-plan-name">{plan.name}</h3>
              <p className="pricing-plan-desc">{plan.description}</p>

              <div className="pricing-price-row">
                <span className="pricing-amount">
                  {isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                </span>
                <span className="pricing-period">
                  {isYearly ? plan.yearlyPeriod : plan.monthlyPeriod}
                </span>
              </div>

              <ul className="pricing-features">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="pricing-feature-item">
                    <span className="pricing-check-box" aria-hidden="true">✓</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={plan.ctaTo}
                className={`pricing-cta pricing-cta--${plan.ctaVariant}`}
              >
                {plan.ctaLabel}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default PricingSection;
