import { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import type { ResumeContent } from '../data/resume';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ProjectsSectionProps {
  content: ResumeContent['projects'];
}

export function ProjectsSection({ content }: ProjectsSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() =>
    content.items.length > 0 ? { [content.items[0].id]: true } : {}
  );
  const [expandedSubIds, setExpandedSubIds] = useState<Record<string, boolean>>({});
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const toggleProject = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSubProject = (id: string) => {
    setExpandedSubIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="projects"
      ref={ref}
      className={`section reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{content.eyebrow}</span>
          <h2 className="section-title">{content.title}</h2>
          <p className="section-subtitle">{content.subtitle}</p>
        </div>

        <div className="projects-list">
          {content.items.map((project) => {
            const isOpen = !!expandedIds[project.id];
            return (
              <article key={project.id} className="project-card">
                <div className="project-card__main">
                  <div className="project-card__media">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="project-card__img"
                      loading="lazy"
                    />
                    <span className="project-card__category-badge">{project.category}</span>
                  </div>

                  <div className="project-card__body">
                    <div className="project-card__meta">
                      <span>{project.role}</span>
                      <span>{project.period}</span>
                    </div>

                    <h3 className="project-card__title">{project.name}</h3>
                    <div className="project-card__tagline">{project.tagline}</div>
                    <p className="project-card__overview">{project.overview}</p>

                    <div className="project-card__metrics">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <div className="project-metric__value">{metric.value}</div>
                          <div className="project-metric__label">{metric.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="project-card__stack">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="tag-pill">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-card__footer">
                      <button
                        type="button"
                        id={`project-toggle-${project.id}`}
                        className="project-toggle-btn"
                        aria-expanded={isOpen}
                        onClick={() => toggleProject(project.id)}
                      >
                        <span>{isOpen ? content.collapseDetails : content.viewDetails}</span>
                        <ChevronDown
                          size={16}
                          className={`project-toggle-btn__chevron ${
                            isOpen ? 'project-toggle-btn__chevron--open' : ''
                          }`}
                        />
                      </button>

                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          id={`project-link-${project.id}`}
                          className="project-link-btn"
                        >
                          <span>{content.visitSite}</span>
                          <ExternalLink size={15} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div
                  className={`project-details-collapse ${
                    isOpen ? 'project-details-collapse--open' : ''
                  }`}
                >
                  <div className="project-details-collapse__inner">
                    <div className="project-details-content">
                      <div className="project-details-content__label">
                        {content.keyContributions}
                      </div>
                      <div className="project-details-grid">
                        {project.details.map((detail) => (
                          <div key={detail.title}>
                            <h4 className="project-detail-item__title">{detail.title}</h4>
                            <p className="project-detail-item__desc">{detail.description}</p>
                          </div>
                        ))}
                      </div>

                      {project.subProjects && project.subProjects.length > 0 && (
                        <div className="subprojects">
                          <div className="project-details-content__label">
                            {content.subProjectsTitle}
                          </div>
                          <div className="subprojects__list">
                            {project.subProjects.map((sub) => {
                              const isSubOpen = !!expandedSubIds[sub.id];
                              return (
                                <div
                                  key={sub.id}
                                  className={`subproject-item ${
                                    isSubOpen ? 'subproject-item--open' : ''
                                  }`}
                                >
                                  <button
                                    type="button"
                                    id={`subproject-toggle-${sub.id}`}
                                    className="subproject-item__trigger"
                                    aria-expanded={isSubOpen}
                                    onClick={() => toggleSubProject(sub.id)}
                                  >
                                    <div className="subproject-item__heading">
                                      <h4 className="subproject-item__title">{sub.name}</h4>
                                      <p className="subproject-item__positioning">
                                        {sub.positioning}
                                      </p>
                                    </div>

                                    <div className="subproject-item__right">
                                      <div className="subproject-item__stack">
                                        {sub.techStack.map((tech) => (
                                          <span key={tech} className="tag-pill">
                                            {tech}
                                          </span>
                                        ))}
                                      </div>
                                      <span
                                        className={`subproject-item__chevron ${
                                          isSubOpen ? 'subproject-item__chevron--open' : ''
                                        }`}
                                        aria-hidden="true"
                                      >
                                        <ChevronDown size={18} />
                                      </span>
                                    </div>
                                  </button>

                                  <div
                                    className={`subproject-item__collapse ${
                                      isSubOpen ? 'subproject-item__collapse--open' : ''
                                    }`}
                                  >
                                    <div className="subproject-item__collapse-inner">
                                      <div className="subproject-item__highlights">
                                        {sub.highlights.map((item) => (
                                          <div key={item.title} className="subproject-highlight">
                                            <h5 className="subproject-highlight__title">
                                              {item.title}
                                            </h5>
                                            <p className="subproject-highlight__desc">
                                              {item.description}
                                            </p>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
