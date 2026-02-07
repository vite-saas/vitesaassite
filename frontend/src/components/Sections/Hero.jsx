import Aurora from '../UI/Aurora'
import TextType from '../UI/TextType'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-background">
        <Aurora
          colorStops={["#0EA5E9", "#38BDF8", "#0EA5E9"]}
          blend={0.5}
          amplitude={1.0}
          speed={0.5}
        />
      </div>
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Build Something{' '}
            <TextType
              text={["Extraordinary", "Amazing", "Modern", "Powerful", "Innovative"]}
              typingSpeed={75}
              pauseDuration={2000}
              deletingSpeed={30}
              showCursor={true}
              cursorCharacter="|"
              className="gradient-text"
            />
          </h1>
          <p className="hero-subtitle">
            The all-in-one platform that helps you create, manage, and scale
            your business with ease. Start your journey today.
          </p>
          <div className="hero-cta">
            <a href="#contact" className="cta-button">Get Started Free</a>
            <a href="#contact" className="cta-button-secondary">Watch Demo</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
