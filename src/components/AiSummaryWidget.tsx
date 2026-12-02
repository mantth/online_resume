import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Sparkles, X } from 'lucide-react';
import type { ResumeContent } from '../data/resume';

interface AiSummaryWidgetProps {
  content: ResumeContent['aiSummary'];
}

type SummaryStatus = 'idle' | 'loading' | 'done';

const STORAGE_KEY = 'resume-ai-summary-done';

function getInitialStatus(): SummaryStatus {
  if (typeof window === 'undefined') return 'idle';
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1' ? 'done' : 'idle';
  } catch {
    return 'idle';
  }
}

export function AiSummaryWidget({ content }: AiSummaryWidgetProps) {
  const [status, setStatus] = useState<SummaryStatus>(getInitialStatus);
  const [isOpen, setIsOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && status !== 'loading') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, status]);

  const handleOpen = () => {
    setIsOpen(true);

    if (status !== 'idle') {
      return;
    }

    setStatus('loading');
    setStepIndex(0);
    setProgress(12);

    const schedule = (fn: () => void, delay: number) => {
      const id = window.setTimeout(fn, delay);
      timersRef.current.push(id);
    };

    schedule(() => setProgress(34), 650);
    schedule(() => {
      setStepIndex(1);
      setProgress(58);
    }, 2400);
    schedule(() => setProgress(76), 4100);
    schedule(() => {
      setStepIndex(2);
      setProgress(92);
    }, 5200);
    schedule(() => {
      setProgress(100);
      setStatus('done');
      try {
        window.localStorage.setItem(STORAGE_KEY, '1');
      } catch {
        // Ignore storage errors in private browsing modes
      }
    }, 7600);
  };

  const handleClose = () => {
    if (status === 'loading') return;
    setIsOpen(false);
  };

  return (
    <>
      <button
        type="button"
        id="ai-summary-trigger"
        className={`ai-fab ${status === 'done' ? 'ai-fab--done' : ''}`}
        onClick={handleOpen}
      >
        <span className="ai-fab__icon" aria-hidden="true">
          <Sparkles size={16} strokeWidth={2.2} />
        </span>
        <span className="ai-fab__text">
          {status === 'done' ? content.triggerDoneLabel : content.triggerLabel}
        </span>
      </button>

      {isOpen && (
        <div
          className="ai-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ai-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) handleClose();
          }}
        >
          <div className="ai-modal">
            <div className="ai-modal__header">
              <div className="ai-modal__title-wrap">
                <span className="ai-modal__badge" aria-hidden="true">
                  <Sparkles size={16} strokeWidth={2.2} />
                </span>
                <h3 id="ai-modal-title" className="ai-modal__title">
                  {content.modalTitle}
                </h3>
              </div>

              {status !== 'loading' && (
                <button
                  type="button"
                  id="ai-modal-close-x"
                  className="ai-modal__close"
                  onClick={handleClose}
                  aria-label={content.closeBtn}
                >
                  <X size={18} strokeWidth={2} />
                </button>
              )}
            </div>

            {status === 'loading' ? (
              <div className="ai-modal__loading">
                <div className="ai-loader-ring" aria-hidden="true">
                  <Sparkles size={24} strokeWidth={2} />
                </div>
                <p className="ai-loading-step" key={stepIndex}>
                  {content.loadingSteps[stepIndex] ?? content.loadingSteps[0]}
                </p>
                <div className="ai-progress-track" aria-hidden="true">
                  <div className="ai-progress-fill" style={{ width: `${progress}%` }} />
                </div>
              </div>
            ) : (
              <div className="ai-modal__result">
                <div className="ai-verdict">
                  <div className="ai-verdict__label">{content.verdictLabel}</div>
                  <p className="ai-verdict__text">{content.verdict}</p>
                </div>

                <div className="ai-highlights">
                  <div className="ai-highlights__title">{content.highlightsTitle}</div>
                  <div className="ai-highlights__list">
                    {content.highlights.map((item) => (
                      <div key={item.title} className="ai-highlight-item">
                        <CheckCircle2 size={17} strokeWidth={2.2} className="ai-highlight-item__icon" />
                        <div>
                          <h4 className="ai-highlight-item__title">{item.title}</h4>
                          <p className="ai-highlight-item__desc">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="ai-modal__footer">
                  <span className="ai-modal__locked-note">{content.lockedNote}</span>
                  <button
                    type="button"
                    id="ai-modal-close-btn"
                    className="btn btn--primary btn--pill ai-modal__done-btn"
                    onClick={handleClose}
                  >
                    {content.closeBtn}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
