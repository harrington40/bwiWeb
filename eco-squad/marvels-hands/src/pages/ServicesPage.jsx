import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { siteConfig, services } from '../data/siteData';
import './ServicesPage.css';

function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>Our Services | {siteConfig.businessName}</title>
        <meta name="description" content={`Comprehensive in-home care services by ${siteConfig.businessName} in Jacksonville, FL — personal care, companion care, dementia support, post-surgery care, and more.`} />
      </Helmet>

      <section className="page-hero page-hero--services">
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive, compassionate in-home care tailored to your unique needs.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-page__grid">
            {services.map((service) => (
              <article key={service.id} className="services-page__card">
                <span className="services-page__card-icon" aria-hidden="true">{service.icon}</span>
                <h2 className="services-page__card-title">{service.title}</h2>
                <p className="services-page__card-desc">{service.shortDesc}</p>
                <Link to={`/services/${service.id}`} className="btn btn-secondary">
                  Learn More
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Not Sure Which Service You Need?</h2>
          <div className="section-divider" aria-hidden="true" />
          <p style={{ color: 'var(--color-gray-500)', marginBottom: '1.5rem', maxWidth: '500px', margin: '0 auto 1.5rem' }}>
            We offer free consultations to discuss your situation and recommend the right care plan.
          </p>
          <Link to="/contact" className="btn btn-primary btn--lg">
            Request a Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}

export default ServicesPage;
