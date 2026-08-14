import { siteConfig, aboutContent } from '../data/siteData';
import './AboutSection.css';

function AboutSection() {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className="about__grid">
          <div className="about__image-wrapper">
            <div className="about__image-placeholder" aria-hidden="true">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="1.5" opacity="0.4">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>Professional Photo</span>
            </div>
          </div>

          <div className="about__content">
            <span className="about__label">About Our Founder</span>
            <h2 id="about-heading">Compassionate Care from the Heart</h2>
            <div className="section-divider" style={{ margin: '0.75rem 0 1.25rem' }} aria-hidden="true" />

            <p className="about__bio">{aboutContent.bio}</p>

            <div className="about__highlights">
              <div className="about__highlight">
                <strong>{aboutContent.yearsExperience}</strong>
                <span>Years of Experience</span>
              </div>
              <div className="about__highlight">
                <strong>Private</strong>
                <span>In-Home Service</span>
              </div>
              <div className="about__highlight">
                <strong>{siteConfig.location}</strong>
                <span>Service Area</span>
              </div>
            </div>

            <div className="about__certifications">
              <h3>Certifications & Qualifications</h3>
              <ul className="about__cert-list">
                {aboutContent.certifications.map((cert) => (
                  <li key={cert}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--color-primary)" aria-hidden="true">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="about__mission">
          <blockquote>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="var(--color-primary-light)" aria-hidden="true" className="about__quote-icon">
              <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
            </svg>
            <p>{aboutContent.mission}</p>
            <footer>&mdash; {siteConfig.owner}, {siteConfig.title}</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
