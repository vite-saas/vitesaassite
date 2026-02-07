import ContactForm from '../Forms/ContactForm'

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-header">
          <h2 className="section-title heading-gradient-underline">Get in Touch</h2>
          <p className="section-subtitle">
            Have questions? We&apos;d love to hear from you.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}

export default Contact
