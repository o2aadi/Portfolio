import { useCallback, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { withBase } from '../utils/paths';

export interface MinimalCaseStudyCardData {
  slug: string;
  company: string;
  companySub: string;
  project: string;
  shortLabel: string;
  shortSub: string;
  timeline: string;
  role: string;
  category: string;
  logoSrc: string;
  variant: 'cobalt' | 'light' | 'forest';
}

interface CaseStudyDocCardProps {
  item: MinimalCaseStudyCardData;
}

function OpenArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const CARD_DISPLAY_COPY: Record<
  string,
  { tag: string; eyebrow: string; title: string; meta: string }
> = {
  'sprout-and-crate': {
    tag: 'iOS · Grocery',
    eyebrow: 'Sprout & Crate',
    title: 'Farm-to-Door Onboarding',
    meta: 'UX Research · 1 Month',
  },
  e42: {
    tag: 'Enterprise AI',
    eyebrow: 'E42.ai',
    title: 'Human-in-the-Loop AI',
    meta: 'UI/UX Intern · 6 Months',
  },
  irctc: {
    tag: 'System Design',
    eyebrow: 'IRCTC · Railways',
    title: 'Tatkal Smart Booking',
    meta: 'Product Design · 7 Days',
  },
};

export function CaseStudyDocCard({ item }: CaseStudyDocCardProps) {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const slotRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const isDarkCard = item.variant === 'cobalt' || item.variant === 'forest';
  const isSprout = item.slug === 'sprout-and-crate';
  const isE42 = item.slug === 'e42';
  const isIrctc = item.slug === 'irctc';

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawGlareX = useMotionValue(50);
  const rawGlareY = useMotionValue(35);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });
  const glareX = useSpring(rawGlareX, { stiffness: 260, damping: 28 });
  const glareY = useSpring(rawGlareY, { stiffness: 260, damping: 28 });

  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, ${
    isDarkCard ? 'rgba(255, 255, 255, 0.22)' : 'rgba(255, 255, 255, 0.65)'
  } 0%, transparent 62%)`;

  const resetTilt = useCallback(() => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawGlareX.set(50);
    rawGlareY.set(35);
  }, [rawGlareX, rawGlareY, rawRotateX, rawRotateY]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !slotRef.current) return;
    const rect = slotRef.current.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    rawRotateY.set((px - 0.5) * 16);
    rawRotateX.set((0.5 - py) * 12);
    rawGlareX.set(px * 100);
    rawGlareY.set(py * 100);
  };

  const openCaseStudy = () => {
    navigate(`/work/${item.slug}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openCaseStudy();
    }
  };

  return (
    <div
      ref={slotRef}
      className={`doc-slot ${isIrctc ? 'is-ticket-slot' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        resetTilt();
      }}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        role="link"
        tabIndex={0}
        aria-label={`${item.company} — ${item.project}. ${item.timeline}, ${item.role}. Open case study`}
        onClick={openCaseStudy}
        onKeyDown={handleKeyDown}
        onBlur={resetTilt}
        className={`doc-morph-card is-expanded is-direct-card is-ideation-card ${
          isIrctc ? 'is-irctc-i2' : ''
        } is-${item.variant}`}
        whileHover={prefersReducedMotion ? undefined : { y: -7, scale: 1.02 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* SPROUT & CRATE: Exact S3 scene + animated skipping orange mascot */}
        {isSprout && (
          <div className="motion-card-stage motion-sprout-stage">
            <img
              src={withBase('/assets/card-sprout-s3-bg.png')}
              alt={`${item.company} — ${item.project}`}
              className="ideation-card-img"
              draggable={false}
            />
            <span className="sprout-live-shadow" aria-hidden="true" />
            <img
              src={withBase('/assets/sprout-mascot-cutout.png')}
              alt=""
              className="sprout-live-mascot"
              aria-hidden="true"
              draggable={false}
            />
            <span className="sprout-pollen sprout-pollen-1" aria-hidden="true" />
            <span className="sprout-pollen sprout-pollen-2" aria-hidden="true" />
          </div>
        )}

        {/* E42: Exact E2 workflow artwork + blinking visor, arc pulse & sparkles */}
        {isE42 && (
          <div className="motion-card-stage motion-e42-stage">
            <img
              src={withBase('/assets/card-e42-e2-norm.png')}
              alt={`${item.company} — ${item.project}`}
              className="ideation-card-img"
              draggable={false}
            />
            <span className="e42-bot-glow" aria-hidden="true" />
            <span className="e42-visor-blink" aria-hidden="true" />
            <svg
              className="e42-flow-overlay"
              viewBox="0 0 356 211"
              fill="none"
              aria-hidden="true"
            >
              <path
                className="e42-flow-dash"
                d="M150 202 C178 164, 212 152, 248 160"
                stroke="rgba(165, 216, 255, 0.85)"
                strokeWidth="2.2"
                strokeDasharray="6 14"
                strokeLinecap="round"
              />
            </svg>
            <span className="e42-twinkle e42-twinkle-1" aria-hidden="true" />
            <span className="e42-twinkle e42-twinkle-2" aria-hidden="true" />
            <span className="e42-twinkle e42-twinkle-3" aria-hidden="true" />
          </div>
        )}

        {/* IRCTC: Split Ticket with FULL-BLEED moving train stub */}
        {isIrctc && (
          <div className="motion-card-stage motion-irctc-ticket">
            <div className="irctc-left-pane">
              <img
                src={withBase('/assets/irctc-ticket-left.png')}
                alt={`${item.company} — ${item.project}`}
                className="irctc-left-img"
                draggable={false}
              />
            </div>

            <div className="irctc-perf-line" aria-hidden="true" />

            <div className="irctc-right-pane">
              <img
                src={withBase('/assets/irctc-train-fullbleed.png')}
                alt=""
                className="irctc-train-full-img"
                aria-hidden="true"
                draggable={false}
              />
              <span className="irctc-headlight-glow" aria-hidden="true" />
              <span className="irctc-streak irctc-streak-1" aria-hidden="true" />
              <span className="irctc-streak irctc-streak-2" aria-hidden="true" />
              <span className="irctc-streak irctc-streak-3" aria-hidden="true" />
            </div>
          </div>
        )}

        {/* Unified live HTML typography & tag overlay (identical alignment across all 3 cards) */}
        {(() => {
          const copy = CARD_DISPLAY_COPY[item.slug] ?? {
            tag: item.category,
            eyebrow: item.company,
            title: item.project,
            meta: `${item.role} · ${item.timeline}`,
          };
          return (
            <div
              className={`unified-card-overlay ${isDarkCard ? 'is-dark-copy' : 'is-light-copy'} ${
                isIrctc ? 'is-ticket-copy' : ''
              }`}
            >
              <span className="unified-card-tag">{copy.tag}</span>
              <span className="unified-card-eyebrow">{copy.eyebrow}</span>
              <h3 className="unified-card-title">{copy.title}</h3>
              <span className="unified-card-meta">{copy.meta}</span>
              <span className="unified-card-open" aria-hidden="true">
                Open <OpenArrowIcon />
              </span>
            </div>
          );
        })()}

        {/* Dynamic pointer-tracked specular sheen */}
        <motion.div
          className="doc-card-glare"
          style={{ background: glareBackground }}
          animate={{ opacity: isHovered ? 1 : 0.22 }}
          transition={{ duration: 0.25 }}
          aria-hidden="true"
        />
      </motion.div>
    </div>
  );
}
