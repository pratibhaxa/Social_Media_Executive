import React, { useEffect, useState } from 'react';
import { featuredProjects } from '../data/portfolioData';
import { useReveal } from '../utils/useReveal';

export default function FeaturedWork() {
  const [ref, isVisible] = useReveal(0.02);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  return (
    <section id="work" className="section section--dark">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="work-header">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>02 / FEATURED WORK</span>
            </span>
            <h2 className="section-heading">
              Selected <span className="serif-italic">Creative</span> Projects.
            </h2>
          </div>
          <p className="work-header-sub">
            Short-form video concepts, AI-generated character storytelling, and digital
            brand presentation—structured for easy updates as new reels and videos launch.
          </p>
        </div>

        <div className="projects-stack">
          {featuredProjects.map((project, index) => {
            const isReverse = index % 2 === 1;
            const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim());
            const hasVideo = Boolean(project.videoSrc && project.videoSrc.trim());

            return (
              <article
                key={project.id}
                className={`project-card project-card--${project.accentColor} ${
                  isReverse ? 'project-card--reverse' : ''
                }`}
              >
                <div className="project-media-wrap">
                  {hasVideo ? (
                    <video
                      src={project.videoSrc}
                      poster={project.image}
                      controls
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                    />
                  )}
                  <span className="project-media-badge">
                    Project {project.number} • {project.platform}
                  </span>
                  <button
                    type="button"
                    className="project-preview-trigger"
                    onClick={() => setActiveProject(project)}
                  >
                    <span>Inspect Preview</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>

                <div className="project-body">
                  <div className="project-top-meta">
                    <span className="project-num-cat">
                      <span>{project.number}</span>
                      <span>/</span>
                      <span>{project.category}</span>
                    </span>
                    <span className="project-platform-tag">{project.platform}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <div className="project-format">{project.format}</div>
                  <p className="project-description">{project.description}</p>

                  <div className="project-showcase-label">Focus &amp; Showcase</div>
                  <div className="project-chips">
                    {project.showcase.map((chip) => (
                      <span key={chip} className="project-chip">
                        {chip}
                      </span>
                    ))}
                  </div>

                  <div className="project-footer-actions">
                    {hasLiveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--lime"
                      >
                        <span>View on {project.platform}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <span className="project-placeholder-pill">
                        <span aria-hidden="true">◇</span>
                        <span>{project.urlPlaceholderLabel}</span>
                      </span>
                    )}

                    <button
                      type="button"
                      className="btn btn--outline-light"
                      onClick={() => setActiveProject(project)}
                    >
                      Project Details
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="eyebrow" style={{ marginBottom: '0.4rem' }}>
                  <span>
                    PROJECT {activeProject.number} • {activeProject.platform}
                  </span>
                </span>
                <h3 id="project-modal-title" className="project-title">
                  {activeProject.title}
                </h3>
                <p style={{ margin: '0.25rem 0 0', color: '#52504B', fontSize: '0.92rem' }}>
                  {activeProject.category}
                </p>
              </div>

              <button
                type="button"
                className="modal-close"
                aria-label="Close project preview"
                onClick={() => setActiveProject(null)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="modal-media">
              {activeProject.videoSrc ? (
                <video
                  src={activeProject.videoSrc}
                  poster={activeProject.image}
                  controls
                  playsInline
                />
              ) : (
                <img src={activeProject.image} alt={activeProject.imageAlt} />
              )}
            </div>

            <p style={{ margin: '0 0 1rem', fontSize: '1.02rem', color: '#171717' }}>
              {activeProject.description}
            </p>

            <div className="project-chips" style={{ marginBottom: '1.25rem' }}>
              {activeProject.showcase.map((item) => (
                <span
                  key={item}
                  className="project-chip"
                  style={{
                    backgroundColor: '#E8E6E1',
                    color: '#171717',
                    borderColor: 'rgba(23,23,23,0.12)',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                paddingTop: '1rem',
                borderTop: '1px solid rgba(23,23,23,0.12)',
              }}
            >
              {activeProject.liveUrl ? (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  Open {activeProject.platform} Link ↗
                </a>
              ) : (
                <span style={{ fontSize: '0.86rem', color: '#52504B' }}>
                  Placeholder link — update <code>liveUrl</code> in{' '}
                  <code>src/data/portfolioData.js</code> when ready to publish.
                </span>
              )}

              <button
                type="button"
                className="btn btn--outline-dark"
                onClick={() => setActiveProject(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
