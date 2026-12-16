import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface CursorEyesCharacterProps {
  greeting?: string;
  className?: string;
}

// Framer hover-in Transition 1: Spring (Based on Time) — 1s, bounce 0.5, delay 0
const HOVER_IN_BOUNCE_SPRING = {
  type: 'spring' as const,
  duration: 1,
  bounce: 0.5,
  delay: 0,
};

// Framer hover-in Transition 2: Spring (Based on Physics) — stiffness 250, damping 61, mass 1, delay 0
const HOVER_IN_PHYSICS_SPRING = {
  type: 'spring' as const,
  stiffness: 250,
  damping: 61,
  mass: 1,
  delay: 0,
};

const HOVER_OUT_EASE = {
  duration: 0.28,
  ease: [0.22, 1, 0.36, 1] as const,
};

const clampedEllipse = (dx: number, dy: number, rx: number, ry: number) => {
  const norm = Math.hypot(dx, dy);
  if (norm < 0.001) return { x: 0, y: 0 };
  // Distance normalization saturates smoothly ~260px away for realistic gaze falloff
  const strength = Math.min(1, norm / 260);
  const scale = strength / Math.hypot(dx / norm, dy / norm);
  return {
    x: (dx / norm) * rx * scale,
    y: (dy / norm) * ry * scale,
  };
};

