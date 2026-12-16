import { MASCOTS } from './prototype/mascots.js';

function mountHeroAndOutroPip() {
  const heroMount = document.getElementById('heroPipMount');
  const heroSquircle = document.getElementById('heroPipSquircle');
  const outroMount = document.getElementById('outroPipMount');
  const gsap = window.gsap;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  if (heroMount) {
    heroMount.innerHTML = MASCOTS.welcomeTote();
    const heroSvg = heroMount.querySelector('svg');
    if (heroSvg) {
      heroSvg.setAttribute('width', '136');
      heroSvg.setAttribute('height', '104');
      heroSvg.style.display = 'block';
      heroSvg.style.pointerEvents = 'none';

      if (gsap && !reduced) {
        const char = heroSvg.querySelector('.rig-character');
        const leafL = heroSvg.querySelector('.rig-leaf-l');
        const leafR = heroSvg.querySelector('.rig-leaf-r');
        const armR = heroSvg.querySelector('.rig-arm-r');
        const eyeL = heroSvg.querySelector('.rig-eye-l');
        const eyeR = heroSvg.querySelector('.rig-eye-r');

        if (char) gsap.set(char, { transformOrigin: '50% 85%' });
        if (leafL) gsap.set(leafL, { transformOrigin: '100% 95%' });
        if (leafR) gsap.set(leafR, { transformOrigin: '0% 95%' });
        if (armR) gsap.set(armR, { transformOrigin: '10% 80%' });

        if (char) {
          gsap.to(char, {
            y: -4,
            scaleY: 1.03,
            rotation: 1.5,
            duration: 2.2,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1
          });
        }
        if (leafR) {
          gsap.to(leafR, { rotation: 8, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1 });
        }
        if (leafL) {
          gsap.to(leafL, { rotation: -7, duration: 2.1, ease: 'sine.inOut', yoyo: true, repeat: -1 });
        }
        if (armR) {
          gsap.to(armR, { rotation: 10, duration: 1.3, ease: 'sine.inOut', yoyo: true, repeat: -1 });
        }
        if (eyeL && eyeR) {
          gsap.timeline({ repeat: -1, repeatDelay: 3.1 })
            .to([eyeL, eyeR], { scaleY: 0.2, transformOrigin: '50% 50%', duration: 0.08, ease: 'power2.in' })
            .to([eyeL, eyeR], { scaleY: 1, duration: 0.14, ease: 'power2.out' });
        }

        if (heroSquircle && char) {
          heroSquircle.style.cursor = 'pointer';
          heroSquircle.addEventListener('click', () => {
            gsap.timeline()
              .to(char, { scaleY: 0.86, scaleX: 1.1, y: 3, duration: 0.08, ease: 'power2.in' })
              .to(char, { scaleY: 1.08, scaleX: 0.94, y: -7, duration: 0.16, ease: 'power3.out' })
              .to(char, { scaleY: 1, scaleX: 1, y: 0, duration: 0.28, ease: 'elastic.out(1, 0.55)' });
          });
        }
      }
    }
  }

  if (outroMount) {
    outroMount.innerHTML = MASCOTS.celebrate();
    const outroSvg = outroMount.querySelector('svg');
    if (outroSvg) {
      outroSvg.setAttribute('width', '68');
      outroSvg.setAttribute('height', '60');
      outroSvg.style.display = 'block';
      if (gsap && !reduced) {
        const char = outroSvg.querySelector('.rig-character');
        if (char) {
          gsap.set(char, { transformOrigin: '50% 85%' });
          gsap.to(char, {
            y: -3,
            rotation: -2,
            duration: 2.0,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1
          });
        }
      }
    }
  }
}

