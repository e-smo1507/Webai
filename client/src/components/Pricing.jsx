
import { useState } from "react";
import "./Pricing.css";

const pricingPlans = [
  {
    name: "Starter",
    monthly: 4999,
    yearly: 3999,
    description: "Perfect for individuals and small businesses.",
    features: [
      "Responsive Website",
      "Modern UI Design",
      "Basic SEO Optimization",
      "Contact Form",
      "Technical Support"
    ]
  },
  {
    name: "Professional",
    monthly: 9999,
    yearly: 7999,
    description: "Everything you need to grow your business.",
    features: [
      "Everything in Starter",
      "Advanced Web Development",
      "Custom Functionality",
      "Database Integration",
      "Priority Support"
    ],
    popular: true
  },
  {
    name: "Enterprise",
    monthly: 19999,
    yearly: 15999,
    description: "Advanced solutions for ambitious businesses.",
    features: [
      "Custom Software Solutions",
      "Advanced Integrations",
      "Scalable Architecture",
      "Dedicated Support",
      "Performance Optimization"
    ]
  }
];

function Pricing() {

  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="pricing-section" id="pricing">

      <div className="pricing-container">

        <div className="pricing-heading">

          <span className="section-label">
            — OUR PRICING
          </span>

          <h2>
            Simple Pricing.
            <span> Powerful Results.</span>
          </h2>

          <p>
            Choose the right solution for your business.
            No unnecessary complexity.
          </p>

          <div className="pricing-toggle">

            <span className={!isYearly ? "active" : ""}>
              Monthly
            </span>

            <button
              className={`toggle-switch ${isYearly ? "yearly" : ""}`}
              onClick={() => setIsYearly(!isYearly)}
              aria-label="Toggle yearly pricing"
              aria-pressed={isYearly}
            >
              <span></span>
            </button>

            <span className={isYearly ? "active" : ""}>
              Yearly
            </span>

            <small>Save 20%</small>

          </div>

        </div>

        <div className="pricing-grid">

          {pricingPlans.map((plan, index) => (

            <div
              className={`pricing-card ${
                plan.popular ? "popular-plan" : ""
              }`}
              key={plan.name}
            >

              {plan.popular && (
                <div className="popular-badge">
                  MOST POPULAR
                </div>
              )}

              <div className="pricing-number">
                0{index + 1}
              </div>

              <h3>{plan.name}</h3>

              <p className="plan-description">
                {plan.description}
              </p>

              <div className="price">

                <span className="currency">₹</span>

                {(
                  isYearly
                    ? plan.yearly
                    : plan.monthly
                ).toLocaleString("en-IN")}

                <span className="price-duration">
                  / month
                </span>

              </div>

              <p className="billing-note">
                {isYearly
                  ? "Billed annually"
                  : "Billed monthly"}
              </p>

              <div className="pricing-divider"></div>

              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <span>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="pricing-button">
                Choose Plan <span>↗</span>
              </button>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Pricing;
