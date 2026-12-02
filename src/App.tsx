import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AiSummaryWidget } from './components/AiSummaryWidget';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { HeroGreeting } from './components/HeroGreeting';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { RESUME_DATA, type Language } from './data/resume';

type Theme = 'light' | 'dark';

const SECTION_IDS = ['about', 'experience', 'skills', 'projects', 'education', 'contact'];

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('resume-theme');
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getInitialLang(): Language {
  if (typeof window === 'undefined') return 'zh';
  const saved = window.localStorage.getItem('resume-lang');
  if (saved === 'zh' || saved === 'en') return saved;
  return 'zh';
}

export function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [activeSection, setActiveSection] = useState<string>('');

  const content = RESUME_DATA[lang];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('resume-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = content.meta.pageTitle;
    window.localStorage.setItem('resume-lang', lang);
  }, [lang, content.meta.pageTitle]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [lang]);

  const handleToggleTheme = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const docWithTransition = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };

      if (!docWithTransition.startViewTransition || prefersReducedMotion) {
        setTheme(nextTheme);
        return;
      }

      const rect = event.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = docWithTransition.startViewTransition(() => {
        document.documentElement.setAttribute('data-theme', nextTheme);
        setTheme(nextTheme);
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 520,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      });
    },
    [theme]
  );

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'zh' ? 'en' : 'zh'));
  }, []);

  return (
    <>
      <Navbar
        content={content.nav}
        lang={lang}
        theme={theme}
        activeSection={activeSection}
        onToggleLang={handleToggleLang}
        onToggleTheme={handleToggleTheme}
      />

      <main key={lang} className="lang-stage">
        <HeroGreeting content={content.hero} />
        <AboutSection content={content.about} />
        <SkillsSection content={content.skills} />
        <ProjectsSection content={content.projects} />
        <EducationSection content={content.education} />
        <ContactSection content={content.contact} />
      </main>

      <AiSummaryWidget content={content.aiSummary} />
    </>
  );
}

export default App;
