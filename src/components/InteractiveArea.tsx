import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BOOKS } from '../data/portfolio';
import { withBase } from '../utils/paths';

function Bookshelf3D() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className="bookshelf-row">
      {BOOKS.map((book) => {
        const isActive = activeId === book.id;
        return (
          <motion.div
            key={book.id}
            className="book-slot"
            animate={{ width: isActive ? 175 : 60 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            onMouseEnter={() => setActiveId(book.id)}
            onMouseLeave={() => setActiveId(null)}
            onClick={() => setActiveId((prev) => (prev === book.id ? null : book.id))}
            title={book.title}
          >
            <div className="book-wrapper" style={{ width: isActive ? 235 : 100 }}>
              <motion.div
                className="book-box"
                animate={{
                  rotateX: isActive ? -33 : -38,
                  rotateY: isActive ? -70 : -40,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                style={{
                  transformPerspective: 2000,
                  transformOrigin: '0% 100% 0px',
                }}
              >
                <div className="book-spine">
                  <img src={book.spine} alt={`${book.title} spine`} />
                </div>

                <div className="book-cover">
                  <img src={book.cover} alt={book.title} />
                  <div
                    className="book-highlight"
                    style={{
                      background: isActive
                        ? 'linear-gradient(90deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.82) 100%)'
                        : 'linear-gradient(90deg, rgba(255,255,255,0.84) 0%, rgba(201,201,201,0.4) 100%)',
                    }}
                  />
                  <div className="book-light" />
                </div>

                <div className="book-top" />
              </motion.div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function UseTheseButtons() {
  const [flipUse, setFlipUse] = useState(false);
  const [swapWords, setSwapWords] = useState(false);
  const [excitedState, setExcitedState] = useState<'left' | 'stretch-r' | 'right' | 'stretch-l'>('left');

  const handleExcitedClick = () => {
    if (excitedState === 'left') {
      setExcitedState('stretch-r');
      setTimeout(() => setExcitedState('right'), 170);
    } else if (excitedState === 'right') {
      setExcitedState('stretch-l');
      setTimeout(() => setExcitedState('left'), 170);
    }
  };

  const isRightAligned = excitedState === 'right' || excitedState === 'stretch-r';
  const isStretched = excitedState === 'stretch-r' || excitedState === 'stretch-l';

  return (
    <div className="utb-card">
      <motion.div
        layout
        className="utb-words"
        style={{ justifyContent: isRightAligned ? 'flex-end' : 'flex-start' }}
      >
        <motion.span
          layout
          animate={{ rotate: flipUse ? 180 : 0 }}
          transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
          style={{ display: 'inline-block' }}
        >
          Use
        </motion.span>
        <motion.span layout style={{ order: swapWords ? 2 : 1, display: 'inline-block' }}>
          These
        </motion.span>
        <motion.span layout style={{ order: swapWords ? 1 : 2, display: 'inline-block' }}>
          Buttons
        </motion.span>
      </motion.div>

      <div className="utb-switches">
        {/* Button 1: UP DN Switch */}
        <div className="utb-shadow-wrap">
          <button
            type="button"
            aria-label="Toggle Use rotation"
            onClick={() => setFlipUse((v) => !v)}
            className="utb-track utb-track-1"
          >
            <motion.div
              className="utb-knob"
              animate={{
                scale: flipUse ? 0.88 : 1,
                rotate: flipUse ? 180 : 0,
              }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
            />
          </button>
        </div>

        {/* Button 2: Rolling Switch */}
        <div className="utb-shadow-wrap">
          <button
            type="button"
            aria-label="Roll switch to swap words"
            onClick={() => setSwapWords((v) => !v)}
            className="utb-track utb-track-2"
            style={{ justifyContent: swapWords ? 'flex-end' : 'flex-start' }}
          >
            <motion.div
              layout
              className="utb-knob"
              animate={{ rotate: swapWords ? 360 : 0 }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.7 }}
            />
          </button>
        </div>

        {/* Button 3: Excited Stretchy Switch */}
        <div className="utb-shadow-wrap">
          <button
            type="button"
            aria-label="Excited stretchy button"
            onClick={handleExcitedClick}
            className="utb-track utb-track-3"
            style={{
              justifyContent: isStretched
                ? 'center'
                : excitedState === 'right'
                  ? 'flex-end'
                  : 'flex-start',
            }}
          >
            <motion.div
              layout
              className="utb-knob utb-knob-excited"
              animate={{
                width: isStretched ? 95 : 40,
                height: isStretched ? 12 : 40,
              }}
              transition={{ type: 'spring', bounce: 0.25, duration: 0.35 }}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

type HolidayMode = 'travelling' | 'cooking' | 'mechanic';

const HOLIDAY_STATES: Record<
  HolidayMode,
  {
    gif: string;
    prompt: string;
    quote: string;
    pillLabel: string;
  }
> = {
  travelling: {
    gif: withBase('/assets/IpPnafsxozc48ysgpoHD829BHok.gif'),
    prompt: 'Give me a short holiday',
    quote: '" I\'ll come back with stories "',
    pillLabel: 'Travelling',
  },
  cooking: {
    gif: withBase('/assets/6wOs4WUh2WRUuZKNwo0tP8ldMc.gif'),
    prompt: 'Give me a kitchen',
    quote: '" I\'ll make something to eat "',
    pillLabel: 'Cooking',
  },
  mechanic: {
    gif: withBase('/assets/1XgygFoB2YOX6x7QqRQwNJ8YXVU.gif'),
    prompt: 'Give me tools',
    quote: '" I\'ll find something & repair it "',
    pillLabel: 'Mechanic',
  },
};

function HolidayCard() {
  const [mode, setMode] = useState<HolidayMode>('travelling');
  const current = HOLIDAY_STATES[mode];

  const pills: { id: HolidayMode; icon: string; label: string }[] = [
    { id: 'travelling', icon: withBase('/assets/CgWwoGPiGvbRVNdkSovVdJDY.png'), label: 'Travelling' },
    { id: 'cooking', icon: withBase('/assets/scQaSuD5YVU0RaJz7HCoPVdgg.png'), label: 'Cooking' },
    { id: 'mechanic', icon: withBase('/assets/XaHEoNskVxookrKfI8Wj9HqRkV4.png'), label: 'Mechanic' },
  ];

  const cycleMode = () => {
    const order: HolidayMode[] = ['travelling', 'cooking', 'mechanic'];
    setMode(order[(order.indexOf(mode) + 1) % order.length]);
  };

  return (
    <div className="holiday-card-outer">
      <div className="holiday-card">
        <div className="holiday-gif-wrap">
          <img src={current.gif} alt={current.pillLabel} />
        </div>

        <div className="holiday-text-group">
          <p className="holiday-prompt">{current.prompt}</p>
          <p className="holiday-quote" onClick={cycleMode}>
            {current.quote}
          </p>
        </div>

        <div className="holiday-pills">
          {pills.map((pill) => {
            const active = mode === pill.id;
            return (
              <motion.button
                key={pill.id}
                type="button"
                layout
                onMouseEnter={() => setMode(pill.id)}
                onClick={() => setMode(pill.id)}
                className={`holiday-pill ${active ? 'is-active' : ''}`}
                transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
              >
                <span className="holiday-pill-img">
                  <img src={pill.icon} alt={pill.label} />
                </span>
                {active && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="holiday-pill-text"
                  >
                    {pill.label}
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StardustCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const colors = ['#ffffff', '#a78bfa', '#facc15'];
    const hexToRgb = (hex: string) => {
      const n = parseInt(hex.slice(1), 16);
      return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
    };

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 240 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.14,
      vy: (Math.random() - 0.5) * 0.14,
      size: Math.random() * 1.5 + 0.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: Math.random() * 0.8 + 0.2,
      fadeSpeed: Math.random() * 0.02 + 0.005,
    }));

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        p.opacity += p.fadeSpeed;
        if (p.opacity >= 1 || p.opacity <= 0) p.fadeSpeed *= -1;

        ctx.beginPath();
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
        grad.addColorStop(0, `rgba(${hexToRgb(p.color)},${Math.max(0, Math.min(1, p.opacity))})`);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
}

function GiftCard() {
  const [flipped, setFlipped] = useState(false);

  const pocketSvg =
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 305 193"><defs><linearGradient id="g" x1="0.5" x2="0.5" y1="0" y2="1"><stop offset="0" stop-color="rgba(0, 2, 59, 0.85)"/><stop offset="1" stop-color="rgb(9, 11, 150)"/></linearGradient></defs><path d="M 152.666 0 C 228.727 0 304.313 43.838 304.789 43.283 C 305.264 42.728 304.789 193 304.789 193 C 304.789 193 220.869 193 152.649 193 C 84.428 193 1.506 193 0.543 193 C -0.419 193 0.15 113.18 0.349 96.5 C 0.349 79.037 0.543 43.283 0.543 43.283 C 0.347 44.633 76.605 0 152.666 0 Z" fill="url(#g)"/></svg>`,
    );

  return (
    <div className="gift-card-outer">
      <div
        className="gift-card-stage"
        onClick={() => setFlipped((v) => !v)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setFlipped((v) => !v);
          }
        }}
        aria-label={flipped ? 'Gift card revealed: Hire me & get a free perfume' : 'Claim your surprise'}
      >
        <motion.div
          className="gift-card-rotator"
          animate={{ rotateY: flipped ? 184 : 4 }}
          transition={{ type: 'spring', bounce: 0, duration: 1.5 }}
          style={{ transformStyle: 'preserve-3d', transformPerspective: 1200 }}
        >
          {/* Back face (shown when flipped) */}
          <div className="gift-face gift-face-back">
            <div className="gift-pocket" style={{ backgroundImage: `url("${pocketSvg}")` }} />
            <div className="gift-stardust">
              <StardustCanvas />
            </div>
            <div className="gift-back-copy">
              <p>Hire me!</p>
              <p>&amp;</p>
              <p>Get a free</p>
              <p>Perfume</p>
            </div>
            <div className="gift-perfume-img">
              <img src={withBase('/assets/bJ3KdVboeo6Ff68b0eYJfiDNSc.png')} alt="Perfume gift box" />
            </div>
          </div>

          {/* Front face */}
          <div className="gift-face gift-face-front">
            <div className="gift-pocket" style={{ backgroundImage: `url("${pocketSvg}")` }} />
            <p className="gift-front-title">I have a surprise for you!</p>
            <div className="gift-box-img">
              <img src={withBase('/assets/fSzj7VRjH7yLjE21VHmmUEB9pU.png')} alt="Wrapped gift box" />
              <div className="gift-claim-btn">
                <span>Claim Now</span>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function InteractiveArea() {
  return (
    <section className="interactive-section" id="interactive-area">
      <div className="section-tag">
        <div className="section-tag-line-left" />
        <div className="interactive-tag-box">
          <h4 className="type-h4-serif">Interactive Area</h4>
        </div>
        <div className="section-tag-line-right" />
      </div>

      <div className="interactive-desktop-wrap">
        <Bookshelf3D />

        <div className="interactive-glass-panel">
          <UseTheseButtons />
          <HolidayCard />
          <GiftCard />

          <div className="ambient-videos-row">
            <div className="ambient-video-cell">
              <video
                src={withBase('/assets/kIq8LGHqevsKBi3Ck92NdtrlEks.mp4')}
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
            <div className="ambient-video-cell">
              <video
                src={withBase('/assets/eum1llpu59Ld4QXVomRW4BJO4ho.mp4')}
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
