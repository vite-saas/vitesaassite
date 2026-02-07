import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from '../components/Layout/Navbar'
import Footer from '../components/Layout/Footer'
import Hero from '../components/Sections/Hero'
import TrustedBy from '../components/Sections/TrustedBy'
import HowItWorks from '../components/Sections/HowItWorks'
import WhatWeDo from '../components/Sections/WhatWeDo'
import WhyChooseUs from '../components/Sections/WhyChooseUs'
import CTABanner from '../components/Sections/CTABanner'
import Features from '../components/Sections/Features'
import Pricing from '../components/Sections/Pricing'
import Contact from '../components/Sections/Contact'
import FAQ from '../components/Sections/FAQ'

gsap.registerPlugin(ScrollTrigger)

function HomePage({ scrollY, mobileMenuOpen, toggleMobileMenu, closeMobileMenu }) {
  useEffect(() => {
    // Animate section headers
    gsap.utils.toArray('.section-title, .heading-gradient-underline').forEach((element) => {
      gsap.fromTo(
        element,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      )
    })

    // Animate section subtitles
    gsap.utils.toArray('.section-subtitle').forEach((element) => {
      gsap.fromTo(
        element,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      )
    })

    // Animate feature cards with stagger
    gsap.utils.toArray('.feature-card').forEach((card, index) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      )
    })

    // Animate step cards
    gsap.utils.toArray('.step-card').forEach((card, index) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          delay: index * 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      )
    })

    // Animate pricing cards
    gsap.utils.toArray('.pricing-card').forEach((card, index) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      )
    })

    // Animate image placeholders
    gsap.utils.toArray('.image-placeholder').forEach((img) => {
      gsap.fromTo(
        img,
        { opacity: 0, scale: 0.9, x: -30 },
        {
          opacity: 1,
          scale: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: img,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      )
    })

    // Animate what-we-do and why-choose-us text sections
    gsap.utils.toArray('.what-we-do-text').forEach((text) => {
      gsap.fromTo(
        text,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: text,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      )
    })

    gsap.utils.toArray('.why-choose-us-text').forEach((text) => {
      gsap.fromTo(
        text,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: text,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      )
    })

    gsap.utils.toArray('.why-choose-us-image').forEach((img) => {
      gsap.fromTo(
        img,
        { opacity: 0, x: 50, scale: 0.9 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: img,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      )
    })

    // Animate FAQ items
    gsap.utils.toArray('.faq-item').forEach((item, index) => {
      gsap.fromTo(
        item,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
            toggleActions: 'play none none none'
          }
        }
      )
    })

    // Animate contact form
    const contactForm = document.querySelector('.contact-form')
    if (contactForm) {
      gsap.fromTo(
        contactForm,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contactForm,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      )
    }

    // Animate CTA buttons in sections
    gsap.utils.toArray('.how-it-works-cta').forEach((cta) => {
      gsap.fromTo(
        cta,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cta,
            start: 'top 90%',
            toggleActions: 'play none none none'
          }
        }
      )
    })

    // Animate CTA banner
    gsap.utils.toArray('.cta-banner').forEach((banner) => {
      gsap.fromTo(
        banner,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: banner,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <>
      <Navbar
        scrollY={scrollY}
        mobileMenuOpen={mobileMenuOpen}
        toggleMobileMenu={toggleMobileMenu}
        closeMobileMenu={closeMobileMenu}
      />
      <Hero />
      <TrustedBy />
      <HowItWorks />
      <WhatWeDo />
      <WhyChooseUs />
      <CTABanner />
      <Features />
      <Pricing />
      <Contact />
      <FAQ />
      <Footer />
    </>
  )
}

export default HomePage