function initPrototypeControls() {
  const frame = document.getElementById('liveProtoFrame');
  const resetBtn = document.getElementById('protoResetBtn');
  const phoneScreen = document.getElementById('protoPhoneScreen');
  const unlockBtn = document.getElementById('protoUnlockBtn');
  const exitBtn = document.getElementById('protoExitBtn');

  if (resetBtn && frame) {
    resetBtn.addEventListener('click', () => {
      if (frame.contentWindow) {
        frame.contentWindow.postMessage({ type: 'reset-prototype' }, '*');
      } else {
        frame.src = './prototype/index.html?embed=1';
      }
      resetBtn.textContent = 'Reset!';
      window.setTimeout(() => {
        resetBtn.textContent = 'Reset prototype';
      }, 1400);
    });
  }

  const protoTouchGuard = document.getElementById('protoTouchGuard');
  if (phoneScreen && protoTouchGuard && exitBtn) {
    const unlockPhone = () => {
      phoneScreen.classList.add('unlocked');
      exitBtn.hidden = false;
    };
    protoTouchGuard.addEventListener('click', unlockPhone);
    unlockBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      unlockPhone();
    });

    exitBtn.addEventListener('click', () => {
      phoneScreen.classList.remove('unlocked');
      exitBtn.hidden = true;
    });
  }
}

const STEP_NOTES = {
  welcome: 'Welcome: Warm opening greeting with zero sign-up pressure.',
  value: 'Farm Value: Two quick slides show fresh farm picks before asking anything.',
  coverage: 'Area Covered?: Checks delivery availability right away so shoppers never waste time.',
  waitlist: 'Join Waitlist: Friendly fallback if an address is outside the current route.',
  meals: 'Household Setup: Presets or a one-row custom stepper for People & Meals per week.',
  diet: 'Diet & Allergies: Six diet picks and custom allergies on one zero-scroll screen.',
  crate: 'Customise Box: Shoppers preview their items and swap or undo anytime.',
  save: 'Save & Trial: Sign-up and transparent billing appear only after customising.',
  confirm: 'Box Confirmed: Reservation wraps up with delivery reminder options.'
};

