import ContactForm from '@/components/contact/ContactForm';
import ContactInfo from '@/components/contact/ContactInfo';

export const metadata = {
  title: 'Contact Us | Hamza Engineering',
  description: 'Get in touch with Hamza Engineering for quotes, technical inquiries, or partnership opportunities.',
};

export default function ContactPage() {
  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="contact-hero__content">
            <h1 className="contact-hero__title">Contact Us</h1>
            <p className="contact-hero__subtitle">
              Get in touch with our team for quotes, technical inquiries, or partnership opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Left: Contact Form */}
            <div className="contact-grid__form">
              <ContactForm />
            </div>

            {/* Right: Contact Info */}
            <div className="contact-grid__info">
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
