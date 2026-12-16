import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="link"], .doc-morph-card, input[type="submit"], input[type="button"], summary';

// SVG nose (5.2, 4.2) naturally points along -124deg in screen coords.
const TIP_X = 5.2;
const TIP_Y = 4.2;
const BASE_NOSE_ANGLE_DEG = -124;

function shortestAngleDelta(current: number, target: number) {
  return ((((target - current) % 360) + 540) % 360) - 180;
}

/**
 * Custom rounded Figma-style #3B82F6 pointer cursor with natural spring physics:
 * - High-stiffness sub-pixel spring glide (zero sluggishness, smooths coarse mouse polling)
 * - Underdamped angular spring rotating the nose toward movement with subtle overshoot
 * - Volume-preserving aerodynamic stretch along the heading vector during fast flicks
 * - Tactile scale spring on interactive hover & press + gentle idle breathing
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const posRef = useRef<HTMLDivElement>(null);
  const rotRef = useRef<HTMLDivElement>(null);
  const aeroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    const syncEnabled = () => setEnabled(finePointerQuery.matches);
    syncEnabled();

    finePointerQuery.addEventListener?.('change', syncEnabled);
    return () => finePointerQuery.removeEventListener?.('change', syncEnabled);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    const state = {
      // Target pointer coordinates & sub-pixel smoothed render coordinates
      targetX: window.innerWidth / 2,
      targetY: window.innerHeight / 2,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      vx: 0,
      vy: 0,
      hasPos: false,

      // Smoothed stroke direction & velocity spring for rotation
      prevRawX: 0,
      prevRawY: 0,
      smoothVx: 0,
      smoothVy: 0,
      angle: 0,
      angleVel: 0,
      targetAngle: 0,
      lastMoveAt: performance.now(),

      // Aerodynamic speed stretch (springs back to 0 when stopped)
      stretch: 0,
      stretchVel: 0,

      // Hover & press scale spring
      interactive: false,
      pressed: false,
      scale: 1,
      scaleVel: 0,
    };

    const updateStrokeDirection = (x: number, y: number) => {
      state.targetX = x;
      state.targetY = y;

      if (!state.hasPos) {
        state.x = x;
        state.y = y;
        state.prevRawX = x;
        state.prevRawY = y;
        state.hasPos = true;
        if (posRef.current) {
          posRef.current.style.transform = `translate3d(${x - TIP_X}px, ${y - TIP_Y}px, 0)`;
        }
      }

      if (!prefersReduced) {
        const dx = x - state.prevRawX;
        const dy = y - state.prevRawY;
        state.smoothVx = state.smoothVx * 0.52 + dx * 0.48;
        state.smoothVy = state.smoothVy * 0.52 + dy * 0.48;

        const speed = Math.hypot(state.smoothVx, state.smoothVy);
        if (speed > 1.4) {
          const moveDeg = (Math.atan2(state.smoothVy, state.smoothVx) * 180) / Math.PI;
          state.targetAngle = moveDeg - BASE_NOSE_ANGLE_DEG;
          state.lastMoveAt = performance.now();
        }
      }

      state.prevRawX = x;
      state.prevRawY = y;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      updateStrokeDirection(e.clientX, e.clientY);
      setVisible(true);

      const target = e.target as Element | null;
      state.interactive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      state.targetX = e.clientX;
      state.targetY = e.clientY;
      state.pressed = true;
    };

    const onPointerUp = () => {
      state.pressed = false;
    };

    const onMouseLeave = () => {
      setVisible(false);
      state.pressed = false;
      state.interactive = false;
      state.hasPos = false;
      state.smoothVx = 0;
      state.smoothVy = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('blur', onMouseLeave);

    const onProxyEvent = (ev: Event) => {
      const detail = (
        ev as CustomEvent<{ type: 'move' | 'down' | 'up'; x: number; y: number; interactive?: boolean }>
      ).detail;
      if (!detail) return;
      if (detail.type === 'move') {
        updateStrokeDirection(detail.x, detail.y);
        state.interactive = Boolean(detail.interactive);
        setVisible(true);
      } else if (detail.type === 'down') {
        state.targetX = detail.x;
        state.targetY = detail.y;
        state.pressed = true;
      } else if (detail.type === 'up') {
        state.pressed = false;
      }
    };
    window.addEventListener('customcursor:proxy', onProxyEvent);

    let rafId = 0;
    let prevTime = performance.now();

    const tick = (now: number) => {
      const frameDt = Math.min(0.032, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;

      if (!state.hasPos) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      if (prefersReduced) {
        if (posRef.current) {
          posRef.current.style.transform = `translate3d(${state.targetX - TIP_X}px, ${state.targetY - TIP_Y}px, 0)`;
        }
        if (aeroRef.current) {
          const s = state.pressed ? 0.88 : state.interactive ? 1.1 : 1;
          aeroRef.current.style.transform = `scale(${s})`;
        }
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      // 2 physics sub-steps guarantee stability across 30Hz-240Hz refresh rates
      const subSteps = 2;
      const dt = frameDt / subSteps;

      const idleMs = now - state.lastMoveAt;
      const isIdle = idleMs > 680;
      const desiredAngle = isIdle ? 0 : state.targetAngle;

      // Gentle ambient breath wave on rest angle & scale when settled
      const idleBreath = isIdle ? Math.sin(now * 0.0022) : 0;
      const desiredScale = (state.pressed ? 0.84 : state.interactive ? 1.13 : 1) + idleBreath * 0.015;

      // Decay smoothed velocity smoothly between move events
      const velDecay = Math.exp(-14 * frameDt);
      state.smoothVx *= velDecay;
      state.smoothVy *= velDecay;
      const currentSpeed = Math.hypot(state.smoothVx, state.smoothVy);
      const desiredStretch = Math.min(0.14, currentSpeed * 0.0045);

      for (let i = 0; i < subSteps; i++) {
        // 1. Snappy critically-damped position spring (max 4px lag behind true mouse)
        const posK = 1400;
        const posD = 74;
        state.vx += ((state.targetX - state.x) * posK - state.vx * posD) * dt;
        state.vy += ((state.targetY - state.y) * posK - state.vy * posD) * dt;
        state.x += state.vx * dt;
        state.y += state.vy * dt;

        // Clamp max offset from real hardware pointer to preserve crisp click feel
        const lagX = state.targetX - state.x;
        const lagY = state.targetY - state.y;
        const lagDist = Math.hypot(lagX, lagY);
        if (lagDist > 4) {
          state.x = state.targetX - (lagX / lagDist) * 4;
          state.y = state.targetY - (lagY / lagDist) * 4;
        }

        // 2. Underdamped angular spring (quick turn into motion with natural overshoot & idle settle)
        const angK = isIdle ? 48 : 220;
        const angD = isIdle ? 13 : 21;
        const angDiff = shortestAngleDelta(state.angle, desiredAngle + idleBreath * 1.8);
        state.angleVel += (angDiff * angK - state.angleVel * angD) * dt;
        state.angle += state.angleVel * dt;

        // 3. Volume-preserving velocity stretch spring
        const stretchK = 260;
        const stretchD = 22;
        state.stretchVel += ((desiredStretch - state.stretch) * stretchK - state.stretchVel * stretchD) * dt;
        state.stretch += state.stretchVel * dt;

        // 4. Playful hover/press scale spring
        const scaleK = state.pressed ? 520 : 340;
        const scaleD = state.pressed ? 28 : 22;
        state.scaleVel += ((desiredScale - state.scale) * scaleK - state.scaleVel * scaleD) * dt;
        state.scale += state.scaleVel * dt;
      }

      if (posRef.current) {
        posRef.current.style.transform = `translate3d(${(state.x - TIP_X).toFixed(2)}px, ${(state.y - TIP_Y).toFixed(2)}px, 0)`;
      }

      if (rotRef.current) {
        rotRef.current.style.transform = `rotate(${state.angle.toFixed(2)}deg)`;
      }

      if (aeroRef.current) {
        const stretchX = 1 + state.stretch;
        const squeezeY = 1 / Math.sqrt(stretchX);
        aeroRef.current.style.transform = `scale(${state.scale.toFixed(4)}) rotate(${BASE_NOSE_ANGLE_DEG}deg) scale(${stretchX.toFixed(4)}, ${squeezeY.toFixed(4)}) rotate(${-BASE_NOSE_ANGLE_DEG}deg)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('blur', onMouseLeave);
      window.removeEventListener('customcursor:proxy', onProxyEvent);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={posRef}
      aria-hidden="true"
      className="custom-pointer-layer"
      style={{
        opacity: visible ? 1 : 0,
      }}
    >
      <div
        ref={rotRef}
        className="custom-pointer-rotator"
        style={{
          transformOrigin: `${TIP_X}px ${TIP_Y}px`,
        }}
      >
        <div
          ref={aeroRef}
          className="custom-pointer-rotator"
          style={{
            transformOrigin: `${TIP_X}px ${TIP_Y}px`,
          }}
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 26 26"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="custom-pointer-svg"
          >
            {/* Subtle white halo ensures visibility even over blue/dark surfaces */}
            <path
              d="M5.2 4.2L20.8 13.6L12.7 15.3L7.8 21.4L5.2 4.2Z"
              fill="#3B82F6"
              stroke="rgba(255, 255, 255, 0.72)"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path
              d="M5.2 4.2L20.8 13.6L12.7 15.3L7.8 21.4L5.2 4.2Z"
              fill="#3B82F6"
              stroke="#3B82F6"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
