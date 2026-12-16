import { useEffect, useRef } from 'react';
import p5 from 'p5';
import { createWindowPointerTracker, pickRandomBackgroundIndex } from './backgrounds/shared';
import { BACKGROUND_PRESETS } from './backgrounds/sketches';

// Pick once per page load/refresh so StrictMode remounts keep one deterministic background per load.
const SESSION_BG_INDEX = pickRandomBackgroundIndex(BACKGROUND_PRESETS.length);

/**
 * Full-viewport fixed interactive p5 background canvas.
 * Randomly selects 1 of the 4 generative sketches on every page load or browser refresh,
 * while passing pointer movement and clicks through from UI layers above.
 */
export function InteractiveBackground() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tracker = createWindowPointerTracker();
    const preset = BACKGROUND_PRESETS[SESSION_BG_INDEX] ?? BACKGROUND_PRESETS[0];
    const instance = new p5(preset.createSketch(tracker, prefersReduced), container);

    const onVisibilityChange = () => {
      if (prefersReduced) return;
      if (document.hidden) {
        instance.noLoop();
      } else {
        instance.loop();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      tracker.cleanup();
      instance.remove();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className="interactive-bg-layer"
      aria-hidden="true"
      data-bg-id={BACKGROUND_PRESETS[SESSION_BG_INDEX]?.id}
    />
  );
}
