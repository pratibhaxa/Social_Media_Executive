import React from 'react';
import { experienceData } from '../data/portfolioData';
import { useReveal } from '../utils/useReveal';

export default function Experience() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="experience" className="section section--warm">
      <div
        ref={ref}
        className={`container experience-layout reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>{experienceData.eyebrow}</span>
          </span>
          <h2 className="section-heading">
            Professional <span className="serif-italic">Experience</span>
          </h2>
          <p className="experience-note">{experienceData.note}</p>
        </div>

        <div className="timeline-list">
          {experienceData.timeline.map((item) => (
            <article key={item.period} className="timeline-item">
              <div>
                <div className="timeline-period">{item.period}</div>
                <div className="timeline-focus">{item.focus}</div>
              </div>

              <div>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-summary">{item.summary}</p>
                <div className="timeline-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="timeline-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
