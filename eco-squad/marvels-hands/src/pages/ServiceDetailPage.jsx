import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { siteConfig, services } from '../data/siteData';
import './ServiceDetailPage.css';

function ServiceDetailPage() {
  const { serviceId } = useParams();
  const service = services.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Service Not Found</h1>
          <p>The service you're looking for doesn't exist.</p>
          <Link to="/services" className="btn btn-primary">View All Services</Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <Helmet>
        <title>{service.title} | {siteConfig.businessName}</title>
        <meta name="description" content={service.shortDesc} />
      </Helmet>

      <section className="page-hero page-hero--service">
        <div className="container">
          <Link to="/services" className="service-detail__back">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            All Services
          </Link>
          <span className="service-detail__hero-icon" aria-hidden="true">{service.icon}</span>
          <h1>{service.title}</h1>
          <p>{service.shortDesc}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="service-detail__content">
            <div className="service-detail__body">
              <h2>About {service.title}</h2>
              <p>{service.fullDesc}</p>

              <div className="service-detail__features">
                <h3>What to Expect</h3>
                <ul>
                  <li>Personalized care plan tailored to your needs</li>
                  <li>Compassionate, trained caregiver matched to you</li>
                  <li>Flexible scheduling — hourly, daily, or live-in</li>
                  <li>Regular updates and family communication</li>
                  <li>Ongoing plan adjustments as needs change</li>
                </ul>
              </div>
            </div>

            <aside className="service-detail__sidebar">
              <div className="service-detail__cta-box">
                <h3>Interested in {service.title}?</h3>
                <p>Contact us for a free, no-obligation consultation to discuss how we can help.</p>
                <Link to="/contact" className="btn btn-primary btn--lg" style={{ width: '100%' }}>
                  Request a Consultation
                </Link>
                <a href={`tel:${siteConfig.phone.replace(/\D/g, '')}`} className="btn btn-secondary" style={{ width: '100%', marginTop: '0.75rem' }}>
                  Call {siteConfig.phone}
                </a>
              </div>

              <div className="service-detail__other-services">
                <h3>Other Services</h3>
                <ul>
                  {services
                    .filter((s) => s.id !== service.id)
                    .slice(0, 5)
                    .map((s) => (
                      <li key={s.id}>
                        <Link to={`/services/${s.id}`}>
                          <span aria-hidden="true">{s.icon}</span> {s.title}
                        </Link>
                      </li>
                    ))}
                  <li>
                    <Link to="/services">View All Services &rarr;</Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export default ServiceDetailPage;
