import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteData';
import './HeroSection.css';

function HeroSection() {
  return (
    <section className="hero" id="main-content">
      <div className="hero__overlay" aria-hidden="true" />
      <div className="container hero__content">
        <div className="hero__badge">
          <span role="img" aria-hidden="true">❤️</span> Trusted Home Healthcare in Jacksonville
        </div>
        <h1 className="hero__title">{siteConfig.tagline}</h1>
        <p className="hero__subtitle">{siteConfig.description}</p>
        <div className="hero__actions">
          <Link to="/contact" className="btn btn-primary btn--lg">
            Request a Consultation
          </Link>
          <a href={`tel:${siteConfig.phone.replace(/\D/g, '')}`} className="btn btn-outline-light btn--lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            Call Now
          </a>
        </div>
        <div className="hero__features">
          <div className="hero__feature">
            <span className="hero__feature-icon" aria-hidden="true">🏠</span>
            <span>In-Home Care</span>
          </div>
          <div className="hero__feature">
            <span className="hero__feature-icon" aria-hidden="true">⏰</span>
            <span>Flexible Scheduling</span>
          </div>
          <div className="hero__feature">
            <span className="hero__feature-icon" aria-hidden="true">💙</span>
            <span>Compassionate Service</span>
          </div>
          <div className="hero__feature">
            <span className="hero__feature-icon" aria-hidden="true">✅</span>
            <span>Licensed & Certified</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
