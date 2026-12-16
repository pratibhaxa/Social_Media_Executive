import React from 'react';
import { navigationLinks, personalInfo } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <div className="footer-brand">{personalInfo.name}</div>
          <div style={{ fontSize: '0.84rem', marginTop: '0.25rem' }}>
            {personalInfo.professionalTitle} • {personalInfo.location} • &copy; {currentYear}
          </div>
        </div>

        <nav aria-label="Footer Navigation" className="footer-links">
          {navigationLinks.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a
            href={personalInfo.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram (@monali_tales)
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </nav>

        <a href="#top" className="footer-top-btn" aria-label="Back to top">
          <span>Back to Top</span>
          <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
