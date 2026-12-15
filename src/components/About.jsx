import React from 'react';
import { aboutData, personalInfo } from '../data/portfolioData';
import { useReveal } from '../utils/useReveal';

export default function About() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="about" className="section section--warm">
      <div
        ref={ref}
        className={`container about-grid reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="about-lead-col">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>{aboutData.eyebrow}</span>
          </span>
          <h2 className="section-heading">
            A Little <span className="serif-italic">About</span> Me.
          </h2>
          {personalInfo.photo?.src && (
            <div className="about-portrait">
              <img
                src={personalInfo.photo.src}
                alt={personalInfo.photo.alt}
                loading="lazy"
              />
            </div>
          )}
          <blockquote className="about-pullquote">
            “Bridging production craft and creative storytelling to build social-first
            experiences that resonate.”
          </blockquote>
        </div>

        <div>
          <div className="about-prose">
            {aboutData.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="about-highlights">
            {aboutData.highlights.map((item) => (
              <article key={item.title} className="highlight-card">
                <span className="highlight-card-badge" aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
