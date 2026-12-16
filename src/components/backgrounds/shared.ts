import type p5 from 'p5';

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface WindowPointerState {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  presence: number;
  rawX: number;
  rawY: number;
  active: boolean;
}

export interface WindowPointerTracker {
  state: WindowPointerState;
  setPressHandler: (handler: ((x: number, y: number) => void) | null) => void;
  update: (
    p: p5,
    simTime: number,
    seedPhase: number,
    opts: {
      idleSpeedX: number;
      idleSpeedY: number;
      idleSpreadX: number;
      idleSpreadY: number;
      idlePresence: number;
      lerpRate?: number;
    },
  ) => void;
  cleanup: () => void;
}

const LAST_BG_STORAGE_KEY = 'aditya_portfolio_last_bg_index';

/** Pick a uniform random background on initial load and avoid immediate repeats on refresh. */
export function pickRandomBackgroundIndex(total: number): number {
  if (total <= 1 || typeof window === 'undefined') return 0;
  try {
    const raw = window.sessionStorage.getItem(LAST_BG_STORAGE_KEY);
    const prevIdx = raw !== null ? Number.parseInt(raw, 10) : Number.NaN;
    const all = Array.from({ length: total }, (_, idx) => idx);
    const candidates =
      Number.isInteger(prevIdx) && prevIdx >= 0 && prevIdx < total
        ? all.filter((idx) => idx !== prevIdx)
        : all;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    window.sessionStorage.setItem(LAST_BG_STORAGE_KEY, String(chosen));
    return chosen;
  } catch {
    return Math.floor(Math.random() * total);
  }
}

/** Smooth center calm zone so foreground portfolio copy stays readable. */
export function computeCalmFactor(
  x: number,
  y: number,
  width: number,
  height: number,
  opts: {
    calm: number;
    minFloor: number;
    rxScale: number;
    ryScale: number;
    innerScale: number;
    outerScale: number;
    outerPad: number;
  },
) {
  const nx = (x - width * 0.5) / Math.max(260, width * opts.rxScale);
  const ny = (y - height * 0.5) / Math.max(200, height * opts.ryScale);
  const dist = Math.hypot(nx, ny);
  const inner = opts.calm * opts.innerScale;
  const outer = opts.calm * opts.outerScale + opts.outerPad;
  if (dist <= inner) return opts.minFloor;
  if (dist >= outer) return 1.0;
  const u = (dist - inner) / (outer - inner);
  return opts.minFloor + (1 - opts.minFloor) * (u * u * (3 - 2 * u));
}

export function paintRadialWash(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  innerAlpha = 0.58,
) {
  const grad = ctx.createRadialGradient(
    width * 0.5,
    height * 0.42,
    width * 0.04,
    width * 0.5,
    height * 0.5,
    width * 0.72,
  );
  grad.addColorStop(0, `rgba(255, 255, 255, ${innerAlpha})`);
  grad.addColorStop(1, 'rgba(241, 243, 246, 0.32)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
}

/** Track pointer globally on window so clicks/hovers over UI above canvas still drive ripples cleanly. */
export function createWindowPointerTracker(): WindowPointerTracker {
  const state: WindowPointerState = {
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
    vx: 0,
    vy: 0,
    presence: 0,
    rawX: 0,
    rawY: 0,
    active: false,
  };

  let onPress: ((x: number, y: number) => void) | null = null;

  const onMove = (e: PointerEvent) => {
    state.rawX = e.clientX;
    state.rawY = e.clientY;
    state.active = true;
  };

  const onDown = (e: PointerEvent) => {
    state.rawX = e.clientX;
    state.rawY = e.clientY;
    state.active = true;
    onPress?.(e.clientX, e.clientY);
  };

  const onLeave = () => {
    state.active = false;
  };

  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerdown', onDown, { passive: true });
  document.addEventListener('mouseleave', onLeave);
  window.addEventListener('blur', onLeave);

  return {
    state,
    setPressHandler(handler) {
      onPress = handler;
    },
    update(p, simTime, seedPhase, opts) {
      if (
        state.active &&
        state.rawX >= 0 &&
        state.rawX <= p.width &&
        state.rawY >= 0 &&
        state.rawY <= p.height
      ) {
        state.tx = state.rawX;
        state.ty = state.rawY;
        state.presence = p.lerp(state.presence, 1.0, 0.16);
      } else {
        state.tx = p.width * 0.5 + Math.cos(simTime * opts.idleSpeedX + seedPhase) * (p.width * opts.idleSpreadX);
        state.ty =
          p.height * 0.5 + Math.sin(simTime * opts.idleSpeedY + seedPhase) * (p.height * opts.idleSpreadY);
        state.presence = p.lerp(state.presence, opts.idlePresence, 0.04);
      }
      const prevX = state.x;
      const prevY = state.y;
      const rate = opts.lerpRate ?? 0.18;
      state.x = p.lerp(state.x, state.tx, rate);
      state.y = p.lerp(state.y, state.ty, rate);
      state.vx = state.x - prevX;
      state.vy = state.y - prevY;
    },
    cleanup() {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('blur', onLeave);
    },
  };
}
