import { Helmet } from 'react-helmet-async';
import { siteConfig, aboutContent } from '../data/siteData';
import './AboutPage.css';

function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us | {siteConfig.businessName}</title>
        <meta name="description" content={`Learn about ${siteConfig.owner}, ${siteConfig.title}, and the mission behind ${siteConfig.businessName} in Jacksonville, Florida.`} />
      </Helmet>

      <section className="page-hero page-hero--about">
        <div className="container">
          <h1>About {siteConfig.businessName}</h1>
          <p>Compassionate care rooted in respect, dignity, and a genuine love for helping others.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-page__grid">
            <div className="about-page__image">
              <div className="about-page__image-placeholder" aria-hidden="true">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="1.5" opacity="0.4">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span>Owner Photo</span>
              </div>
            </div>
            <div className="about-page__content">
              <h2>Meet {siteConfig.owner}</h2>
              <p className="about-page__title-label">{siteConfig.title}</p>
              <p className="about-page__bio">{aboutContent.bio}</p>

              <div className="about-page__stats">
                <div className="about-page__stat">
                  <strong>{aboutContent.yearsExperience}</strong>
                  <span>Years of Experience</span>
                </div>
                <div className="about-page__stat">
                  <strong>Private</strong>
                  <span>In-Home Service</span>
                </div>
                <div className="about-page__stat">
                  <strong>{siteConfig.location}</strong>
                  <span>Service Area</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="about-page__section-title">Certifications & Qualifications</h2>
          <div className="section-divider" aria-hidden="true" />
          <div className="about-page__certs-grid">
            {aboutContent.certifications.map((cert) => (
              <div key={cert} className="about-page__cert-card">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--color-primary)" aria-hidden="true">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-page__mission">
            <h2>Our Mission</h2>
            <div className="section-divider" aria-hidden="true" />
            <blockquote>
              <p>{aboutContent.mission}</p>
              <footer>&mdash; {siteConfig.owner}</footer>
            </blockquote>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutPage;
