function HowItWorks() {
  return (
    <section id="how-it-works" className="how-it-works">
      <div className="container">
        <div className="how-it-works-header">
          <h2 className="section-title heading-gradient-underline">How It Works</h2>
          <p className="section-subtitle">
            Get started in minutes with our simple, intuitive platform
          </p>
        </div>
        <div className="how-it-works-steps">
          <div className="step-card">
            <div className="step-number">01</div>
            <h3 className="step-title">Sign Up & Setup</h3>
            <p className="step-description">
              Create your account in seconds. No credit card required.
              Connect your existing tools or start fresh with our integrated workspace.
            </p>
          </div>
          <div className="step-card">
            <div className="step-number">02</div>
            <h3 className="step-title">Customize Your Workspace</h3>
            <p className="step-description">
              Tailor the platform to your needs. Set up projects, teams, and workflows
              that match your business processes. Import your data seamlessly.
            </p>
          </div>
          <div className="step-card">
            <div className="step-number">03</div>
            <h3 className="step-title">Start Building</h3>
            <p className="step-description">
              Launch your projects with powerful tools at your fingertips.
              Collaborate with your team, track progress, and scale as you grow.
            </p>
          </div>
        </div>
        <div className="how-it-works-cta">
          <a href="#contact" className="cta-button">Get Started Today</a>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
