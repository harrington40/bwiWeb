import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { siteConfig, navLinks } from '../data/siteData';
import './Header.css';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  const handleNavClick = (e, path) => {
    if (path.startsWith('/#')) {
      if (isHome) {
        e.preventDefault();
        const id = path.substring(2);
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
    closeMenu();
  };

  return (
    <header className="header" role="banner">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="container header__inner">
        <Link to="/" className="header__logo" aria-label={`${siteConfig.businessName} - Home`}>
          <div className="header__logo-icon">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
              <circle cx="20" cy="20" r="19" fill="var(--color-primary)" stroke="var(--color-white)" strokeWidth="2" />
              <path
                d="M20 12C15.6 12 12 15.6 12 20C12 24.4 15.6 28 20 28C20.8 28 21.5 27.9 22.2 27.7C21.5 26.9 21 25.8 20.8 24.6C18.5 24.1 16.7 22.1 16.7 19.7C16.7 17.1 18.8 15 21.4 15C23.5 15 25.2 16.4 25.7 18.3C27.3 17.3 28.5 15.5 28.5 13.5C27.5 12.5 25.5 12 20 12Z"
                fill="var(--color-white)"
              />
            </svg>
          </div>
          <div className="header__brand">
            <span className="header__brand-name">{siteConfig.businessName}</span>
            <span className="header__brand-tagline">{siteConfig.tagline}</span>
          </div>
        </Link>

        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`} aria-label="Main navigation">
          <ul className="header__nav-list">
            {navLinks.map((link) => (
              <li key={link.label}>
                {link.path.startsWith('/#') ? (
                  <a
                    href={link.path}
                    className="header__nav-link"
                    onClick={(e) => handleNavClick(e, link.path)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `header__nav-link ${isActive ? 'header__nav-link--active' : ''}`
                    }
                    onClick={closeMenu}
                    end={link.path === '/'}
                  >
                    {link.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <a href={`tel:${siteConfig.phone.replace(/\D/g, '')}`} className="header__phone" aria-label={`Call ${siteConfig.phone}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            {siteConfig.phone}
          </a>
          <Link to="/contact" className="btn btn-primary header__cta">
            Request Care
          </Link>
          <button
            className={`header__hamburger ${menuOpen ? 'header__hamburger--open' : ''}`}
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <span className="header__hamburger-line" />
            <span className="header__hamburger-line" />
            <span className="header__hamburger-line" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
