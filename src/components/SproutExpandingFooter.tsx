import { useEffect, useRef, useState } from 'react';
import { SITE_META } from '../data/portfolio';

interface SproutExpandingFooterProps {
  embedRef: React.RefObject<HTMLIFrameElement | null>;
}

/**
 * Scroll-expanding dark footer matching Sprout & Crate's designed closing band.
 * Starts as a rounded dark card below "More Projects" and smoothly enlarges to fill
 * the viewport when scrolled all the way down.
 */
export function SproutExpandingFooter({ embedRef }: SproutExpandingFooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const updateExpansion = () => {
      const el = footerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const nearBottom = window.scrollY + vh >= document.documentElement.scrollHeight - 160;
      const inLowerFocus = rect.top <= vh * 0.56;
      setExpanded(inLowerFocus || nearBottom);
    };

    updateExpansion();
    window.addEventListener('scroll', updateExpansion, { passive: true });
    window.addEventListener('resize', updateExpansion, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateExpansion);
      window.removeEventListener('resize', updateExpansion);
    };
  }, []);

  const scrollToEmbedSection = (selector: string) => {
    const iframe = embedRef.current;
    try {
      const target = iframe?.contentDocument?.querySelector(selector);
      if (iframe && target) {
        const y =
          window.scrollY +
          iframe.getBoundingClientRect().top +
          target.getBoundingClientRect().top -
          96;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        return;
      }
    } catch {
      // Fallback to top of page
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="sprout-expanding-footer-wrap" aria-label="Closing call to action">
      <footer
        ref={footerRef}
        className={`sprout-dark-footer ${expanded ? 'is-expanded' : ''}`}
      >
        <div className="sprout-footer-inner">
          <div className="sprout-footer-headline-stack">
            <div className="sprout-footer-headline-row">
              <span>Let&rsquo;s build something</span>
              <span className="sprout-footer-serif">thoughtful</span>
            </div>
            <button
              type="button"
              onClick={() => scrollToEmbedSection('#prototype')}
              className="sprout-orange-arrow"
              aria-label="Try live prototype"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="12" y1="19" x2="12" y2="5" />
                <polyline points="5 12 12 5 19 12" />
              </svg>
            </button>
          </div>

          <div className="sprout-footer-bottom-row">
            <div>
              <div className="sprout-footer-name">{SITE_META.brandName}</div>
              <div className="sprout-footer-sub">Sprout &amp; Crate · Value-First Onboarding</div>
            </div>

            <div className="sprout-footer-links" aria-label="Social links">
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sprout-footer-link"
              >
                LinkedIn
              </a>
              <a
                href={SITE_META.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sprout-footer-link"
              >
                WhatsApp
              </a>
              <button
                type="button"
                onClick={() => scrollToEmbedSection('#prototype')}
                className="sprout-footer-link"
              >
                Prototype
              </button>
              <button
                type="button"
                onClick={() => scrollToEmbedSection('#overview')}
                className="sprout-footer-link"
              >
                Overview
              </button>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
