import { Award, Cpu, Layers, Zap } from 'lucide-react';
import type { ResumeContent } from '../data/resume';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface AboutSectionProps {
  content: ResumeContent['about'];
}

const STRENGTH_ICONS = [Layers, Zap, Cpu];

export function AboutSection({ content }: AboutSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`section reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{content.eyebrow}</span>
          <h2 className="section-title">{content.title}</h2>
        </div>

        <div className="about__grid">
          <div>
            <p className="about__lead">{content.lead}</p>
            {content.paragraphs.map((text, index) => (
              <p key={index} className="about__paragraph">
                {text}
              </p>
            ))}
          </div>

          <div className="about__strengths">
            {content.strengths.map((item, idx) => {
              const Icon = STRENGTH_ICONS[idx] ?? Layers;
              return (
                <div key={item.title} className="strength-row">
                  <div className="strength-row__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.9} />
                  </div>
                  <div>
                    <h3 className="strength-row__title">{item.title}</h3>
                    <p className="strength-row__desc">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div id="experience" className="experience-block">
          <h3 className="experience__heading">{content.experienceTitle}</h3>
          <div className="experience__list">
            {content.experiences.map((exp) => (
              <article key={exp.id} className="experience-card">
                <div className="experience-card__top">
                  <div>
                    <h4 className="experience-card__company">{exp.company}</h4>
                    <div className="experience-card__role">{exp.role}</div>
                  </div>
                  <div className="experience-card__meta">
                    <div>{exp.period}</div>
                    <div>{exp.location}</div>
                  </div>
                </div>

                <ul className="experience-card__list">
                  {exp.highlights.map((point, index) => (
                    <li key={index} className="experience-card__item">
                      {point}
                    </li>
                  ))}
                </ul>

                {exp.recognition && (
                  <div className="experience-card__recognition">
                    <Award size={18} strokeWidth={2} />
                    <span>{exp.recognition}</span>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
