import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { CONTACT_INFO, type ResumeContent } from '../data/resume';
import { useScrollReveal } from '../hooks/useScrollReveal';

const CURRENT_YEAR = new Date().getFullYear();

function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

interface ContactSectionProps {
  content: ResumeContent['contact'];
}

export function ContactSection({ content }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  return (
    <>
      <section
        id="contact"
        ref={ref}
        className={`section reveal ${isVisible ? 'reveal--visible' : ''}`}
      >
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{content.eyebrow}</span>
            <h2 className="section-title">{content.title}</h2>
            <p className="section-subtitle">{content.subtitle}</p>
          </div>

          <div className="contact-grid">
            <article className="contact-card">
              <div className="contact-card__label">
                <Mail size={16} strokeWidth={2} />
                <span>{content.emailLabel}</span>
              </div>
              <div className="contact-card__value">{CONTACT_INFO.email}</div>
              <div className="contact-card__actions">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  id="contact-email-mailto"
                  className="btn btn--primary btn--pill"
                >
                  <Mail size={15} />
                  <span>{content.emailAction}</span>
                </a>
                <button
                  type="button"
                  id="contact-email-copy"
                  className="btn btn--secondary btn--pill"
                  onClick={handleCopyEmail}
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? content.copiedEmail : content.copyEmail}</span>
                </button>
              </div>
            </article>

            <article className="contact-card">
              <div className="contact-card__label">
                <GitHubIcon size={16} />
                <span>{content.githubLabel}</span>
              </div>
              <div className="contact-card__value">{CONTACT_INFO.githubHandle}</div>
              <div className="contact-card__actions">
                <a
                  href={CONTACT_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-github-link"
                  className="btn btn--secondary btn--pill"
                >
                  <span>{content.githubAction}</span>
                  <ExternalLink size={15} />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer__inner">
          <span>© {CURRENT_YEAR} {CONTACT_INFO.name} · {content.footerNote}</span>
          <div className="footer__links">
            <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
            <a href={CONTACT_INFO.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
