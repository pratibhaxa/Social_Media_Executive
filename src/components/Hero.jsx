import React from 'react';
import { heroData, personalInfo } from '../data/portfolioData';

const tickerItems = [
  'Social Media Content',
  'AI Video Creation',
  'Digital Marketing',
  'Short-Form Storytelling',
  'Creative Strategy',
  'AI Character Worlds',
];

export default function Hero() {
  const leftColumn = [heroData.collageTiles[0], heroData.collageTiles[2]];
  const rightColumn = [heroData.collageTiles[1], heroData.collageTiles[3]];

  const renderTile = (tile, idx) => (
    <article
      key={tile.id}
      className={`collage-card collage-card--${tile.accent} ${
        idx % 2 === 1 ? 'collage-card--square' : ''
      }`}
    >
      <div className="collage-media">
        <img src={tile.image} alt={tile.alt} loading="eager" />
      </div>
      <div className="collage-caption">
        <span className="collage-tag">{tile.tag}</span>
        <span className="collage-title">{tile.title}</span>
        <span className="collage-sub">{tile.subtitle}</span>
      </div>
    </article>
  );

  return (
    <>
      <section id="top" className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-badge" aria-hidden="true" />
              <span>{heroData.eyebrow}</span>
            </div>

            <h1 className="hero-title">
              {heroData.headingStart}{' '}
              <span className="hero-title-highlight">{heroData.headingAccent}</span>{' '}
              {heroData.headingEnd}
            </h1>

            <p className="hero-supporting">{heroData.supportingText}</p>

            <div className="hero-specialisations" aria-label="Specialisations">
              {heroData.specialisations.map((item) => (
                <span key={item} className="spec-pill">
                  <span className="spec-pill-dot" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>

            <div className="hero-ctas">
              <a href={heroData.primaryCta.href} className="btn btn--primary">
                <span>{heroData.primaryCta.label}</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a href={heroData.secondaryCta.href} className="btn btn--outline-dark">
                <span>{heroData.secondaryCta.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="hero-meta-strip">
              <div className="hero-meta-item">
                <strong>Focus:</strong> {personalInfo.professionalTitle}
              </div>
              <div className="hero-meta-item">
                <strong>Based in:</strong> {personalInfo.location}
              </div>
            </div>
          </div>

          <div className="hero-collage" aria-label="Creative work visual collage">
            <div className="collage-col">
              {leftColumn.map((tile, i) => renderTile(tile, i))}
            </div>
            <div className="collage-col collage-col--offset">
              {rightColumn.map((tile, i) => renderTile(tile, i + 1))}
            </div>
          </div>
        </div>
      </section>

      <div className="ticker-band" aria-hidden="true">
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems].map((label, index) => (
            <span key={`${label}-${index}`} className="ticker-item">
              <span className="ticker-dot" />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
