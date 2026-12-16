import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HERO_SLIDES, SITE_META } from '../data/portfolio';
import { withBase } from '../utils/paths';

function AnimatedLetters({
  text,
  baseDelay = 0,
  color,
}: {
  text: string;
  baseDelay?: number;
  color?: string;
}) {
  return (
    <h1 className="type-h1" style={{ color }}>
      <strong>
        <span style={{ whiteSpace: 'nowrap' }}>
          {text.split('').map((ch, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0.001, filter: 'blur(8px)', y: 12 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              transition={{
                delay: baseDelay + idx * 0.035,
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ display: 'inline-block' }}
            >
              {ch}
            </motion.span>
          ))}
        </span>
      </strong>
    </h1>
  );
}

function EyesHelloPill() {
  const [hovered, setHovered] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.min(8, Math.hypot(dx, dy) * 0.04);
      const angle = Math.atan2(dy, dx);
      setOffset({ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const eyePupilStyle: React.CSSProperties = {
    transform: `translate(${offset.x}px, ${offset.y}px)`,
    transition: 'transform 0.06s linear',
  };

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0.001, y: 48 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7, duration: 0.9, ease: [0.44, 0, 0.56, 1] }}
      className="hello-eyes-outer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setHovered((v) => !v)}
    >
      <motion.div
        className="hello-eyes-pill"
        animate={{
          height: hovered ? 66 : 57,
          paddingLeft: hovered ? 38 : 24,
          paddingRight: hovered ? 38 : 20,
        }}
        transition={{ type: 'spring', bounce: 0.5, duration: 0.7 }}
      >
        <div className="eyes-pair">
          {[0, 1].map((eyeIdx) => (
            <div key={eyeIdx} className="eye-socket">
              <div className="eye-pupil-wrap" style={eyePupilStyle}>
                <div className="eye-pupil">
                  <div className="eye-glint" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="hello-label"
        initial={false}
        animate={{
          opacity: hovered ? 1 : 0,
          height: hovered ? 'auto' : 0,
          marginTop: hovered ? 14 : 0,
          y: hovered ? 0 : 12,
        }}
        transition={{ type: 'spring', bounce: 0.4, duration: 0.6 }}
      >
        <h5>Hello👋</h5>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section className="section-wrapper hero-section" id="hero">
      <div className="hero-container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0.001 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.9, ease: [0.44, 0, 0.56, 1] }}
            className="availability-tab"
          >
            <span className="availability-dot" />
            <p className="type-body" style={{ color: '#000', lineHeight: 1.4 }}>
              {SITE_META.availability}
            </p>
          </motion.div>

          <div className="hero-heading-group">
            <div className="hero-word-product">
              <AnimatedLetters text="Product" baseDelay={0.05} />
            </div>

            <motion.div
              className="hero-slideshow-wrap"
              initial={{ opacity: 0.001, rotate: -13, x: -9, y: -43 }}
              animate={{ opacity: 1, rotate: -2, x: 0, y: 0 }}
              transition={{ delay: 0.1, duration: 1, ease: [0.44, 0, 0.56, 1] }}
            >
              <div className="hero-slideshow" onClick={nextSlide} role="button" tabIndex={0}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={HERO_SLIDES[slideIdx]}
                    src={HERO_SLIDES[slideIdx]}
                    alt="Portfolio work preview"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="hero-slide-img"
                  />
                </AnimatePresence>
                <div className="hero-slide-controls">
                  <button
                    type="button"
                    aria-label="Previous"
                    onClick={prevSlide}
                    className="hero-slide-arrow"
                  >
                    <img src={withBase('/assets/6tTbkXggWgQCAJ4DO2QEdXXmgM.svg')} alt="Back Arrow" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next"
                    onClick={nextSlide}
                    className="hero-slide-arrow"
                  >
                    <img src={withBase('/assets/11KSGbIZoRSg4pjdnUoif6MKHI.svg')} alt="Next Arrow" />
                  </button>
                </div>
              </div>
            </motion.div>

            <div className="hero-word-designer">
              <AnimatedLetters
                text="Designer"
                baseDelay={0.28}
                color="rgba(0, 0, 0, 0.5)"
              />
            </div>

            <div className="hero-word-uiux">
              <AnimatedLetters text="UI/UX" baseDelay={0.52} />
            </div>
          </div>
        </div>

        <EyesHelloPill />
      </div>
    </section>
  );
}
