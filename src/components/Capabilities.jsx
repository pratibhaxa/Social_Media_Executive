import React from 'react';
import { capabilitiesData } from '../data/portfolioData';
import { useReveal } from '../utils/useReveal';

export default function Capabilities() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="capabilities" className="section section--soft">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-intro-row">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>{capabilitiesData.eyebrow}</span>
            </span>
            <h2 className="section-heading">
              Creative <span className="serif-italic">Capabilities.</span>
            </h2>
          </div>
          <p className="section-intro-copy">{capabilitiesData.subheading}</p>
        </div>

        <div className="capabilities-grid">
          {capabilitiesData.pillars.map((pillar) => (
            <article
              key={pillar.number}
              className={`capability-card capability-card--${pillar.accent}`}
            >
              <div className="capability-header">
                <span className="capability-num">{pillar.number}</span>
                <h3 className="capability-title">{pillar.title}</h3>
              </div>

              <ul className="capability-list">
                {pillar.items.map((item) => (
                  <li key={item} className="capability-item">
                    <span className="capability-bullet" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
