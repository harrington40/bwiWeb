import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../data/siteData';
import ContactForm from '../components/ContactForm';
import './ContactPage.css';

function ContactPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteConfig.businessName,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    url: `https://${siteConfig.website}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jacksonville',
      addressRegion: 'FL',
      addressCountry: 'US',
    },
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | {siteConfig.businessName}</title>
        <meta name="description" content={`Contact ${siteConfig.businessName} in Jacksonville, FL. Call ${siteConfig.phone} or use our online form to request a free home care consultation.`} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <section className="page-hero page-hero--contact">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We're here to answer your questions and help you find the right care.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-page__grid">
            <div className="contact-page__info">
              <div className="contact-page__info-card">
                <div className="contact-page__info-icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <div>
                  <strong>Phone</strong>
                  <a href={`tel:${siteConfig.phone.replace(/\D/g, '')}`}>{siteConfig.phone}</a>
                  <span className="contact-page__info-sub">Call for immediate assistance</span>
                </div>
              </div>

              <div className="contact-page__info-card">
                <div className="contact-page__info-icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                  <span className="contact-page__info-sub">We respond within 24 hours</span>
                </div>
              </div>

              <div className="contact-page__info-card">
                <div className="contact-page__info-icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </div>
                <div>
                  <strong>Location</strong>
                  <span>{siteConfig.location}</span>
                  <span className="contact-page__info-sub">Serving {siteConfig.serviceArea}</span>
                </div>
              </div>

              <div className="contact-page__hours">
                <h3>Hours of Availability</h3>
                <ul>
                  <li><span>Monday – Friday</span><span>7:00 AM – 8:00 PM</span></li>
                  <li><span>Saturday</span><span>8:00 AM – 6:00 PM</span></li>
                  <li><span>Sunday</span><span>By arrangement</span></li>
                </ul>
                <p className="contact-page__hours-note">Flexible scheduling available — contact us to discuss your needs.</p>
              </div>
            </div>

            <div className="contact-page__form-wrapper">
              <h2>Send Us a Message</h2>
              <p className="contact-page__form-desc">Fill out the form below and we'll get back to you promptly.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactPage;
