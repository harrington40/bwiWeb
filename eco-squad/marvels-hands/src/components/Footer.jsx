import { Link } from 'react-router-dom';
import { siteConfig, navLinks } from '../data/siteData';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                <circle cx="20" cy="20" r="19" fill="var(--color-primary)" stroke="var(--color-white)" strokeWidth="2" />
                <path
                  d="M20 12C15.6 12 12 15.6 12 20C12 24.4 15.6 28 20 28C20.8 28 21.5 27.9 22.2 27.7C21.5 26.9 21 25.8 20.8 24.6C18.5 24.1 16.7 22.1 16.7 19.7C16.7 17.1 18.8 15 21.4 15C23.5 15 25.2 16.4 25.7 18.3C27.3 17.3 28.5 15.5 28.5 13.5C27.5 12.5 25.5 12 20 12Z"
                  fill="var(--color-white)"
                />
              </svg>
              <span>{siteConfig.businessName}</span>
            </Link>
            <p className="footer__desc">
              Professional private home healthcare services focused on safety, dignity, comfort, and independence.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer__links">
            <h4>Quick Links</h4>
            <ul>
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="footer__links">
            <h4>Our Services</h4>
            <ul>
              <li><Link to="/services/personal-care">Personal Care</Link></li>
              <li><Link to="/services/companion-care">Companion Care</Link></li>
              <li><Link to="/services/dementia-care">Dementia Care</Link></li>
              <li><Link to="/services/post-surgery-care">Post-Surgery Care</Link></li>
              <li><Link to="/services">View All Services</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__contact">
            <h4>Contact Us</h4>
            <ul>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                <a href={`tel:${siteConfig.phone.replace(/\D/g, '')}`}>{siteConfig.phone}</a>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                {siteConfig.location}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <p>&copy; {currentYear} {siteConfig.businessName}. All rights reserved.</p>
          <div className="footer__bottom-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span aria-hidden="true">|</span>
            <a href="#terms">Terms of Service</a>
            <span aria-hidden="true">|</span>
            <span className="footer__social-placeholders" aria-label="Social media links coming soon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" opacity="0.4" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" opacity="0.4" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="var(--color-gray-700)"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="var(--color-gray-700)" strokeWidth="2" strokeLinecap="round"/></svg>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
