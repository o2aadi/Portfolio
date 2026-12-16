import { useCallback, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { useNavigate } from 'react-router-dom';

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

const VARIANT_CLASS: Record<MinimalCaseStudyCardData['variant'], string> = {
  cobalt: 'is-cobalt',
  light: 'is-light',
  forest: 'is-forest',
};

export function CaseStudyDocCard({ item }: CaseStudyDocCardProps) {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const slotRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const variantClass = VARIANT_CLASS[item.variant];
  const isDarkCard = item.variant === 'cobalt' || item.variant === 'forest';

  // 3D pointer tilt & specular sheen motion values
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawGlareX = useMotionValue(50);
  const rawGlareY = useMotionValue(35);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });
  const glareX = useSpring(rawGlareX, { stiffness: 260, damping: 28 });
  const glareY = useSpring(rawGlareY, { stiffness: 260, damping: 28 });

  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, ${
    isDarkCard ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.75)'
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
    rawRotateY.set((px - 0.5) * 18);
    rawRotateX.set((0.5 - py) * 14);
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
      className="doc-slot"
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
        className={`doc-morph-card is-expanded is-direct-card ${variantClass}`}
        whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.015 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Dynamic pointer-tracked specular sheen */}
        <motion.div
          className="doc-card-glare"
          style={{ background: glareBackground }}
          animate={{ opacity: isHovered ? 1 : 0.35 }}
          transition={{ duration: 0.25 }}
          aria-hidden="true"
        />

        <div className="doc-card-layer">
          <div className="doc-card-top">
            <div className="doc-card-brand">
              <div className={`doc-card-mini-logo ${variantClass}`}>
                <img src={item.logoSrc} alt="" />
              </div>
              <div className="doc-card-company-wrap">
                <span className="doc-card-company">{item.company}</span>
                <span className="doc-card-company-sub">{item.companySub}</span>
              </div>
            </div>
            <span className="doc-card-pill">{item.category}</span>
          </div>

          <div className="doc-card-middle">
            <h3 className="doc-card-project">{item.project}</h3>
          </div>

          <div className="doc-card-bottom">
            <div className="doc-card-meta-group">
              <div className="doc-card-meta">
                <span className="doc-card-meta-label">Role</span>
                <span className="doc-card-meta-value">{item.role}</span>
              </div>
              <div className="doc-card-meta">
                <span className="doc-card-meta-label">Time</span>
                <span className="doc-card-meta-value">{item.timeline}</span>
              </div>
            </div>

            <span className="doc-card-cta" aria-hidden="true">
              Open
              <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
                <path
                  d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
