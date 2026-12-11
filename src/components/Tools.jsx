import React from 'react';
import { toolkitData } from '../data/portfolioData';
import { useReveal } from '../utils/useReveal';

export default function Tools() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="toolkit" className="section section--warm">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-intro-row">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>{toolkitData.eyebrow}</span>
            </span>
            <h2 className="section-heading">
              Creative <span className="serif-italic">Toolkit</span>
            </h2>
          </div>
          <p className="section-intro-copy">{toolkitData.subheading}</p>
        </div>

        <div className="tools-grid">
          {toolkitData.tools.map((tool) => (
            <article key={tool.name} className="tool-card">
              <div className="tool-card-top">
                <span className="tool-badge">{tool.badge}</span>
                <span className="tool-category">{tool.category}</span>
              </div>

              <div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-workflow">{tool.workflow}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
