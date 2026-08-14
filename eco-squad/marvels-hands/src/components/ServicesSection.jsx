import { Link } from 'react-router-dom';
import { services } from '../data/siteData';
import './ServicesSection.css';

function ServicesSection() {
  return (
    <section className="section section-alt" id="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="services-heading">Our Services</h2>
          <div className="section-divider" aria-hidden="true" />
          <p>Comprehensive in-home care services tailored to meet your unique needs with compassion and respect.</p>
        </div>

        <div className="services__grid">
          {services.map((service) => (
            <article key={service.id} className="service-card">
              <span className="service-card__icon" aria-hidden="true">{service.icon}</span>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.shortDesc}</p>
              <Link to={`/services/${service.id}`} className="service-card__link">
                Learn More
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </article>
          ))}
        </div>

        <div className="services__cta">
          <p>Not sure which service is right for you or your loved one?</p>
          <Link to="/contact" className="btn btn-primary">
            Contact Us for a Free Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
