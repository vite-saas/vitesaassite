function Navbar({ scrollY, mobileMenuOpen, toggleMobileMenu, closeMobileMenu }) {
  return (
    <nav className={`navbar ${scrollY > 50 ? 'navbar-scrolled' : ''}`}>
      <div className="container">
        <div className="nav-content">
          <div className="nav-logo">YourBrand</div>
          <ul className="nav-links">
            <li><a href="#features" onClick={closeMobileMenu}>Features</a></li>
            <li><a href="#how-it-works" onClick={closeMobileMenu}>How It Works</a></li>
            <li><a href="#pricing" onClick={closeMobileMenu}>Pricing</a></li>
            <li><a href="#about" onClick={closeMobileMenu}>About</a></li>
          </ul>
          <div className="nav-actions">
            <button className="nav-button-secondary">Sign In</button>
            <a href="#contact" className="nav-button-primary">Get Started</a>
          </div>
          <button className="mobile-menu-toggle" onClick={toggleMobileMenu} aria-label="Toggle menu">
            <span className={`burger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
            <span className={`burger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
            <span className={`burger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`} onClick={(e) => {
        if (e.target === e.currentTarget) {
          closeMobileMenu()
        }
      }}>
        <div className="mobile-menu-content">
          <div className="mobile-menu-header">
            <div className="mobile-menu-logo">YourBrand</div>
            <button className="mobile-menu-close" onClick={closeMobileMenu} aria-label="Close menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
          <ul className="mobile-nav-links">
            <li><a href="#features" onClick={closeMobileMenu}>Features</a></li>
            <li><a href="#how-it-works" onClick={closeMobileMenu}>How It Works</a></li>
            <li><a href="#pricing" onClick={closeMobileMenu}>Pricing</a></li>
            <li><a href="#about" onClick={closeMobileMenu}>About</a></li>
          </ul>
          <div className="mobile-nav-actions">
            <button className="mobile-nav-button-secondary" onClick={closeMobileMenu}>Sign In</button>
            <a href="#contact" className="mobile-nav-button-primary" onClick={closeMobileMenu}>Get Started</a>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
