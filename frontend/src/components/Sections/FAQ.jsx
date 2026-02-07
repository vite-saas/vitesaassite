function FAQ() {
  return (
    <section id="faq" className="faq">
      <div className="container">
        <div className="faq-header">
          <h2 className="section-title heading-gradient-underline">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Everything you need to know about our platform
          </p>
        </div>
        <div className="faq-list">
          <div className="faq-item">
            <h3 className="faq-question">What is included in the free trial?</h3>
            <p className="faq-answer">
              Our free trial includes full access to all features for 14 days. No credit card required.
              You can explore all functionality, create projects, and invite team members during this period.
            </p>
          </div>
          <div className="faq-item">
            <h3 className="faq-question">Can I cancel my subscription anytime?</h3>
            <p className="faq-answer">
              Yes, you can cancel your subscription at any time with no penalty. Your access will continue
              until the end of your current billing period, and you won&apos;t be charged again.
            </p>
          </div>
          <div className="faq-item">
            <h3 className="faq-question">How does data migration work?</h3>
            <p className="faq-answer">
              We provide free data migration assistance for all new customers. Our team will help you
              import your existing data from popular tools like Trello, Asana, or Jira. The process typically
              takes 1-2 business days.
            </p>
          </div>
          <div className="faq-item">
            <h3 className="faq-question">Is my data secure?</h3>
            <p className="faq-answer">
              Absolutely. We use enterprise-grade encryption, regular security audits, and comply with
              SOC 2 Type II standards. Your data is stored in secure data centers with 99.9% uptime guarantee.
            </p>
          </div>
          <div className="faq-item">
            <h3 className="faq-question">Do you offer custom integrations?</h3>
            <p className="faq-answer">
              Yes, custom integrations are available for Enterprise plans. Our team can build custom
              integrations with your existing tools and systems. Contact our sales team to discuss your needs.
            </p>
          </div>
          <div className="faq-item">
            <h3 className="faq-question">What kind of support do you provide?</h3>
            <p className="faq-answer">
              Support varies by plan. Starter includes email support, Professional includes priority
              support with faster response times, and Enterprise includes 24/7 phone support with a
              dedicated account manager.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
