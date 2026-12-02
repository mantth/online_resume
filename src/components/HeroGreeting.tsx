import { ArrowDown, ArrowRight, Briefcase, Mail, MapPin } from 'lucide-react';
import type { ResumeContent } from '../data/resume';

interface HeroGreetingProps {
  content: ResumeContent['hero'];
}

export function HeroGreeting({ content }: HeroGreetingProps) {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero__content">
          <div className="hero__meta-row">
            <span className="hero__meta-item">
              <Briefcase size={15} strokeWidth={2} />
              <span>{content.experienceYears}</span>
            </span>
            <span className="hero__meta-dot" aria-hidden="true" />
            <span className="hero__meta-item">
              <MapPin size={15} strokeWidth={2} />
              <span>{content.location}</span>
            </span>
          </div>

          <h1 className="hero__greeting">{content.greeting}</h1>

          <p className="hero__headline">{content.headline}</p>
          <p className="hero__subheadline">{content.subheadline}</p>

          <div className="hero__actions">
            <a href="#projects" id="hero-projects-cta" className="btn btn--primary btn--pill">
              <span>{content.primaryCta}</span>
              <ArrowRight size={16} strokeWidth={2.2} />
            </a>

            <a href="#contact" id="hero-contact-cta" className="btn btn--secondary btn--pill">
              <Mail size={16} strokeWidth={2} />
              <span>{content.secondaryCta}</span>
            </a>
          </div>

          <div className="hero__highlights">
            {content.highlights.map((item) => (
              <div key={item.label}>
                <div className="hero__stat-value">{item.value}</div>
                <div className="hero__stat-label">{item.label}</div>
              </div>
            ))}
          </div>

          <a href="#about" id="hero-scroll-cue" className="hero__scroll-cue">
            <span>{content.scrollHint}</span>
            <ArrowDown size={15} className="hero__scroll-arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}
