import React, { useEffect, useState } from 'react';
import { navigationLinks, personalInfo } from '../data/portfolioData';

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <a href="#top" className="nav-brand" aria-label={`${personalInfo.name} Home`}>
          <span className="nav-mark" aria-hidden="true">
            {personalInfo.initials}
          </span>
          <span>{personalInfo.name}</span>
        </a>

        <nav aria-label="Primary Navigation">
          <ul className="nav-links">
            {navigationLinks.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <a href="#contact" className="btn btn--primary nav-cta">
            Let&apos;s Connect
          </a>
        </div>

        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile Navigation">
          <ul className="mobile-drawer-links">
            {navigationLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="mobile-drawer-link"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={handleLinkClick}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-drawer-meta">
          <span>{personalInfo.professionalTitle}</span>
          <a href={`mailto:${personalInfo.email}`} tabIndex={menuOpen ? 0 : -1}>
            {personalInfo.email}
          </a>
        </div>
      </div>
    </header>
  );
}
