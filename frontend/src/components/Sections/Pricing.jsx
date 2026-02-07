function Pricing() {
  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <div className="pricing-header">
          <h2 className="section-title heading-gradient-underline">Simple, transparent pricing</h2>
          <p className="section-subtitle">
            Choose the plan that&apos;s right for you
          </p>
        </div>
        <div className="pricing-grid">
          <div className="pricing-card">
            <h3 className="pricing-tier">Starter</h3>
            <div className="pricing-price">
              <span className="price-amount">$29</span>
              <span className="price-period">/month</span>
            </div>
            <p className="pricing-description">
              Perfect for getting started
            </p>
            <ul className="pricing-features">
              <li>Up to 5 projects</li>
              <li>10GB storage</li>
              <li>Email support</li>
            </ul>
            <a href="#contact" className="pricing-button">Get Started</a>
          </div>
          <div className="pricing-card pricing-card-featured">
            <div className="featured-badge">Most Popular</div>
            <h3 className="pricing-tier">Professional</h3>
            <div className="pricing-price">
              <span className="price-amount">$79</span>
              <span className="price-period">/month</span>
            </div>
            <p className="pricing-description">
              For growing businesses
            </p>
            <ul className="pricing-features">
              <li>Unlimited projects</li>
              <li>100GB storage</li>
              <li>Priority support</li>
              <li>Advanced analytics</li>
            </ul>
            <a href="#contact" className="pricing-button pricing-button-featured">Get Started</a>
          </div>
          <div className="pricing-card">
            <h3 className="pricing-tier">Enterprise</h3>
            <div className="pricing-price">
              <span className="price-amount">Custom</span>
            </div>
            <p className="pricing-description">
              For large organizations
            </p>
            <ul className="pricing-features">
              <li>Everything in Professional</li>
              <li>Custom integrations</li>
              <li>Dedicated support</li>
              <li>SLA guarantee</li>
            </ul>
            <a href="#contact" className="pricing-button">Contact Sales</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing
