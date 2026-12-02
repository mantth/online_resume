import { useEffect, useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import type { Language, ResumeContent } from '../data/resume';

interface NavbarProps {
  content: ResumeContent['nav'];
  lang: Language;
  theme: 'light' | 'dark';
  activeSection: string;
  onToggleLang: () => void;
  onToggleTheme: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

export function Navbar({
  content,
  lang,
  theme,
  activeSection,
  onToggleLang,
  onToggleTheme,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navItems = [
    { id: 'about', label: content.about },
    { id: 'experience', label: content.experience },
    { id: 'skills', label: content.skills },
    { id: 'projects', label: content.projects },
    { id: 'education', label: content.education },
    { id: 'contact', label: content.contact },
  ];

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    event.preventDefault();
    setMobileMenuOpen(false);

    if (targetId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '#top');
      return;
    }

    const target = document.getElementById(targetId);
    if (!target) return;

    const navEl = document.querySelector<HTMLElement>('.navbar');
    const navOffset = (navEl?.offsetHeight ?? 80) + 16;
    const top = target.getBoundingClientRect().top + window.scrollY - navOffset;

    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    window.history.replaceState(null, '', `#${targetId}`);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#top"
          className="navbar__brand"
          id="nav-brand"
          onClick={(e) => handleNavClick(e, 'top')}
        >
          <span className="navbar__logo-mark" aria-hidden="true">
            CV
          </span>
          <span>{content.brand}</span>
        </a>

        <nav className="navbar__pill" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              id={`nav-link-${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`navbar__link ${activeSection === item.id ? 'navbar__link--active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__controls">
          <button
            type="button"
            id="lang-toggle-btn"
            className="control-btn"
            onClick={onToggleLang}
            aria-label={content.switchLang}
            title={content.switchLang}
          >
            <Globe size={15} strokeWidth={2} />
            <span className="lang-toggle__badge">
              <span className={lang === 'zh' ? 'lang-toggle__active' : 'lang-toggle__inactive'}>
                中
              </span>
              <span className="lang-toggle__sep">/</span>
              <span className={lang === 'en' ? 'lang-toggle__active' : 'lang-toggle__inactive'}>
                EN
              </span>
            </span>
          </button>

          <button
            type="button"
            id="theme-toggle-btn"
            className="control-btn control-btn--icon"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? content.themeLight : content.themeDark}
            title={theme === 'dark' ? content.themeLight : content.themeDark}
          >
            <span className="theme-icon-wrap" aria-hidden="true">
              <Sun
                size={17}
                strokeWidth={2}
                className={`theme-icon ${theme === 'dark' ? 'theme-icon--visible' : 'theme-icon--hidden'}`}
              />
              <Moon
                size={17}
                strokeWidth={2}
                className={`theme-icon ${theme === 'light' ? 'theme-icon--visible' : 'theme-icon--hidden'}`}
              />
            </span>
          </button>

          <button
            type="button"
            id="mobile-menu-toggle"
            className="control-btn control-btn--icon navbar__menu-btn"
            aria-label={content.menuToggle}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={18} strokeWidth={2} /> : <Menu size={18} strokeWidth={2} />}
          </button>
        </div>
      </div>

      <div
        className={`navbar__mobile-drawer ${
          mobileMenuOpen ? 'navbar__mobile-drawer--open' : ''
        }`}
      >
        <div className="navbar__mobile-drawer-inner">
          <nav className="container navbar__mobile-nav" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                id={`mobile-nav-link-${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`navbar__mobile-link ${
                  activeSection === item.id ? 'navbar__mobile-link--active' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
