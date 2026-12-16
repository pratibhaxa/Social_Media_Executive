import React from 'react';
import { contactData, personalInfo } from '../data/portfolioData';
import { useReveal } from '../utils/useReveal';

export default function Contact() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="contact" className="section section--dark">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="contact-box">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>{contactData.eyebrow}</span>
            </span>
            <h2 className="contact-heading">
              Have a Project or <span className="serif-italic">Opportunity</span> in Mind?
            </h2>
            <p className="contact-supporting">{contactData.supportingText}</p>
            <p
              style={{
                margin: '-1rem 0 1.75rem',
                fontSize: '0.86rem',
                color: '#B8B5AE',
                letterSpacing: '0.03em',
              }}
            >
              <strong style={{ color: '#F7F5F0' }}>Languages:</strong> {contactData.languages}
            </p>

            <a
              href={`mailto:${personalInfo.email}?subject=Creative%20Portfolio%20Inquiry`}
              className="btn btn--lime"
            >
              <span>{contactData.ctaLabel}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="contact-cards">
            <a
              href={`mailto:${personalInfo.email}`}
              className="contact-item"
            >
              <div>
                <span className="contact-item-label">Email</span>
                <span className="contact-item-value">{personalInfo.email}</span>
              </div>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href={personalInfo.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <div>
                <span className="contact-item-label">Instagram</span>
                <span className="contact-item-value">@monali_tales</span>
              </div>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <div>
                <span className="contact-item-label">LinkedIn</span>
                <span className="contact-item-value">linkedin.com/in/pradhanpratibha</span>
              </div>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <div>
                <span className="contact-item-label">GitHub</span>
                <span className="contact-item-value">github.com/pratibhaxa</span>
              </div>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