async function initScrollTriggeredFlow() {
  const stage = document.getElementById('seecodeFlowStage');
  const replayBtn = document.getElementById('replayFlowBtn');
  const hint = document.getElementById('flowStepHint');
  if (!stage) return;

  const mobileMq = window.matchMedia('(max-width: 767.98px)');
  let currentMode = null;
  let buildTimeline = null;
  let hasBuilt = false;

  const sequence = [
    { node: 'welcome', edges: [] },
    { node: 'value', edges: ['welcome-value'] },
    { node: 'coverage', edges: ['value-coverage'] },
    { node: 'waitlist', edges: ['coverage-waitlist'] },
    { node: 'meals', edges: ['coverage-meals'] },
    { node: 'diet', edges: ['meals-diet'] },
    { node: 'crate', edges: ['diet-crate'] },
    { node: 'save', edges: ['crate-save'] },
    { node: 'confirm', edges: ['save-confirm'] }
  ];

  const loadAndBindSvg = async (useMobile, autoPlay) => {
    const targetMode = useMobile ? 'mobile' : 'desktop';
    if (currentMode === targetMode && stage.querySelector('svg')) return;
    currentMode = targetMode;
    const svgPath = useMobile
      ? './assets/diagrams/sprout-flow-mobile.svg'
      : './assets/diagrams/sprout-flow.svg';

    try {
      const res = await fetch(svgPath);
      if (!res.ok) return;
      stage.innerHTML = await res.text();
    } catch {
      return;
    }

    const svg = stage.querySelector('svg');
    if (!svg) return;

    const gsap = window.gsap;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const allNodes = Array.from(svg.querySelectorAll('[data-sc-node]'));
    const allEdges = Array.from(svg.querySelectorAll('[data-sc-edge]'));

    allNodes.forEach((node) => {
      const id = node.getAttribute('data-sc-node');
      node.setAttribute('tabindex', '0');
      node.setAttribute('role', 'button');
      node.setAttribute('aria-label', STEP_NOTES[id] || id);
      const selectNode = () => {
        allNodes.forEach((n) => n.classList.remove('sc-active'));
        node.classList.add('sc-active');
        if (hint && STEP_NOTES[id]) hint.textContent = STEP_NOTES[id];
      };
      node.addEventListener('click', selectNode);
      node.addEventListener('mouseenter', selectNode);
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectNode();
        }
      });
    });

    const resetHiddenState = () => {
      if (!gsap) return;
      gsap.set(allNodes, { opacity: 0, y: 10, scale: 0.94, transformOrigin: '50% 50%' });
      allEdges.forEach((edge) => {
        const line = edge.querySelector('.e-line');
        const head = edge.querySelector('.e-head');
        const label = edge.querySelector('.e-label-g');
        if (line && typeof line.getTotalLength === 'function') {
          const len = line.getTotalLength();
          gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
        }
        if (head) gsap.set(head, { opacity: 0 });
        if (label) gsap.set(label, { opacity: 0 });
      });
    };

    stage._playBuild = () => {
      if (reduced || !gsap) {
        allNodes.forEach((n) => { n.style.opacity = '1'; });
        hasBuilt = true;
        return;
      }
      if (buildTimeline) buildTimeline.kill();
      resetHiddenState();
      hasBuilt = true;
      buildTimeline = gsap.timeline();

      sequence.forEach((step, idx) => {
        const nodeEl = svg.querySelector(`[data-sc-node="${step.node}"]`);
        const tOffset = idx === 0 ? 0.05 : '>-0.08';

        step.edges.forEach((edgeId) => {
          const edgeEl = svg.querySelector(`[data-sc-edge="${edgeId}"]`);
          if (!edgeEl) return;
          const line = edgeEl.querySelector('.e-line');
          const head = edgeEl.querySelector('.e-head');
          const label = edgeEl.querySelector('.e-label-g');
          if (line) {
            buildTimeline.to(line, { strokeDashoffset: 0, duration: 0.24, ease: 'power2.out' }, tOffset);
          }
          if (head) {
            buildTimeline.to(head, { opacity: 1, duration: 0.14 }, '<0.14');
          }
          if (label) {
            buildTimeline.to(label, { opacity: 1, duration: 0.16 }, '<');
          }
        });

        if (nodeEl) {
          buildTimeline.to(nodeEl, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.28,
            ease: 'back.out(1.4)'
          }, step.edges.length ? '<0.12' : tOffset);
        }
      });
    };

    if (!reduced && gsap) {
      resetHiddenState();
    }
    if (autoPlay) {
      stage._playBuild();
    }
  };

  await loadAndBindSvg(mobileMq.matches, false);

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasBuilt) {
            stage._playBuild?.();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(stage);
  } else {
    stage._playBuild?.();
  }

  mobileMq.addEventListener?.('change', (e) => {
    loadAndBindSvg(e.matches, hasBuilt);
  });

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      stage._playBuild?.();
    });
  }
}

function initExpandingFooter() {
  const footer = document.querySelector('.dark-footer');
  if (!footer) return;

  const updateFooterState = () => {
    const rect = footer.getBoundingClientRect();
    let frameOffsetTop = 0;
    let viewportH = window.innerHeight;

    try {
      if (window.parent && window.parent !== window && window.frameElement) {
        frameOffsetTop = window.frameElement.getBoundingClientRect().top;
        viewportH = window.parent.innerHeight;
      }
    } catch {
      // Fallback to own window metrics
    }

    const screenTop = frameOffsetTop + rect.top;
    const screenBottom = frameOffsetTop + rect.bottom;
    const shouldExpand = screenTop <= viewportH * 0.58 || screenBottom <= viewportH + 40;
    footer.style.setProperty('--host-vh', `${Math.max(480, Math.round(viewportH * 0.86))}px`);
    footer.classList.toggle('is-expanded', shouldExpand);
  };

  updateFooterState();

  try {
    const scrollHost = window.parent && window.parent !== window ? window.parent : window;
    scrollHost.addEventListener('scroll', updateFooterState, { passive: true });
    scrollHost.addEventListener('resize', updateFooterState, { passive: true });
  } catch {
    window.addEventListener('scroll', updateFooterState, { passive: true });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.parent && window.parent !== window) {
    document.body.classList.add('in-portfolio-embed');
  }
  mountHeroAndOutroPip();
  initPrototypeControls();
  initScrollTriggeredFlow();
  initExpandingFooter();
});