export function CursorEyesCharacter({
  greeting = 'Hello👋',
  className = '',
}: CursorEyesCharacterProps) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const visorRef = useRef<HTMLDivElement>(null);
  const eyesPairRef = useRef<HTMLDivElement>(null);
  const leftScleraRef = useRef<HTMLDivElement>(null);
  const rightScleraRef = useRef<HTMLDivElement>(null);
  const leftPupilRef = useRef<HTMLDivElement>(null);
  const rightPupilRef = useRef<HTMLDivElement>(null);
  const leftGlintRef = useRef<HTMLDivElement>(null);
  const rightGlintRef = useRef<HTMLDivElement>(null);

  const hoveredRef = useRef(hovered);
  hoveredRef.current = hovered;

  const blinkTriggerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Live spring state stored in mutable object so 120fps physics never triggers React renders
    const state = {
      pointerX: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
      pointerY: typeof window !== 'undefined' ? window.innerHeight * 0.62 : 0,
      lastMoveAt: performance.now(),
      idleTarget: { x: 0, y: 1.5 },
      nextSaccadeAt: performance.now() + 2400,

      // Primary eye tracking (smooth damped follow)
      lx: 0,
      ly: 1.5,
      rx: 0,
      ry: 1.5,

      // Secondary visor/head follow-through (lags behind eye movement)
      headX: 0,
      headY: 0,
      headTilt: 0,

      // Asymmetric organic blinking
      blinkProgress: -1, // < 0 means eyes open
      nextBlinkAt: performance.now() + 1800,
      doubleBlinkQueued: false,
    };

    const scheduleNextBlink = (now: number) => {
      if (state.doubleBlinkQueued) {
        state.doubleBlinkQueued = false;
        state.nextBlinkAt = now + 110;
      } else {
        state.doubleBlinkQueued = Math.random() < 0.22;
        state.nextBlinkAt = now + 2600 + Math.random() * 2800;
      }
    };

    blinkTriggerRef.current = () => {
      if (!prefersReduced && state.blinkProgress < 0) {
        state.blinkProgress = 0;
      }
    };

    const onMove = (e: MouseEvent) => {
      state.pointerX = e.clientX;
      state.pointerY = e.clientY;
      state.lastMoveAt = performance.now();
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches?.[0]) {
        state.pointerX = e.touches[0].clientX;
        state.pointerY = e.touches[0].clientY;
        state.lastMoveAt = performance.now();
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    let rafId = 0;
    let prevTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;

      const rootEl = rootRef.current;
      if (rootEl) {
        const rootRect = rootEl.getBoundingClientRect();
        const isIdle = now - state.lastMoveAt > 2100 && !hoveredRef.current;

        // Idle ambient glances (curved micro-saccades when pointer rests)
        if (!prefersReduced && isIdle && now >= state.nextSaccadeAt) {
          const glances = [
            { x: 0, y: 2.2 }, // soft glance toward scroll arrow
            { x: -3.2, y: 0.6 }, // curious look left
            { x: 2.8, y: -0.8 }, // look upper-right
            { x: 0, y: 0.2 }, // back to calm center
          ];
          state.idleTarget = glances[Math.floor(Math.random() * glances.length)];
          state.nextSaccadeAt = now + 1400 + Math.random() * 1900;
        }

        const solveEyeOffset = (scleraEl: HTMLDivElement | null) => {
          if (isIdle && !prefersReduced) return state.idleTarget;
          if (!scleraEl) return { x: 0, y: 0 };
          const r = scleraEl.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          return clampedEllipse(state.pointerX - cx, state.pointerY - cy, 4.2, 6.8);
        };

        const targetL = solveEyeOffset(leftScleraRef.current);
        const targetR = solveEyeOffset(rightScleraRef.current);

        // Smooth exponential deceleration (Slow In & Slow Out — faster saccade catch-up, soft settle)
        const eyeEase = prefersReduced ? 1 : 1 - Math.exp(-13 * dt);
        state.lx += (targetL.x - state.lx) * eyeEase;
        state.ly += (targetL.y - state.ly) * eyeEase;
        state.rx += (targetR.x - state.rx) * eyeEase;
        state.ry += (targetR.y - state.ry) * eyeEase;

        // Overlapping Action & Follow-Through: dark eye pair + visor trail behind pupil gaze
        const avgX = (state.lx + state.rx) * 0.5;
        const avgY = (state.ly + state.ry) * 0.5;
        const headEase = prefersReduced ? 1 : 1 - Math.exp(-7.5 * dt);
        const centerDx = state.pointerX - (rootRect.left + rootRect.width / 2);
        const targetHeadX = isIdle ? avgX * 0.5 : avgX * 0.55;
        const targetHeadY = isIdle ? avgY * 0.35 : avgY * 0.4;
        const targetTilt = isIdle
          ? avgX * 0.35
          : Math.max(-2.2, Math.min(2.2, centerDx * 0.005));

        state.headX += (targetHeadX - state.headX) * headEase;
        state.headY += (targetHeadY - state.headY) * headEase;
        state.headTilt += (targetTilt - state.headTilt) * headEase;

        // Ambient breathing layer (subtle 3.6s sine wave)
        const breath = prefersReduced ? 0 : Math.sin(now * 0.00175);

        // Natural blinking timeline (Squash & Stretch, asymmetric close/open)
        let blinkScaleY = 1;
        let blinkScaleX = 1;
        if (!prefersReduced) {
          if (state.blinkProgress < 0 && now >= state.nextBlinkAt) {
            state.blinkProgress = 0;
            scheduleNextBlink(now);
          }

          if (state.blinkProgress >= 0) {
            state.blinkProgress += dt / 0.165; // ~165ms crisp natural blink
            if (state.blinkProgress >= 1) {
              state.blinkProgress = -1;
            } else {
              const p = state.blinkProgress;
              // Fast ease-in close (0 -> 0.38), smoother elastic reopen (0.38 -> 1)
              const tClose =
                p < 0.38 ? Math.pow(p / 0.38, 1.8) : 1 - Math.pow((p - 0.38) / 0.62, 0.72);
              const clamped = Math.max(0, Math.min(1, tClose));
              blinkScaleY = 1 - 0.93 * clamped;
              // Volume-preserving horizontal stretch while lids squash
              blinkScaleX = 1 + 0.07 * clamped;
            }
          }
        }

        // Apply transforms directly to GPU layers
        const applyEye = (
          sclera: HTMLDivElement | null,
          pupil: HTMLDivElement | null,
          glint: HTMLDivElement | null,
          px: number,
          py: number,
        ) => {
          if (sclera) {
            const hSquint = hoveredRef.current ? 0.94 : 1;
            const sy = blinkScaleY * hSquint * (1 + breath * 0.008);
            const sx = blinkScaleX * (hoveredRef.current ? 1.03 : 1);
            sclera.style.transform = `scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
          }
          if (pupil) {
            const hoverDilate = hoveredRef.current ? 1.05 : 1;
            pupil.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) scale(${hoverDilate})`;
          }
          if (glint) {
            // Slight depth parallax on specular catchlight for spherical cornea feel
            glint.style.transform = `translate3d(${(px * 0.22).toFixed(2)}px, ${(py * 0.22).toFixed(2)}px, 0)`;
          }
        };

        applyEye(leftScleraRef.current, leftPupilRef.current, leftGlintRef.current, state.lx, state.ly);
        applyEye(rightScleraRef.current, rightPupilRef.current, rightGlintRef.current, state.rx, state.ry);

        if (eyesPairRef.current) {
          eyesPairRef.current.style.transform = `translate3d(${state.headX.toFixed(2)}px, ${(state.headY + breath * 0.6).toFixed(2)}px, 0) rotate(${state.headTilt.toFixed(2)}deg)`;
        }

        if (visorRef.current && !prefersReduced) {
          visorRef.current.style.transform = `translate3d(${(state.headX * 0.35).toFixed(2)}px, ${(state.headY * 0.35).toFixed(2)}px, 0)`;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  const handleEnter = () => {
    setHovered(true);
    blinkTriggerRef.current?.();
  };

  const handleLeave = () => {
    setHovered(false);
    setPressed(false);
  };

  const splitGreeting = greeting.includes('👋')
    ? { text: greeting.replace('👋', ''), wave: '👋' }
    : { text: greeting, wave: '' };

  return (
    <motion.div
      ref={rootRef}
      className={className}
      role="button"
      tabIndex={0}
      aria-label="Interactive cursor-following eyes character"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onClick={() => {
        setHovered((v) => !v);
        blinkTriggerRef.current?.();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setHovered((v) => !v);
          blinkTriggerRef.current?.();
        }
      }}
      animate={{
        scale: pressed ? 0.96 : hovered ? 1.02 : 1,
        y: pressed ? 1 : hovered ? -2 : 0,
        boxShadow: hovered
          ? '0 16px 36px rgba(0, 0, 0, 0.09), 0 2px 6px rgba(0, 0, 0, 0.05)'
          : '0 8px 24px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04)',
      }}
      transition={hovered ? HOVER_IN_PHYSICS_SPRING : HOVER_OUT_EASE}
      style={{
        cursor: 'pointer',
        userSelect: 'none',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: 'min-content',
        height: 'min-content',
        padding: '10px 11px',
        backgroundColor: '#ffffff',
        borderRadius: 33,
        border: '1px solid rgba(0, 0, 0, 0.05)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div ref={visorRef} style={{ willChange: 'transform' }}>
        <motion.div
          animate={{
            height: hovered ? 66 : 57,
            paddingTop: 10,
            paddingBottom: 10,
            paddingLeft: hovered ? 38 : 24,
            paddingRight: hovered ? 38 : 20,
          }}
          transition={hovered ? HOVER_IN_BOUNCE_SPRING : HOVER_OUT_EASE}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: 'min-content',
            backgroundColor: 'rgba(13, 13, 13, 0.5)',
            borderRadius: 154,
            position: 'relative',
            overflow: 'hidden',
            boxShadow:
              '0.565274px 0.565274px 1.75872px -0.416667px rgba(0, 0, 0, 0.18), 1.44525px 1.44525px 4.49656px -0.833333px rgba(0, 0, 0, 0.18), 2.89741px 2.89741px 9.01462px -1.25px rgba(0, 0, 0, 0.18), 5.49248px 5.49248px 17.0886px -1.66667px rgba(0, 0, 0, 0.18), 10.9174px 10.9174px 33.967px -2.08333px rgba(0, 0, 0, 0.18), 24px 24px 74.6705px -2.5px rgba(0, 0, 0, 0.18), inset 0px -16px 48px 0px rgb(0, 0, 0)',
          }}
        >
          <div
            ref={eyesPairRef}
            style={{
              position: 'relative',
              width: 56,
              height: 36,
              flex: 'none',
              willChange: 'transform',
            }}
          >
            {[
              { scleraRef: leftScleraRef, pupilRef: leftPupilRef, glintRef: leftGlintRef, side: 'left' },
              { scleraRef: rightScleraRef, pupilRef: rightPupilRef, glintRef: rightGlintRef, side: 'right' },
            ].map((eye) => (
              <div
                key={eye.side}
                ref={eye.scleraRef}
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  ...(eye.side === 'left' ? { left: 0 } : { right: 0 }),
                  width: 24,
                  height: 36,
                  transformOrigin: '50% 52%',
                  willChange: 'transform',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'rgb(255, 254, 253)',
                    borderRadius: 40,
                  }}
                />
                <div
                  ref={eye.pupilRef}
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    pointerEvents: 'none',
                    willChange: 'transform',
                  }}
                >
                  <div
                    style={{
                      position: 'relative',
                      width: 16,
                      height: 22,
                      borderRadius: '100%',
                      backgroundColor: 'rgb(12, 12, 12)',
                      flex: 'none',
                    }}
                  >
                    <div
                      ref={eye.glintRef}
                      style={{
                        position: 'absolute',
                        width: 3,
                        height: 3,
                        borderRadius: '100%',
                        backgroundColor: 'rgb(255, 254, 253)',
                        bottom: 3,
                        left: 'calc(50% - 1.5px)',
                        willChange: 'transform',
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Greeting slot: bounce spring (1s, bounce 0.5) for expand/slide + physics spring (250/61/1) for opacity */}
      <motion.div
        animate={{
          height: hovered ? 25 : 0,
          marginTop: hovered ? 24 : 0,
          y: hovered ? 0 : 20,
          opacity: hovered ? 1 : 0,
        }}
        transition={
          hovered
            ? {
                default: HOVER_IN_BOUNCE_SPRING,
                opacity: HOVER_IN_PHYSICS_SPRING,
              }
            : HOVER_OUT_EASE
        }
        style={{
          overflow: 'hidden',
          whiteSpace: 'nowrap',
        }}
      >
        <h5
          style={{
            fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
            fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on, "cv04" on, "cv11" on',
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: '-0.04em',
            lineHeight: '1.4em',
            color: '#000000',
            margin: 0,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <span>{splitGreeting.text}</span>
          {splitGreeting.wave && (
            <span
              className={hovered ? 'eye-greeting-wave is-waving' : 'eye-greeting-wave'}
              aria-hidden="true"
            >
              {splitGreeting.wave}
            </span>
          )}
        </h5>
      </motion.div>
    </motion.div>
  );
}
