import { GraduationCap, Languages } from 'lucide-react';
import type { ResumeContent } from '../data/resume';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface EducationSectionProps {
  content: ResumeContent['education'];
}

export function EducationSection({ content }: EducationSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="education"
      ref={ref}
      className={`section section--subtle reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{content.eyebrow}</span>
          <h2 className="section-title">{content.title}</h2>
        </div>

        <div className="education-grid">
          <article className="edu-card">
            <div className="edu-card__icon" aria-hidden="true">
              <GraduationCap size={22} strokeWidth={1.9} />
            </div>
            <h3 className="edu-card__school">{content.school}</h3>
            <p className="edu-card__major">{content.major}</p>
            <div className="edu-card__meta">
              <span className="tag-pill">{content.degree}</span>
              <span className="tag-pill">{content.period}</span>
            </div>
          </article>

          <article className="edu-card">
            <div className="edu-card__icon" aria-hidden="true">
              <Languages size={22} strokeWidth={1.9} />
            </div>
            <h3 className="edu-card__school">{content.languageLevel}</h3>
            <div className="edu-card__meta">
              <span className="tag-pill">{content.languageTitle}</span>
            </div>
            <p className="edu-card__desc">{content.languageDesc}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
