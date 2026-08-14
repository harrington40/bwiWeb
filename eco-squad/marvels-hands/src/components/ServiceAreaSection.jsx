import { siteConfig } from '../data/siteData';
import './ServiceAreaSection.css';

function ServiceAreaSection() {
  return (
    <section className="section section-alt" id="service-area" aria-labelledby="area-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="area-heading">Service Area</h2>
          <div className="section-divider" aria-hidden="true" />
          <p>Proudly serving the Jacksonville community and surrounding areas.</p>
        </div>

        <div className="area__content">
          <div className="area__info">
            <div className="area__location">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--color-primary)" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              <div>
                <strong>Primary Location</strong>
                <span>{siteConfig.location}</span>
              </div>
            </div>
            <p className="area__desc">
              {siteConfig.businessName} provides private home healthcare services in{' '}
              <strong>{siteConfig.serviceArea}</strong>. We come to you — bringing compassionate, professional care
              directly to your home. If you're outside our primary service area, please contact us to discuss
              availability.
            </p>
            <div className="area__cities">
              <span className="area__city-badge">Jacksonville</span>
              <span className="area__city-badge">Jacksonville Beach</span>
              <span className="area__city-badge">Orange Park</span>
              <span className="area__city-badge">Fleming Island</span>
              <span className="area__city-badge">Mandarin</span>
              <span className="area__city-badge">St. Augustine</span>
              <span className="area__city-badge">Surrounding Areas</span>
            </div>
          </div>
          <div className="area__map">
            <div className="area__map-placeholder" aria-label="Map showing Jacksonville, Florida service area">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="1.5" opacity="0.5" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              <span>Jacksonville, Florida</span>
              <span className="area__map-note">Interactive map coming soon</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServiceAreaSection;
