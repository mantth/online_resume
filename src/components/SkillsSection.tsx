import { useState } from 'react';
import { Bot, Database, Layout, Server } from 'lucide-react';
import type { ResumeContent, SkillCategoryId } from '../data/resume';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface SkillsSectionProps {
  content: ResumeContent['skills'];
}

const GROUP_ICONS = {
  backend: Server,
  ai: Bot,
  data: Database,
  fullstack: Layout,
};

export function SkillsSection({ content }: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all');
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const filteredGroups =
    activeCategory === 'all'
      ? content.groups
      : content.groups.filter((group) => group.id === activeCategory);

  return (
    <section
      id="skills"
      ref={ref}
      className={`section section--subtle reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{content.eyebrow}</span>
          <h2 className="section-title">{content.title}</h2>
          <p className="section-subtitle">{content.subtitle}</p>
        </div>

        <div className="category-bar" role="tablist" aria-label={content.eyebrow}>
          {content.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              id={`skill-tab-${cat.id}`}
              aria-selected={activeCategory === cat.id}
              className={`category-tab ${activeCategory === cat.id ? 'category-tab--active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="skills-grid" key={activeCategory}>
          {filteredGroups.map((group) => {
            const Icon = GROUP_ICONS[group.id];
            return (
              <article key={group.id} className="skill-card">
                <div className="skill-card__header">
                  <div className="skill-card__icon" aria-hidden="true">
                    <Icon size={21} strokeWidth={1.9} />
                  </div>
                  <div>
                    <h3 className="skill-card__title">{group.title}</h3>
                    <div className="skill-card__subtitle">{group.subtitle}</div>
                  </div>
                </div>

                <p className="skill-card__summary">{group.summary}</p>

                <div className="skill-card__tags">
                  {group.items.map((tech) => (
                    <span key={tech} className="tag-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
