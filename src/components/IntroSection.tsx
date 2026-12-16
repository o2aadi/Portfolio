import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { INTRO_STATEMENT, SKILL_BADGES, type SkillBadge } from '../data/portfolio';

function RevealWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.72;
  const end = Math.min(1, start + 0.16);
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <motion.span style={{ opacity, display: 'inline-block', marginRight: '0.26em' }}>
      {word}
    </motion.span>
  );
}

function useBreakpoint(): 'desktop' | 'tablet' | 'mobile' {
  const [bp, setBp] = useState<'desktop' | 'tablet' | 'mobile'>(() => {
    if (typeof window === 'undefined') return 'desktop';
    if (window.innerWidth <= 809.98) return 'mobile';
    if (window.innerWidth <= 1439.98) return 'tablet';
    return 'desktop';
  });

  useEffect(() => {
    const update = () => {
      if (window.innerWidth <= 809.98) setBp('mobile');
      else if (window.innerWidth <= 1439.98) setBp('tablet');
      else setBp('desktop');
    };
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return bp;
}

function DraggableBadge({
  badge,
  bp,
}: {
  badge: SkillBadge;
  bp: 'desktop' | 'tablet' | 'mobile';
}) {
  const posStyle =
    bp === 'mobile'
      ? badge.mobilePos
      : bp === 'tablet'
        ? badge.tabletPos
        : badge.desktopPos;

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragSnapToOrigin
      dragTransition={{ bounceStiffness: 360, bounceDamping: 22 }}
      whileDrag={{ scale: 1.06, zIndex: 20, cursor: 'grabbing' }}
      whileHover={{ scale: 1.04 }}
      initial={{ rotate: badge.rotate }}
      style={{
        position: 'absolute',
        zIndex: 2,
        ...posStyle,
      }}
      className="skill-pill-anchor"
    >
      <div
        className="skill-pill"
        style={{
          transform: posStyle.transform ? undefined : `rotate(${badge.rotate}deg)`,
        }}
      >
        <div className="skill-pill-icon" style={{ backgroundColor: badge.bgColor }}>
          <svg
            viewBox="0 0 256 256"
            width="20"
            height="20"
            style={{ fill: badge.iconColor, display: 'block' }}
          >
            <path d={badge.iconPath} />
          </svg>
        </div>
        <span className="skill-pill-label">{badge.label}</span>
      </div>
    </motion.div>
  );
}

export function IntroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bp = useBreakpoint();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'center 0.4'],
  });

  const words = INTRO_STATEMENT.split(' ');

  return (
    <section className="section-wrapper intro-section" ref={sectionRef}>
      <div className="intro-container">
        <div className="intro-gradient-bg" />

        <div className="section-tag">
          <div className="section-tag-line-left" />
          <h4 className="type-h4-serif">Hello!</h4>
          <div className="section-tag-line-right" />
        </div>

        <div className="intro-text-wrap">
          <p className="intro-statement">
            {words.map((word, idx) => (
              <RevealWord
                key={idx}
                word={word}
                index={idx}
                total={words.length}
                progress={scrollYProgress}
              />
            ))}
          </p>

          {SKILL_BADGES.map((badge) => (
            <DraggableBadge key={badge.id} badge={badge} bp={bp} />
          ))}
        </div>
      </div>
    </section>
  );
}
