// HyperFrames 2D Character Rigging & GSAP Timeline Controller
// Follows hyperframes/references/types/character.md & hyperframes/references/motion.md:
// - Offset parts (head/body leads, arms & sprout leaves follow-through)
// - Squash & stretch, anticipation, overshoot, and settle
// - Deterministic blinking, idle breath, and interactive tap-to-act reactions

let activeTimeline = null;
let blinkTimeline = null;

export function destroyMascotTimeline() {
  if (activeTimeline) {
    activeTimeline.kill();
    activeTimeline = null;
  }
  if (blinkTimeline) {
    blinkTimeline.kill();
    blinkTimeline = null;
  }
}

export function mountMascotTimeline(container, mode = 'welcome') {
  destroyMascotTimeline();
  if (!container || typeof window.gsap === 'undefined') return null;

  const gsap = window.gsap;
  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return null;

  const svg = container.querySelector('svg');
  if (!svg) return null;

  window.__timelines = window.__timelines || {};

  if (mode === 'splash' || mode === 'zipCheck') {
    const char = svg.querySelector('.rig-character');
    const leafL = svg.querySelector('.rig-leaf-l');
    const leafR = svg.querySelector('.rig-leaf-r');
    const eyeL = svg.querySelector('.rig-eye-l');
    const eyeR = svg.querySelector('.rig-eye-r');
    const face = svg.querySelector('.rig-face');

    gsap.set(char, { transformOrigin: '50% 88%' });
    gsap.set(leafL, { transformOrigin: '100% 96%' });
    gsap.set(leafR, { transformOrigin: '0% 96%' });
    gsap.set([eyeL, eyeR, face], { transformOrigin: '50% 50%' });

    const isSplash = mode === 'splash';
    const timelineId = isSplash ? 'pip-splash' : 'pip-zip-check';
    const tl = gsap.timeline({ id: timelineId });

    // Subtle breathing + curious gentle sway (keeps Screen 04 calm while typing)
    tl.to(char, {
      y: isSplash ? -3 : -2,
      scaleY: isSplash ? 1.03 : 1.02,
      scaleX: isSplash ? 0.985 : 0.99,
      rotation: isSplash ? 1.8 : -2.4,
      duration: isSplash ? 2.1 : 2.5,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1
    }, 0)
      .to(leafR, { rotation: isSplash ? 8 : 6, duration: 1.9, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.12)
      .to(leafL, { rotation: isSplash ? -7 : -5, duration: 2.35, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.28)
      .to(face, { y: -0.9, duration: isSplash ? 2.1 : 2.5, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.1);

    // Subtle happy eye pulse
    blinkTimeline = gsap.timeline({ repeat: -1, repeatDelay: isSplash ? 2.8 : 3.4 });
    blinkTimeline
      .to(eyeL, { scaleY: 0.25, duration: 0.08, ease: 'power2.in' }, 0)
      .to(eyeR, { scaleY: 0.25, duration: 0.08, ease: 'power2.in' }, 0.03)
      .to(eyeL, { scaleY: 1, duration: 0.14, ease: 'power2.out' }, 0.11)
      .to(eyeR, { scaleY: 1, duration: 0.14, ease: 'power2.out' }, 0.14);

    // Gentle tap-to-squish micro-interaction
    container.style.cursor = 'pointer';
    container.onclick = () => {
      gsap.timeline()
        .to(char, { scaleY: 0.86, scaleX: 1.12, y: 3, duration: 0.08, ease: 'power2.in' })
        .to(char, { scaleY: 1.09, scaleX: 0.93, y: -7, duration: 0.16, ease: 'power3.out' })
        .to(leafL, { rotation: -16, duration: 0.18, ease: 'back.out(1.7)' }, '<0.03')
        .to(leafR, { rotation: 18, duration: 0.18, ease: 'back.out(1.7)' }, '<0.05')
        .to(char, { scaleY: 1, scaleX: 1, y: 0, duration: 0.34, ease: 'elastic.out(1, 0.5)' })
        .to([leafL, leafR], { rotation: 0, duration: 0.32, ease: 'elastic.out(1, 0.5)' }, '<0.04');
    };

    activeTimeline = tl;
    window.__timelines[timelineId] = tl;
    return tl;
  }

  if (mode === 'opener') {
    const dome = svg.querySelector('.rig-dome-body');
    const leafL = svg.querySelector('.rig-leaf-l');
    const leafR = svg.querySelector('.rig-leaf-r');
    const spA = svg.querySelector('.rig-sparkle-a');
    const spB = svg.querySelector('.rig-sparkle-b');
    const spC = svg.querySelector('.rig-sparkle-c');

    gsap.set(dome, { transformOrigin: '50% 92%' });
    gsap.set(leafL, { transformOrigin: '100% 96%' });
    gsap.set(leafR, { transformOrigin: '0% 96%' });
    gsap.set([spA, spB, spC], { transformOrigin: '50% 50%' });

    const tl = gsap.timeline({ id: 'pip-opener' });
    tl.from(dome, { y: 64, scaleY: 0.9, duration: 0.95, ease: 'power4.out' }, 0)
      .from(leafL, { rotation: -22, scale: 0.7, duration: 0.7, ease: 'elastic.out(1, 0.5)' }, 0.32)
      .from(leafR, { rotation: 24, scale: 0.7, duration: 0.75, ease: 'elastic.out(1, 0.5)' }, 0.38)
      .to([spA, spB, spC], { y: -8, rotation: 18, stagger: 0.14, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.4);

    // Subtle idle breathing
    tl.to(dome, { scaleY: 1.025, scaleX: 0.985, y: -4, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 1.0);
    activeTimeline = tl;
    window.__timelines['pip-opener'] = tl;
    return tl;
  }

  if (mode === 'welcome') {
    const char = svg.querySelector('.rig-character');
    const shadow = svg.querySelector('.rig-shadow');
    const armL = svg.querySelector('.rig-arm-l');
    const armR = svg.querySelector('.rig-arm-r');
    const basket = svg.querySelector('.rig-basket');
    const leafL = svg.querySelector('.rig-leaf-l');
    const leafR = svg.querySelector('.rig-leaf-r');
    const eyeL = svg.querySelector('.rig-eye-l');
    const eyeR = svg.querySelector('.rig-eye-r');
    const cloudL = svg.querySelector('.rig-cloud-l');
    const cloudR = svg.querySelector('.rig-cloud-r');

    gsap.set(char, { transformOrigin: '50% 96%' });
    gsap.set(shadow, { transformOrigin: '50% 50%' });
    gsap.set(armL, { transformOrigin: '92% 8%' });
    gsap.set(armR, { transformOrigin: '10% 92%' });
    gsap.set(basket, { transformOrigin: '50% 8%' });
    gsap.set(leafL, { transformOrigin: '100% 96%' });
    gsap.set(leafR, { transformOrigin: '0% 96%' });
    gsap.set([eyeL, eyeR], { transformOrigin: '50% 50%' });

    // Entrance acting (Anticipation -> Leap -> Overshoot -> Follow-through settle)
    const tl = gsap.timeline({ id: 'pip-welcome' });
    tl.from(char, { y: 26, scaleY: 0.88, scaleX: 1.08, opacity: 0, duration: 0.55, ease: 'back.out(1.6)' }, 0)
      .from(shadow, { scaleX: 0.65, opacity: 0, duration: 0.45, ease: 'power3.out' }, 0)
      .from(armR, { rotation: -28, duration: 0.6, ease: 'elastic.out(1, 0.5)' }, 0.14)
      .from(armL, { rotation: 14, duration: 0.6, ease: 'back.out(1.5)' }, 0.18)
      .from(leafL, { rotation: -18, duration: 0.7, ease: 'elastic.out(1, 0.45)' }, 0.22)
      .from(leafR, { rotation: 22, duration: 0.75, ease: 'elastic.out(1, 0.45)' }, 0.26);

    // Offset secondary acting loops (never move arms/leaves identically)
    tl.to(char, { y: -5, scaleY: 1.02, duration: 1.7, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.6)
      .to(shadow, { scaleX: 0.9, duration: 1.7, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.6)
      .to(armR, { rotation: 16, duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.65)
      .to(armL, { rotation: -5, duration: 1.7, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.75)
      .to(basket, { rotation: 4, duration: 1.7, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.85)
      .to(leafR, { rotation: 8, duration: 1.5, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.7)
      .to(leafL, { rotation: -6, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.82)
      .to(cloudL, { x: 8, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0)
      .to(cloudR, { x: -7, duration: 3.8, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.2);

    // Natural asymmetric blink loop
    blinkTimeline = gsap.timeline({ repeat: -1, repeatDelay: 2.9 });
    blinkTimeline
      .to(eyeL, { scaleY: 0.12, duration: 0.08, ease: 'power2.in' }, 0)
      .to(eyeR, { scaleY: 0.12, duration: 0.08, ease: 'power2.in' }, 0.02)
      .to(eyeL, { scaleY: 1, duration: 0.12, ease: 'power2.out' }, 0.1)
      .to(eyeR, { scaleY: 1, duration: 0.12, ease: 'power2.out' }, 0.13);

    // Interactive Tap-Pip squash & joyful hop!
    container.style.cursor = 'pointer';
    container.onclick = () => {
      const react = gsap.timeline();
      react
        .to(char, { scaleY: 0.84, scaleX: 1.14, y: 6, duration: 0.09, ease: 'power2.in' })
        .to(char, { scaleY: 1.12, scaleX: 0.92, y: -18, duration: 0.18, ease: 'power3.out' })
        .to(armR, { rotation: 28, duration: 0.16, ease: 'back.out(1.7)' }, '<')
        .to(leafL, { rotation: -24, duration: 0.2, ease: 'back.out(1.7)' }, '<0.04')
        .to(leafR, { rotation: 26, duration: 0.2, ease: 'back.out(1.7)' }, '<0.06')
        .to(char, { scaleY: 1, scaleX: 1, y: 0, duration: 0.36, ease: 'elastic.out(1, 0.45)' })
        .to([armR, leafL, leafR], { rotation: 0, duration: 0.34, ease: 'elastic.out(1, 0.5)' }, '<0.05');
    };

    activeTimeline = tl;
    window.__timelines['pip-welcome'] = tl;
    return tl;
  }

  if (mode === 'alerts') {
    const char = svg.querySelector('.rig-character');
    const card = svg.querySelector('.rig-alert-card');
    const rays = svg.querySelector('.rig-rays');
    const leafL = svg.querySelector('.rig-leaf-l');
    const leafR = svg.querySelector('.rig-leaf-r');

    gsap.set(char, { transformOrigin: '50% 95%' });
    gsap.set(leafL, { transformOrigin: '100% 96%' });
    gsap.set(leafR, { transformOrigin: '0% 96%' });
    gsap.set([card, rays], { transformOrigin: '50% 50%' });

    const tl = gsap.timeline({ id: 'pip-alerts' });
    tl.from(char, { y: 18, scale: 0.92, opacity: 0, duration: 0.45, ease: 'back.out(1.4)' }, 0)
      .from(card, { y: 14, scale: 0.82, opacity: 0, duration: 0.48, ease: 'elastic.out(1, 0.55)' }, 0.14)
      .from(rays, { scale: 0.5, opacity: 0, duration: 0.3, ease: 'back.out(1.8)' }, 0.28)
      .to(card, { y: -5, rotation: -1.5, duration: 1.9, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.65)
      .to(rays, { scale: 1.08, opacity: 0.75, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.65)
      .to(leafL, { rotation: -7, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.5)
      .to(leafR, { rotation: 8, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.6);

    activeTimeline = tl;
    window.__timelines['pip-alerts'] = tl;
    return tl;
  }

  if (mode === 'celebrate') {
    const char = svg.querySelector('.rig-character');
    const halo = svg.querySelector('.rig-halo');
    const armL = svg.querySelector('.rig-arm-l');
    const armR = svg.querySelector('.rig-arm-r');
    const leafL = svg.querySelector('.rig-leaf-l');
    const leafR = svg.querySelector('.rig-leaf-r');
    const badge = svg.querySelector('.rig-badge');
    const checkPath = svg.querySelector('.rig-check-path');
    const spA = svg.querySelector('.rig-sparkle-a');
    const spB = svg.querySelector('.rig-sparkle-b');
    const spC = svg.querySelector('.rig-sparkle-c');

    gsap.set(char, { transformOrigin: '50% 95%' });
    gsap.set([halo, badge, spA, spB, spC], { transformOrigin: '50% 50%' });
    gsap.set(armL, { transformOrigin: '92% 94%' });
    gsap.set(armR, { transformOrigin: '8% 94%' });
    gsap.set(leafL, { transformOrigin: '100% 96%' });
    gsap.set(leafR, { transformOrigin: '0% 96%' });

    if (checkPath && typeof checkPath.getTotalLength === 'function') {
      const len = checkPath.getTotalLength();
      gsap.set(checkPath, { strokeDasharray: len, strokeDashoffset: len });
    }

    const tl = gsap.timeline({ id: 'pip-celebrate' });
    tl.from(halo, { scale: 0.5, opacity: 0, duration: 0.55, ease: 'power4.out' }, 0)
      .from(char, { y: 30, scaleY: 0.85, opacity: 0, duration: 0.55, ease: 'back.out(1.6)' }, 0.06)
      .from(armL, { rotation: 24, duration: 0.6, ease: 'elastic.out(1, 0.5)' }, 0.18)
      .from(armR, { rotation: -26, duration: 0.65, ease: 'elastic.out(1, 0.5)' }, 0.22)
      .from(badge, { scale: 0.4, opacity: 0, duration: 0.45, ease: 'back.out(1.8)' }, 0.25)
      .to(checkPath, { strokeDashoffset: 0, duration: 0.38, ease: 'power3.out' }, 0.42)
      .to(char, { y: -6, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.7)
      .to(leafL, { rotation: -10, duration: 1.3, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.7)
      .to(leafR, { rotation: 12, duration: 1.15, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.75)
      .to([spA, spB, spC], { scale: 1.25, rotation: 24, stagger: 0.18, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0.5);

    container.style.cursor = 'pointer';
    container.onclick = () => {
      gsap.timeline()
        .to(char, { scaleY: 0.86, scaleX: 1.12, duration: 0.08, ease: 'power2.in' })
        .to(char, { scaleY: 1.1, scaleX: 0.92, y: -14, duration: 0.18, ease: 'power3.out' })
        .to(badge, { scale: 1.2, rotation: -6, duration: 0.18, ease: 'back.out(1.8)' }, '<')
        .to(char, { scaleY: 1, scaleX: 1, y: 0, duration: 0.38, ease: 'elastic.out(1, 0.45)' })
        .to(badge, { scale: 1, rotation: 0, duration: 0.32, ease: 'elastic.out(1, 0.5)' }, '<0.04');
    };

    activeTimeline = tl;
    window.__timelines['pip-celebrate'] = tl;
    return tl;
  }

  return null;
}
