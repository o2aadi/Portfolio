import { MASCOTS, ICONS, DIET_ICONS } from './mascots.js';
import { mountMascotTimeline, destroyMascotTimeline } from './mascot-motion.js';

const SCREENS = [
  { id: 1, title: 'Branded Splash', tag: 'Airbnb 01–02 + Headspace 01', note: 'Warm Oat Cream (#FAF7F2) splash with semantic Begin button and 550ms brand reveal.' },
  { id: 2, title: 'Harvest Opener', tag: 'Headspace 02', note: 'Sensory opener with Pip dome + returning-member Log in entry point.' },
  { id: 3, title: 'Value & Farm Proof', tag: 'Headspace 11–12', note: 'Swipeable 2-slide collage with 44×44pt dot targets and Karnataka farm proof.' },
  { id: 4, title: 'Name & PIN Check', tag: 'Airbnb 03–05', note: 'Semantic labels, autofill, 6-digit Bengaluru PIN (560xxx), waitlist & inline validation.' },
  { id: 5, title: 'Mascot Welcome', tag: 'Ahead 221 + Gentler 3', note: 'Personalized Bengaluru greeting with ~60s expectation and 220×58pt pill.' },
  { id: 6, title: 'Household Size', tag: 'Headspace 13–14', note: '4 presets + compact single-row Custom people & meals/wk toggle (up to 35/wk).' },
  { id: 7, title: 'Dietary Preferences', tag: 'Acorns + Fotor', note: 'Indian dietary styles (Pure Veg, Millet, Pantry) + allergen chips & custom write-in.' },
  { id: 8, title: 'Box Mix & Cadence', tag: 'Fotor + Headspace 17', note: 'Explicit INR pricing across all 3 tiers (₹999 / ₹1,299 / ₹1,599) + cadence selector.' },
  { id: 9, title: 'Box Preview (Win)', tag: 'Value-First Payoff', note: 'Expandable full-item preview + 44pt Swap buttons + ₹0 due today reassurance.' },
  { id: 10, title: 'Save Box Auth Gate', tag: 'Airbnb 03–12', note: 'Focus-managed modal sheet with Escape/drag handle, Log in toggle & password rules.' },
  { id: 11, title: 'First-Box Timeline', tag: 'Headspace 17', note: 'Transparent 3-node timeline with INR pricing, UPI/cards & Browse market escape.' },
  { id: 12, title: 'Alerts & OS Prompt', tag: 'Airbnb 14–16 + Headspace 18', note: 'Winking Pip, granular toggle, and native iOS double opt-in with decline fallback.' },
  { id: 13, title: 'Harvest Celebration', tag: 'Remote 23 + Headspace 19', note: 'High-contrast celebration adapting reminder copy to push vs email fallback.' },
  { id: 14, title: 'First-Run Home', tag: 'Airbnb 17 + Remote 24', note: 'WCAG AA tab contrast (#C2410C), 44pt actions, live search & working 5-tab navigation.' }
];

const ITEM_CATALOG = {
  tomatoes: { id: 'tomatoes', name: 'Nati Heirloom Tomatoes', farm: 'Nandi Foothills Farm', weight: '500 g', img: './assets/item_tomatoes.jpg', tag: 'Picked Tue AM', swaps: ['lemons', 'carrots', 'honey'] },
  sourdough: { id: 'sourdough', name: 'Ragi Country Sourdough', farm: 'Indiranagar Hearth', weight: '600 g', img: './assets/item_sourdough.jpg', tag: 'Baked Tue AM', swaps: ['honey', 'olive', 'lemons'] },
  olive: { id: 'olive', name: 'Cold-Pressed Herb Oil', farm: 'Mandya Cold-Press', weight: '500 ml', img: './assets/item_olive_oil.jpg', tag: 'Single Origin', swaps: ['honey', 'sourdough', 'lemons'] },
  carrots: { id: 'carrots', name: 'Ooty Rainbow Carrots', farm: 'Nandi Foothills Farm', weight: '500 g', img: './assets/item_carrots.jpg', tag: 'Zero-Pesticide', swaps: ['tomatoes', 'lemons', 'honey'] },
  lemons: { id: 'lemons', name: 'Gondhoraj & Kagzi Limes', farm: 'Ramanagara Grove', weight: '400 g', img: './assets/item_lemons.jpg', tag: 'Tree-Ripened', swaps: ['tomatoes', 'carrots', 'honey'] },
  honey: { id: 'honey', name: 'Coorg Forest Honey', farm: 'Kodagu Apiary', weight: '350 g', img: './assets/item_honey.jpg', tag: 'Raw & Unfiltered', swaps: ['sourdough', 'olive', 'lemons'] }
};

const SLOT_DEFAULTS = ['tomatoes', 'sourdough', 'olive', 'carrots'];

const EXTRA_ITEMS_POOL = [
  'Yelakki Bananas (6 pcs)', 'Kanakapura Baby Spinach (250 g)', 'Coorg Forest Honey',
  'Free-Range Country Eggs (6 pcs)', 'Nati Coriander & Curry Leaves', 'Stone-Ground Ragi Flour (500 g)',
  'Nilgiri Hass Avocados (2 pcs)', 'Himachal Crisp Apples (500 g)', 'Ooty Red Radishes (250 g)',
  'A2 Bilona Cow Ghee (250 ml)', 'Nati Garlic & Madras Onions', 'Artisanal Salted Butter (200 g)',
  'Palak & Methi Bunch', 'English Cucumbers (500 g)', 'Roasted Nilgiri Almond Butter',
  'Tender Green Peas (400 g)', 'Coorg Mandarins (500 g)', 'Fresh Malai Paneer (200 g)',
  'Kallathi Fresh Turmeric', 'Baby Potatoes (500 g)', 'Byadgi Chilli & Spice Rub',
  'Nashik Black Seedless Grapes', 'Fresh Pudina & Tulsi', 'Sprouted Millet Granola',
  'Mango & Pepper Preserve', 'Tender Coconut Water (2 pcs)', 'Cold-Pressed Coconut Oil (500 ml)',
  'Heritage Idli-Dosa Batter (1 kg)'
];

const ALLERGIES = ['Peanuts', 'Dairy', 'Gluten', 'Sesame'];

const BENGALURU_AREAS = {
  '560001': 'MG Road, Bengaluru',
  '560003': 'Malleshwaram, Bengaluru',
  '560034': 'Koramangala, Bengaluru',
  '560038': 'Indiranagar, Bengaluru',
  '560041': 'Jayanagar, Bengaluru',
  '560066': 'Whitefield, Bengaluru',
  '560071': 'Domlur, Bengaluru',
  '560095': 'Koramangala 4th Blk, Bengaluru',
  '560102': 'HSR Layout, Bengaluru'
};

const state = {
  currentScreen: 1,
  splashLit: false,
  carouselSlide: 0,
  firstName: 'Ananya',
  zip: '560038',
  zipError: '',
  waitlistJoined: false,
  household: 'couple',
  customHousehold: false,
  peopleCount: 2,
  mealsPerWeek: 6,
  diets: new Set(['veg', 'baker']),
  allergies: new Set(),
  customAllergies: [],
  customAllergyDraft: '',
  boxMix: 'balanced',
  cadence: 'weekly',
  showAllItems: false,
  slotOverrides: {},
  activeSwapSlot: null,
  likedItems: new Set(['tomatoes']),
  authMode: 'entry', // 'entry' | 'password' | 'login'
  authEmail: 'ananya.rao@gmail.com',
  authPassword: '',
  authError: '',
  showPassword: false,
  authLoading: false,
  boxReserved: true,
  dealsToggle: false,
  iosAlertOpen: false,
  notificationsAllowed: true,
  tipDismissed: false,
  activeTab: 'box',
  homeSearch: '',
  homeFilterOrganicOnly: false,
  homeToast: '',
  focusedField: null,
  modalReturnScreen: 9,
  enteredScreen: 1,
  shakeField: null,
  justSwappedSlot: null,
  justLikedId: null
};

const screensMount = document.getElementById('screensMount');
const screenNav = document.getElementById('screenNav');
const screenRationale = document.getElementById('screenRationale');
const statusBar = document.getElementById('statusBar');
const homeIndicator = document.getElementById('homeIndicator');

function esc(str) {
  return String(str).replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
}

function parsePin6(raw) {
  const m = String(raw || '').replace(/\s+/g, '').match(/^(\d{6})$/);
  return m ? m[1] : null;
}

function isBengaluruPin(pin) {
  return Boolean(pin && pin.startsWith('560'));
}

function formatINR(amt) {
  return '₹' + Number(amt).toLocaleString('en-IN');
}

function getBoxPrice() {
  const base = state.boxMix === 'produce' ? { first: 599, regular: 999 }
    : state.boxMix === 'pantry' ? { first: 959, regular: 1599 }
    : { first: 779, regular: 1299 };
  if (state.customHousehold) {
    const extra = Math.max(0, Math.round((state.peopleCount * state.mealsPerWeek - 12) * 35));
    return { first: base.first + Math.round(extra * 0.6), regular: base.regular + extra };
  }
  return base;
}

function getCuratedItemCount() {
  if (state.customHousehold) {
    return Math.min(32, Math.max(6, Math.round(3.5 + state.peopleCount * 1.5 + state.mealsPerWeek * 0.75)));
  }
  const map = { solo: 8, couple: 11, family: 17, host: 14 };
  return map[state.household] || 11;
}

function renderSidebarNav() {
  screenNav.innerHTML = SCREENS.map(s => `
    <button class="screen-nav-btn ${s.id === state.currentScreen ? 'active' : ''}" data-jump="${s.id}" type="button">
      <span class="screen-nav-num">${String(s.id).padStart(2, '0')}</span>
      <span style="flex:1">${s.title}</span>
    </button>
  `).join('');

  const meta = SCREENS.find(s => s.id === state.currentScreen);
  screenRationale.innerHTML = `
    <strong>${String(meta.id).padStart(2, '0')} · ${meta.title} (${meta.tag})</strong>
    ${meta.note}
  `;
}

let transitionTimer = null;

function applyMotionChoreography(direction, fromScreen, toScreen) {
  const active = document.querySelector('.screen.active');
  if (!active) return;

  const gsap = window.gsap;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (!gsap || reduced) {
    if (gsap) gsap.fromTo(active, { opacity: 0 }, { opacity: 1, duration: 0.16, ease: 'power1.out' });
    return;
  }

  gsap.killTweensOf(active);

  if (direction > 0 && toScreen === 2) {
    // 1 -> 2: Pip & headline gentle rise
    gsap.fromTo(active, { opacity: 0, y: 36, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.34, ease: 'power3.out', clearProps: 'transform' });
  } else if (direction > 0 && toScreen === 3) {
    // 2 -> 3: Shared Element Morph expansion
    gsap.fromTo(active, { opacity: 0, scale: 0.88, y: 18 }, { opacity: 1, scale: 1, y: 0, duration: 0.34, ease: 'back.out(1.25)', clearProps: 'transform' });
  } else if (direction > 0 && toScreen === 13) {
    // 12 -> 13: Radial harvest burst
    gsap.fromTo(
      active,
      { opacity: 0.5, clipPath: 'circle(10% at 50% 45%)' },
      { opacity: 1, clipPath: 'circle(130% at 50% 50%)', duration: 0.4, ease: 'power3.out', clearProps: 'clipPath' }
    );
  } else if (direction > 0 && toScreen === 9) {
    // 8 -> 9: Crate reveal expand
    gsap.fromTo(active, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.32, ease: 'power3.out', clearProps: 'transform' });
  } else {
    // Directional horizontal push
    const startX = direction >= 0 ? 72 : -72;
    gsap.fromTo(active, { opacity: 0, x: startX }, { opacity: 1, x: 0, duration: 0.28, ease: 'power3.out', clearProps: 'transform' });
  }

  // 38ms Stagger cascade on lists & cards
  const staggerTargets = active.querySelectorAll(
    '.option-card, .diet-card, .crate-card, .timeline-row, .value-card, .allergy-chip'
  );
  if (staggerTargets.length) {
    gsap.fromTo(
      staggerTargets,
      { opacity: 0, y: 16, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.24, stagger: 0.038, delay: 0.05, ease: 'power2.out', clearProps: 'transform' }
    );
  }

  const heroMascot = active.querySelector('.pip-svg, .sunrise-hero');
  if (heroMascot) {
    gsap.fromTo(heroMascot, { scale: 0.86, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.32, ease: 'back.out(1.5)', clearProps: 'transform' });
  }
}

function goTo(screenId, opts = {}) {
  const prev = state.currentScreen;
  const next = Math.max(1, Math.min(14, screenId));
  const direction = next >= prev ? 1 : -1;

  const commitTransition = () => {
    state.currentScreen = next;
    if (state.currentScreen !== prev) state.enteredScreen = state.currentScreen;
    state.activeSwapSlot = null;
    state.shakeField = null;
    state.justSwappedSlot = null;
    state.justLikedId = null;
    if (state.currentScreen !== 12) state.iosAlertOpen = false;
    if (opts.openLogin) {
      state.authMode = 'login';
      state.modalReturnScreen = 2;
    } else if (state.currentScreen === 10 && opts.fromPreview) {
      state.authMode = 'entry';
      state.modalReturnScreen = 9;
    }
    render();
    if (next !== prev) {
      applyMotionChoreography(direction, prev, next);
    }
    if (state.currentScreen === 1 && !state.splashLit) {
      setTimeout(() => {
        if (state.currentScreen === 1 && !state.splashLit) {
          state.splashLit = true;
          const lockup = document.getElementById('splashBrandLockup');
          const badge = document.getElementById('pipSplashStage');
          if (lockup) {
            lockup.style.opacity = '1';
            lockup.style.transform = 'scale(1)';
          }
          if (badge) {
            badge.style.filter = 'none';
          }
        }
      }, 550);
    }
    if (state.currentScreen === 10) {
      const authSheet = document.getElementById('authDialog');
      const authBackdrop = document.getElementById('authBackdrop');
      if (authSheet && authBackdrop) {
        authSheet.classList.add('is-dragging');
        authBackdrop.classList.add('is-dragging');
        authSheet.classList.remove('open');
        authBackdrop.classList.remove('open');
        void authSheet.offsetHeight;
        requestAnimationFrame(() => {
          authSheet.classList.remove('is-dragging');
          authBackdrop.classList.remove('is-dragging');
          void authSheet.offsetHeight;
          requestAnimationFrame(() => {
            authSheet.classList.add('open');
            authBackdrop.classList.add('open');
            document.getElementById('authEmailInput')?.focus();
          });
        });
      }
    }
  };

  if (next === prev || opts.instant) {
    commitTransition();
    return;
  }

  const gsap = window.gsap;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const currentEl = document.querySelector('.screen.active');
  if (currentEl && gsap && !reduced) {
    if (transitionTimer) clearTimeout(transitionTimer);
    gsap.killTweensOf(currentEl);
    if (prev === 2 && next === 3) {
      // Morph out Screen 2 into Screen 3
      const btn = currentEl.querySelector('.btn-compact-pill');
      const pip = document.getElementById('pipOpenerStage');
      if (btn) gsap.to(btn, { scaleX: 1.32, scaleY: 1.42, y: -36, opacity: 0, duration: 0.19, ease: 'power2.in' });
      if (pip) gsap.to(pip, { y: -32, scale: 0.88, opacity: 0, duration: 0.19, ease: 'power2.in' });
      gsap.to(currentEl, { opacity: 0, duration: 0.2, ease: 'power2.in', onComplete: commitTransition });
    } else {
      const exitX = direction >= 0 ? -42 : 42;
      gsap.to(currentEl, { x: exitX, opacity: 0, duration: 0.14, ease: 'power2.in', onComplete: commitTransition });
    }
  } else {
    commitTransition();
  }
}

function updateChromeTone() {
  const isDarkBg = state.currentScreen === 13;
  statusBar.classList.toggle('light', isDarkBg);
  homeIndicator.classList.toggle('light', isDarkBg);
}

function passwordChecks(pw) {
  return {
    len: pw.length >= 8,
    upper: /[A-Z]/.test(pw),
    num: /[0-9]/.test(pw),
    lower: /[a-z]/.test(pw)
  };
}

const CADENCE_DESC = {
  weekly: 'Delivered every Tuesday · Best for peak leafy greens',
  biweekly: 'Every other Tuesday · Balanced kitchen rhythm',
  monthly: 'First Tuesday monthly · Ideal for pantry & oils'
};

const SWITCH_CHECK_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1C1B18" stroke-width="3" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>`;
const HEART_FILLED_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="#F26419"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>`;

function bumpElement(el, cls = 'value-bump') {
  if (!el) return;
  const isHeart = cls === 'heart-burst' || el.classList.contains('card-heart-circle');
  el.classList.remove(cls, 'roll-digit');
  void el.offsetWidth;
  el.classList.add(cls);
  if (!isHeart) el.classList.add('roll-digit');
  el.addEventListener('animationend', () => {
    el.classList.remove(cls, 'roll-digit');
  }, { once: true });
}

function zipRouteBannerMarkup() {
  const pin6 = parsePin6(state.zip);
  const pinServiced = isBengaluruPin(pin6);
  const outOfArea = Boolean(pin6 && !pinServiced);
  if (pinServiced) {
    const area = BENGALURU_AREAS[pin6] || 'Bengaluru';
    return `
      <div style="margin-top:14px;padding:12px 14px;border-radius:12px;background:#EDF6F0;border:1px solid rgba(33,122,75,0.28);display:flex;align-items:center;gap:10px;">
        ${ICONS.checkGreen}
        <span style="font-size:13.5px;font-weight:600;color:#164A32;">Tuesdays &amp; Fridays in ${esc(area)} · ${esc(pin6)} (14 Karnataka farms)</span>
      </div>
    `;
  }
  if (outOfArea) {
    return `
      <div style="margin-top:14px;padding:14px;border-radius:12px;background:#FFF3D6;border:1px solid rgba(141,89,0,0.25);">
        <div style="font-size:13.5px;font-weight:700;color:#1C1B18;">We deliver in Bengaluru (560xxx) for now</div>
        <div style="font-size:12.5px;color:#635F58;margin-top:4px;">Expanding across India monthly. ${state.waitlistJoined ? '✓ You’re on the priority waitlist!' : 'Join the waitlist for ' + esc(pin6) + ' or try 560038.'}</div>
        ${!state.waitlistJoined ? `<button type="button" id="joinWaitlistBtn" class="pill-action-btn" style="margin-top:10px;min-height:44px;padding:0 16px;border-radius:9999px;border:none;background:#164A32;color:#FFFFFF;font-size:13px;font-weight:600;">Notify me when ${esc(pin6)} opens</button>` : ''}
      </div>
    `;
  }
  return '';
}

function showHomeToast(msg) {
  state.homeToast = msg;
  render();
  setTimeout(() => {
    if (state.homeToast === msg) {
      state.homeToast = '';
      render();
    }
  }, 2600);
}

function screenAttr(id) {
  const isModalUnderlying = id === 9 && state.currentScreen === 10;
  const active = state.currentScreen === id || isModalUnderlying;
  const swapOpen = Boolean(state.activeSwapSlot) && (id === 9 || id === 14);
  const hiddenFromA11y = state.currentScreen !== id || swapOpen;
  const enterCls = state.enteredScreen === id ? 'motion-enter' : '';
  return `class="screen ${active ? 'active' : ''} ${enterCls}" data-screen="${id}" ${hiddenFromA11y ? 'inert aria-hidden="true"' : ''}`;
}

function renderScreens() {
  const name = (state.firstName || '').trim() || 'Ananya';
  const pin6 = parsePin6(state.zip);
  const pinArea = (pin6 && BENGALURU_AREAS[pin6]) || 'Bengaluru';
  const price = getBoxPrice();
  const itemCount = getCuratedItemCount();
  const extraItems = EXTRA_ITEMS_POOL.slice(0, Math.max(0, itemCount - SLOT_DEFAULTS.length));
  const pw = passwordChecks(state.authPassword);
  const pwAllValid = pw.len && pw.upper && pw.num && pw.lower;

  const resolvedSlots = SLOT_DEFAULTS.map(slotId => {
    const activeId = state.slotOverrides[slotId] || slotId;
    return {
      slotId,
      swapped: Boolean(state.slotOverrides[slotId]),
      original: ITEM_CATALOG[slotId],
      item: ITEM_CATALOG[activeId]
    };
  });

  const filteredSlots = resolvedSlots.filter(({ item }) => {
    const q = state.homeSearch.trim().toLowerCase();
    const matchesQ = !q || item.name.toLowerCase().includes(q) || item.farm.toLowerCase().includes(q);
    const matchesFilter = !state.homeFilterOrganicOnly || item.farm === 'Nandi Foothills Farm';
    return matchesQ && matchesFilter;
  });

  const swapSlotObj = state.activeSwapSlot
    ? resolvedSlots.find(s => s.slotId === state.activeSwapSlot)
    : null;
  const swapOptions = swapSlotObj
    ? (swapSlotObj.original.swaps || []).filter(id => id !== swapSlotObj.item.id).map(id => ITEM_CATALOG[id])
    : [];

  const cadenceDesc = CADENCE_DESC[state.cadence];

  screensMount.innerHTML = `
    <!-- 01: Branded Splash -->
    <section ${screenAttr(1)} style="justify-content:center;align-items:center;">
      <div id="splashBrandLockup" style="display:flex;flex-direction:column;align-items:center;gap:14px;transition:transform 350ms ease,opacity 350ms ease;opacity:${state.splashLit ? 1 : 0.42};transform:scale(${state.splashLit ? 1 : 0.94});">
        <div id="pipSplashStage" style="filter:${state.splashLit ? 'none' : 'grayscale(1) contrast(0.5)'};transition:filter 420ms ease;">
          ${MASCOTS.logoMark(74)}
        </div>
        <div style="font-family:var(--font-display);font-size:22px;font-weight:700;letter-spacing:-0.02em;color:var(--text-primary);">
          sprout &amp; crate
        </div>
      </div>
      <div style="position:absolute;bottom:48px;">
        <button id="splashEnterBtn" class="btn-ghost-link" type="button" style="min-height:44px;padding:10px 24px;color:var(--text-primary);text-decoration:underline;text-underline-offset:3px;">Tap anywhere to begin</button>
      </div>
    </section>

    <!-- 02: Experiential Harvest Opener (Headspace 02) -->
    <section ${screenAttr(2)} style="justify-content:space-between;">
      <div style="padding:104px 24px 0;text-align:center;">
        <h2 class="type-display-xl" style="font-size:32px;">Picked at dawn near Bengaluru.</h2>
        <p class="type-body-lg" style="margin-top:10px;">Zero-pesticide Karnataka produce &amp; staples,<br>packed to your home kitchen’s rhythm.</p>
        <div style="margin-top:22px;display:flex;flex-direction:column;align-items:center;gap:8px;">
          <button class="btn-compact-pill" data-next="3" type="button" style="width:196px;height:52px;">Step inside</button>
          <button class="btn-ghost-link" id="openLoginFromStartBtn" type="button" style="min-height:44px;font-size:14px;">Already a member? Log in</button>
        </div>
      </div>
      <div id="pipOpenerStage" style="position:relative;width:393px;height:360px;pointer-events:none;">
        ${MASCOTS.risingDome()}
      </div>
    </section>

    <!-- 03: Value & Farm Proof Carousel (Headspace 11-12) -->
    <section ${screenAttr(3)}>
      <div class="screen-topbar" style="justify-content:center;padding-top:54px;">
        <div style="display:flex;gap:0;align-items:center;" role="tablist" aria-label="Value slides (${state.carouselSlide + 1} of 2)">
          <button type="button" class="carousel-dot-btn" data-slide="0" role="tab" aria-selected="${state.carouselSlide === 0}" aria-label="Slide 1 of 2">
            <span class="carousel-dot-pill" style="width:${state.carouselSlide===0?'22px':'8px'};background:${state.carouselSlide===0?'#1C1B18':'#8E887E'};"></span>
          </button>
          <button type="button" class="carousel-dot-btn" data-slide="1" role="tab" aria-selected="${state.carouselSlide === 1}" aria-label="Slide 2 of 2">
            <span class="carousel-dot-pill" style="width:${state.carouselSlide===1?'22px':'8px'};background:${state.carouselSlide===1?'#1C1B18':'#8E887E'};"></span>
          </button>
        </div>
      </div>

      <div class="carousel-viewport" id="carouselStage">
        <div class="carousel-track-200" id="carouselTrack200" style="transform:translateX(${state.carouselSlide === 0 ? '0px' : '-393px'});">
          <!-- Slide 1: Real Karnataka farms -->
          <div class="carousel-slide-pane">
            <div style="padding:8px 24px 0;">
              <h2 class="type-display-xl">Real Karnataka farms, zero mandi markup</h2>
              <p class="type-body-lg" style="margin-top:10px;">
                Direct from Chikkaballapur orchards and Indiranagar bakeries within 24 hours of harvest—zero plastic clutter.
              </p>
            </div>
            <div style="flex:1;margin-top:16px;padding:0 24px 104px;display:flex;flex-direction:column;justify-content:center;">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start;">
                <div style="background:#FFF3D6;border-radius:20px;padding:12px;box-shadow:0 12px 30px rgba(28,27,24,0.08);">
                  <img src="./assets/item_tomatoes.jpg" alt="Nati heirloom tomatoes on the vine" style="width:100%;height:112px;object-fit:cover;border-radius:12px;"/>
                  <div style="margin-top:10px;font-family:var(--font-display);font-weight:700;font-size:14px;color:var(--text-primary);">Nati Harvest</div>
                  <div style="font-size:12px;color:var(--text-secondary);">Picked Tue 5:30 AM</div>
                </div>

                <div style="background:#FFFFFF;border-radius:20px;padding:12px;margin-top:22px;box-shadow:0 14px 32px rgba(28,27,24,0.10);">
                  <img src="./assets/item_sourdough.jpg" alt="Ragi country sourdough loaf" style="width:100%;height:106px;object-fit:cover;border-radius:12px;"/>
                  <div style="margin-top:8px;font-family:var(--font-display);font-weight:700;font-size:13.5px;">Ragi Sourdough</div>
                  <div style="font-size:12px;color:#217A4B;font-weight:600;">Baked same morning</div>
                </div>
              </div>

              <div style="margin-top:18px;align-self:flex-start;background:#FFFFFF;border-radius:9999px;padding:8px 16px 8px 8px;display:inline-flex;align-items:center;gap:10px;box-shadow:0 10px 26px rgba(28,27,24,0.12);">
                <img src="./assets/farmer_elena.jpg" alt="Nandi Foothills grower smiling outdoors" style="width:40px;height:40px;border-radius:9999px;object-fit:cover;"/>
                <div>
                  <div style="font-size:12.5px;font-weight:700;color:var(--text-primary);">Nandi Foothills Farm</div>
                  <div style="font-size:12px;color:var(--text-secondary);">Chikkaballapur · 42 km away</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Slide 2: Loved by 28,000+ Bengaluru kitchens -->
          <div class="carousel-slide-pane">
            <div style="padding:8px 24px 0;">
              <h2 class="type-display-xl">Loved by 28,000+ Bengaluru kitchens</h2>
              <p class="type-body-lg" style="margin-top:10px;">
                Bengaluru households cut weekly food waste by 38% while enjoying seasonal nati produce, millets, and Coorg harvests.
              </p>
            </div>
            <div style="flex:1;margin-top:16px;padding:0 24px 104px;display:flex;flex-direction:column;justify-content:center;">
              <div style="display:flex;flex-direction:column;gap:14px;">
                <div style="background:#FFFFFF;border-radius:20px;padding:16px;display:flex;align-items:center;gap:14px;box-shadow:var(--shadow-floating);">
                  <img src="./assets/farmer_elena.jpg" alt="Nandi Foothills certified organic grower" style="width:54px;height:54px;border-radius:9999px;object-fit:cover;"/>
                  <div>
                    <div style="font-size:14px;font-weight:700;color:var(--text-primary);">“We harvest Tuesday dawn in Chikkaballapur so it reaches Indiranagar by breakfast.”</div>
                    <div style="font-size:12px;color:var(--text-secondary);margin-top:4px;">Nandi Foothills Collective — Certified Organic</div>
                  </div>
                </div>
                <div style="display:flex;gap:12px;">
                  <div style="flex:1;background:#FFF3D6;border-radius:18px;padding:16px;">
                    <div style="font-family:var(--font-display);font-size:26px;font-weight:800;color:#164A32;">4.9★</div>
                    <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;">Average crate rating across 1.2L+ Bengaluru orders</div>
                  </div>
                  <div style="flex:1;background:#FADCD0;border-radius:18px;padding:16px;">
                    <div style="font-family:var(--font-display);font-size:26px;font-weight:800;color:#1C1B18;">38%</div>
                    <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;">Less kitchen waste vs. quick-commerce runs</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>

      <div class="bottom-dock" style="background:transparent;position:absolute;left:0;right:0;bottom:0;">
        <button class="btn-primary-pill floating" id="carouselContinueBtn" type="button">
          ${state.carouselSlide === 0 ? 'Next' : 'Find farms near me'}
        </button>
      </div>
    </section>

    <!-- 04: Name & ZIP Check (Airbnb 03-05 grouped input + Semantic labels + Error clarity) -->
    <section ${screenAttr(4)}>
      <div class="curved-sky" style="height:142px;background:linear-gradient(180deg,#EDF6F0 0%,#DCEEE2 100%);">
        <button class="icon-circle-btn white-elevated" data-next="3" type="button" aria-label="Back" style="position:absolute;top:58px;left:24px;z-index:5;">${ICONS.back}</button>
        <div id="pipZipStage" style="position:absolute;right:26px;top:54px;">${MASCOTS.logoMark(52)}</div>
      </div>

      <div class="scroll-area" style="padding:12px 24px 16px;">
        <h2 class="type-title-md" style="font-size:25px;">First, where in Bengaluru?</h2>
        <p class="type-body-lg" style="margin-top:8px;">Tell us your name and 6-digit PIN code to unlock local Karnataka harvests.</p>

        <div class="grouped-input-box ${state.zipError ? 'error' : ''} ${state.shakeField==='zipBox' ? 'shake-error' : ''}" style="margin-top:20px;">
          <div class="input-cell ${state.focusedField==='firstName'?'focused':''}">
            <label class="input-float-label" for="firstNameInput">First name</label>
            <input class="text-input" id="firstNameInput" type="text" autocomplete="given-name" value="${esc(state.firstName)}" placeholder="Your first name" maxlength="24"/>
          </div>
          <div class="input-cell ${state.focusedField==='zip'?'focused':''}">
            <label class="input-float-label" for="zipInput">Delivery PIN code</label>
            <input class="text-input" id="zipInput" type="text" inputmode="numeric" autocomplete="postal-code" value="${esc(state.zip)}" placeholder="e.g. 560038 (try 400001 for waitlist)" maxlength="8"/>
          </div>
        </div>

        ${state.zipError ? `<p class="field-error-msg" role="alert" aria-live="polite">${esc(state.zipError)}</p>` : ''}

        <p class="type-caption" style="margin-top:10px;">We only ask to match your neighbourhood to our morning farm routes.</p>

        <div id="zipRouteStatus">${zipRouteBannerMarkup()}</div>
      </div>

      <div class="bottom-dock">
        <button class="btn-primary-pill" id="zipContinueBtn" type="button">Continue</button>
      </div>
    </section>

    <!-- 05: Personalized Mascot Welcome (2D HyperFrames-Rigged Pip + Tote) -->
    <section ${screenAttr(5)} style="background:linear-gradient(180deg,#EDF6F0 0%,#FAF7F2 68%);">
      <div style="padding:68px 24px 0;">
        <h2 class="type-display-xl" style="font-size:31px;">Let’s pack your first<br>box, ${esc(name)}!</h2>
        <p class="type-body-lg" style="margin-top:10px;max-width:295px;">Tell Pip how your home cooks—we’ll pack fresh Karnataka produce &amp; staples.</p>
      </div>

      <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;">
        <div id="pipWelcomeStage" style="width:340px;height:264px;display:grid;place-items:center;">
          ${MASCOTS.welcomeTote()}
        </div>
      </div>

      <div style="padding:0 24px 40px;display:flex;flex-direction:column;align-items:center;gap:10px;">
        <span style="font-size:12.5px;font-weight:600;color:var(--text-secondary);">Takes ~60 seconds · 3 quick steps</span>
        <button class="btn-compact-pill" data-next="6" type="button">Let’s get cooking</button>
      </div>
    </section>

    <!-- 06: Household Size & Custom Meal Segmentation (Headspace 13-14 + Custom 5 meals/day) -->
    <section ${screenAttr(6)}>
      <div class="curved-sky" style="height:146px;background:linear-gradient(180deg,#DCEEE2 0%,#EDF6F0 100%);">
        <div class="screen-topbar" style="padding-top:54px;">
          <button class="icon-circle-btn white-elevated" data-next="5" type="button" aria-label="Back">${ICONS.back}</button>
          <div class="progress-track"><div class="progress-fill" style="width:25%;"></div></div>
          <button class="skip-text-btn" data-next="7" type="button">Skip</button>
        </div>
      </div>

      <div class="scroll-area" id="screen6Scroll" style="padding:6px 24px 18px;">
        <h2 class="type-title-md" style="text-align:center;">Who are we cooking for?</h2>
        <p class="type-caption" style="text-align:center;margin-top:6px;">We’ll size your produce &amp; pantry staples to match</p>

        <div style="display:flex;flex-direction:column;gap:12px;margin-top:18px;">
          ${[
            { id: 'solo', label: 'Just me', sub: '1 person · 4 meals/wk · 6–8 items' },
            { id: 'couple', label: 'Couple / Flatmates', sub: '2 people · 6 meals/wk · 10–12 items' },
            { id: 'family', label: 'Family Table', sub: '4+ people · 10 meals/wk · 16–18 items' },
            { id: 'host', label: 'Weekend Host', sub: '6 people · 4 meals/wk · Entertaining' }
          ].map((opt, idx) => {
            const isSelected = !state.customHousehold && state.household === opt.id;
            return `
              <button class="option-pill-card ${isSelected ? 'selected' : ''}" data-household="${opt.id}" data-stagger style="--stagger-i:${idx};" type="button" aria-pressed="${isSelected}">
                <div>
                  <div style="font-family:var(--font-display);font-size:16px;font-weight:700;color:var(--text-primary);">${opt.label}</div>
                  <div style="font-size:13px;color:var(--text-secondary);margin-top:2px;">${opt.sub}</div>
                </div>
                <span class="radio-circle" aria-hidden="true">${isSelected ? ICONS.checkWhite : ''}</span>
              </button>
            `;
          }).join('')}
        </div>

        <!-- Custom Household & Meals/Week Toggle -->
        <div class="custom-household-card ${state.customHousehold ? 'open' : ''}" id="customHouseholdCard">
          <div class="custom-toggle-row">
            <div>
              <div style="font-family:var(--font-display);font-size:15px;font-weight:700;color:var(--text-primary);">Custom people &amp; meals</div>
              <div id="customHouseholdSub" style="font-size:12.5px;color:var(--text-secondary);margin-top:2px;">
                ${state.customHousehold ? `${state.peopleCount} ${state.peopleCount === 1 ? 'person' : 'people'} · ${state.mealsPerWeek} meals/wk` : 'Need a custom meal count per week?'}
              </div>
            </div>
            <button type="button" class="custom-switch ${state.customHousehold ? 'on' : ''}" id="customHouseholdSwitch" aria-label="Toggle custom people and meals per week" aria-expanded="${state.customHousehold}">
              <span class="custom-switch-knob" id="customSwitchKnob">${state.customHousehold ? SWITCH_CHECK_SVG : ''}</span>
            </button>
          </div>

          <div class="custom-stepper-drawer" id="customStepperDrawer" ${!state.customHousehold ? 'inert aria-hidden="true"' : ''}>
            <div class="custom-stepper-inner">
              <div class="custom-stepper-body">
                <div class="stepper-inline-grid">
                  <div class="stepper-col">
                    <span class="stepper-col-label">People</span>
                    <div class="stepper-controls">
                      <button type="button" class="stepper-btn" id="peopleDecBtn" aria-label="Decrease people" ${state.peopleCount <= 1 ? 'disabled' : ''}>−</button>
                      <span class="stepper-value" id="peopleVal">${state.peopleCount}</span>
                      <button type="button" class="stepper-btn" id="peopleIncBtn" aria-label="Increase people" ${state.peopleCount >= 10 ? 'disabled' : ''}>+</button>
                    </div>
                  </div>

                  <div class="stepper-inline-divider" aria-hidden="true"></div>

                  <div class="stepper-col">
                    <span class="stepper-col-label">Meals / week</span>
                    <div class="stepper-controls">
                      <button type="button" class="stepper-btn" id="mealsDecBtn" aria-label="Decrease meals per week" ${state.mealsPerWeek <= 1 ? 'disabled' : ''}>−</button>
                      <span class="stepper-value" id="mealsVal">${state.mealsPerWeek}</span>
                      <button type="button" class="stepper-btn" id="mealsIncBtn" aria-label="Increase meals per week" ${state.mealsPerWeek >= 35 ? 'disabled' : ''}>+</button>
                    </div>
                  </div>
                </div>

                <div style="padding:8px 12px;border-radius:10px;background:#EDF6F0;font-size:12.5px;font-weight:600;color:#164A32;display:flex;align-items:center;justify-content:space-between;">
                  <span>Custom box sizing</span>
                  <span id="customItemEstimate">~${itemCount} farm items/box</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="bottom-dock">
        <button class="btn-primary-pill" data-next="7" type="button">Continue</button>
      </div>
    </section>

    <!-- 07: Dietary & Allergy Exclusions (Zero-scroll above-the-fold fit on 393x852) -->
    <section ${screenAttr(7)}>
      <div class="screen-topbar sticky-scrim" style="padding:52px 24px 8px;">
        <button class="icon-circle-btn" data-next="6" type="button" aria-label="Back">${ICONS.back}</button>
        <div class="progress-track"><div class="progress-fill" style="width:50%;"></div></div>
        <button class="skip-text-btn" data-next="8" type="button">Skip</button>
      </div>

      <div class="scroll-area" id="screen7Scroll" style="padding:10px 24px 6px;">
        <h2 class="type-title-md" style="font-size:21.5px;">Dietary styles &amp; cravings?</h2>
        <p class="type-caption" style="margin-top:4px;font-size:13.5px;">Select all that apply — you can update anytime.</p>

        <div class="diet-grid" style="margin-top:12px;">
          ${[
            { id: 'veg', label: 'Pure Vegetarian', sub: 'Fresh veg, greens & paneer', icon: DIET_ICONS.plant },
            { id: 'omnivore', label: 'Eggetarian & All', sub: 'Country eggs, veg & pantry', icon: DIET_ICONS.omnivore },
            { id: 'millet', label: 'Millet & Gluten-Free', sub: 'Ragi, jowar & root veg', icon: DIET_ICONS.glutenFree },
            { id: 'baker', label: 'Sourdough & Bakes', sub: 'Ragi loaves & morning bakes', icon: DIET_ICONS.baker },
            { id: 'pantry', label: 'Masala & Pantry', sub: 'Cold-pressed oils & honey', icon: DIET_ICONS.pantry },
            { id: 'dairyFree', label: 'Vegan / Dairy-Free', sub: 'Plant milks, nuts & greens', icon: DIET_ICONS.dairyFree }
          ].map((d, idx) => {
            const sel = state.diets.has(d.id);
            return `
              <button class="diet-card ${sel ? 'selected' : ''}" data-diet="${d.id}" data-stagger style="--stagger-i:${idx};" type="button" aria-pressed="${sel}">
                <div style="width:100%;display:flex;justify-content:space-between;align-items:center;">
                  ${d.icon}
                  <span class="diet-check-dot" aria-hidden="true" style="width:20px;height:20px;border-radius:9999px;background:${sel ? '#164A32' : '#E5DFD3'};display:grid;place-items:center;">
                    ${sel ? ICONS.checkWhite : ''}
                  </span>
                </div>
                <div style="margin-top:6px;">
                  <div style="font-family:var(--font-display);font-size:14px;font-weight:700;color:var(--text-primary);line-height:1.18;">${d.label}</div>
                  <div style="font-size:12px;color:var(--text-secondary);margin-top:2px;line-height:1.2;">${d.sub}</div>
                </div>
              </button>
            `;
          }).join('')}
        </div>

        <!-- Food-Safety Allergy Exclusions + Custom Write-In -->
        <div style="margin-top:12px;padding-top:12px;border-top:1px solid #E6E1D8;">
          <label for="customAllergyInput" style="display:block;font-size:13px;font-weight:700;color:var(--text-primary);margin-bottom:8px;">Allergies or ingredients to exclude</label>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${ALLERGIES.map(a => {
              const active = state.allergies.has(a);
              return `<button type="button" class="quick-chip-btn ${active ? 'active' : ''}" data-allergy="${a}" aria-pressed="${active}">${active ? '✕ ' : ''}${a}</button>`;
            }).join('')}
            ${state.customAllergies.map(ca => `
              <button type="button" class="quick-chip-btn active" data-remove-custom-allergy="${esc(ca)}" aria-label="Remove custom allergy ${esc(ca)}">✕ ${esc(ca)}</button>
            `).join('')}
          </div>

          <div class="allergy-input-row">
            <div class="allergy-text-box" style="height:44px;">
              <input class="text-input" id="customAllergyInput" type="text" value="${esc(state.customAllergyDraft)}" placeholder="e.g. Mustard, Tree Nuts" maxlength="32" style="padding:0;font-size:14.5px;"/>
            </div>
            <button type="button" class="allergy-add-btn" id="addCustomAllergyBtn" style="height:44px;" ${state.customAllergyDraft.trim() ? '' : 'disabled'}>+ Add</button>
          </div>
        </div>
      </div>

      <div class="bottom-dock" style="padding:10px 24px 28px;">
        <button class="btn-primary-pill" id="dietContinueBtn" data-next="8" type="button">
          ${state.diets.size > 0 ? `Continue (${state.diets.size} selected)` : 'Continue with seasonal mix'}
        </button>
      </div>
    </section>

    <!-- 08: Box Mix & Cadence Selector (Explicit Price Transparency) -->
    <section ${screenAttr(8)}>
      <div class="screen-topbar" style="padding-top:54px;">
        <button class="icon-circle-btn" data-next="7" type="button" aria-label="Back">${ICONS.back}</button>
        <div class="progress-track"><div class="progress-fill" style="width:75%;"></div></div>
        <button class="skip-text-btn" data-next="9" type="button">Skip</button>
      </div>

      <div class="scroll-area" style="padding:12px 24px 16px;">
        <h2 class="type-title-md">Choose your box balance &amp; rhythm</h2>
        <p class="type-caption" style="margin-top:6px;">Pause, skip a week, or switch mix in one tap.</p>

        <div style="display:flex;flex-direction:column;gap:12px;margin-top:18px;">
          ${[
            { id: 'produce', title: 'Produce-Heavy', desc: '80% seasonal greens, fruit & herbs · 20% pantry', tag: '₹999/box' },
            { id: 'balanced', title: 'Balanced Harvest', desc: '60% farm produce · 40% ragi sourdough, oil & staples', tag: '₹1,299/box · Popular' },
            { id: 'pantry', title: 'Kitchen & Pantry Crate', desc: '50% nati veggies · 50% small-batch oils, honey & bakes', tag: '₹1,599/box' }
          ].map(m => `
            <button class="option-pill-card ${state.boxMix === m.id ? 'selected' : ''}" data-mix="${m.id}" type="button" aria-pressed="${state.boxMix === m.id}" style="border-radius:18px;padding:16px 18px;">
              <div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span style="font-family:var(--font-display);font-size:16px;font-weight:700;color:var(--text-primary);">${m.title}</span>
                  <span style="font-size:12px;font-weight:700;padding:3px 9px;border-radius:9999px;background:${m.id==='balanced'?'#FFF3D6':'#FFFFFF'};color:${m.id==='balanced'?'#8D5900':'#635F58'};">${m.tag}</span>
                </div>
                <div style="font-size:13px;color:var(--text-secondary);margin-top:4px;">${m.desc}</div>
              </div>
              <span class="radio-circle" aria-hidden="true">${state.boxMix === m.id ? ICONS.checkWhite : ''}</span>
            </button>
          `).join('')}
        </div>

        <div style="margin-top:24px;text-align:center;">
          <div style="font-size:13px;font-weight:600;color:var(--text-secondary);margin-bottom:10px;">Delivery cadence</div>
          <div class="segmented-pill">
            ${[
              { id: 'weekly', label: 'Weekly' },
              { id: 'biweekly', label: 'Every 2 Weeks' },
              { id: 'monthly', label: 'Monthly' }
            ].map(c => `<button type="button" class="${state.cadence === c.id ? 'active' : ''}" data-cadence="${c.id}">${c.label}</button>`).join('')}
          </div>
          <p class="type-caption" id="cadenceDescText" style="margin-top:10px;">${cadenceDesc}</p>
        </div>
      </div>

      <div class="bottom-dock">
        <button class="btn-primary-pill" data-next="9" type="button">Preview my box</button>
      </div>
    </section>

    <!-- 09: Personalized Box Preview (The First Win!) + Modal Auth Sheet (10) -->
    <section ${screenAttr(9)}>
      <div class="screen-topbar sticky-scrim" style="padding-top:54px;">
        <button class="icon-circle-btn" data-next="8" type="button" aria-label="Back">${ICONS.back}</button>
        <div style="font-family:var(--font-display);font-size:16px;font-weight:700;">${esc(name)}’s Tuesday Harvest</div>
        <span style="width:44px;" aria-hidden="true"></span>
      </div>

      <div class="scroll-area" id="screen9Scroll" style="padding:14px 24px 128px;">
        <!-- Hero Box Summary Card -->
        <div style="background:#FFF3D6;border-radius:20px;padding:16px;display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:#8D5900;">Ready for ${esc(pinArea)}${pin6 ? ' · ' + esc(pin6) : ''}</div>
              <div style="font-family:var(--font-display);font-size:20px;font-weight:700;color:var(--text-primary);margin-top:2px;">${itemCount} curated farm items</div>
              <div style="display:flex;align-items:center;gap:8px;margin-top:10px;">
                <img src="./assets/farmer_elena.jpg" alt="Nandi Foothills grower" style="width:28px;height:28px;border-radius:9999px;object-fit:cover;border:2px solid #FFFFFF;"/>
                <span style="font-size:12px;color:#4B473F;font-weight:500;">Grown by Nandi Foothills &amp; 3 makers</span>
              </div>
            </div>
          <div style="flex-shrink:0;">${MASCOTS.logoMark(54)}</div>
        </div>

        ${(state.allergies.size > 0 || state.customAllergies.length > 0) ? `
          <div style="margin-top:10px;padding:9px 12px;border-radius:12px;background:#EDF6F0;border:1px solid rgba(33,122,75,0.22);font-size:12.5px;font-weight:600;color:#164A32;">
            ✓ Excluded: ${esc([...state.allergies, ...state.customAllergies].join(', '))}
          </div>
        ` : ''}

        <div style="display:flex;justify-content:space-between;align-items:center;margin:18px 0 12px;">
          <span style="font-family:var(--font-display);font-size:15.5px;font-weight:700;">Top 4 of ${itemCount} picks</span>
          <button type="button" id="toggleAllItemsBtn" class="inline-link-btn" style="font-size:12.5px;font-weight:700;color:var(--brand-primary);text-decoration:underline;min-height:44px;padding:0 8px;">
            ${state.showAllItems ? 'Hide full list' : `See all ${itemCount} items`}
          </button>
        </div>

        ${state.showAllItems ? `
          <div style="margin-bottom:14px;padding:12px;border-radius:14px;background:#FFFFFF;border:1px solid #E6E1D8;">
            <div style="font-size:12.5px;font-weight:700;color:var(--text-primary);margin-bottom:8px;">Also packed in your ${itemCount}-item crate:</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${extraItems.map(lbl => `<span style="padding:4px 9px;border-radius:9999px;background:#FAF7F2;border:1px solid #E6E1D8;font-size:12px;color:#635F58;">${esc(lbl)}</span>`).join('')}
            </div>
          </div>
        ` : ''}

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          ${resolvedSlots.map(({ slotId, swapped, item }, idx) => `
              <div data-stagger style="--stagger-i:${idx};background:#FFFFFF;border-radius:16px;padding:10px;border:1px solid ${swapped ? '#164A32' : '#ECE6DA'};display:flex;flex-direction:column;" class="${state.justSwappedSlot === slotId ? 'swap-settle' : ''}">
                <div style="position:relative;border-radius:12px;overflow:hidden;background:#FAF7F2;height:112px;">
                  <img src="${item.img}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover;"/>
                  <span style="position:absolute;left:7px;top:7px;padding:3px 7px;border-radius:9999px;background:rgba(255,255,255,0.94);font-size:11px;font-weight:700;color:${swapped ? '#217A4B' : '#1C1B18'};">
                    ${swapped ? 'Swapped ✓' : item.tag}
                  </span>
                </div>
                <div style="margin-top:8px;font-family:var(--font-display);font-size:13.5px;font-weight:700;color:var(--text-primary);line-height:1.2;">
                  ${item.name}
                </div>
                <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;margin-bottom:10px;">${item.farm} · ${item.weight}</div>
                <button type="button" class="card-swap-btn ${swapped ? 'swapped' : ''}" data-swap-slot="${slotId}">
                  ${ICONS.swap} ${swapped ? 'Change swap' : 'Swap item'}
                </button>
              </div>
          `).join('')}
        </div>
      </div>

      <div class="bottom-dock" style="position:absolute;left:0;right:0;bottom:0;text-align:center;background:rgba(250,247,242,0.95);backdrop-filter:blur(12px);border-top:1px solid #E5DFD3;">
        <div class="type-caption" style="margin-bottom:8px;font-size:12.5px;">Free to customize · ₹0 due today</div>
        <button class="btn-primary-pill floating" id="openSaveAuthBtn" type="button">Save my box &amp; continue</button>
      </div>
    </section>

    <!-- 10: Modal Auth Sheet (separate a11y dialog layer) -->
    <div class="modal-backdrop ${state.currentScreen === 10 ? 'open' : ''}" id="authBackdrop" ${state.currentScreen !== 10 ? 'aria-hidden="true"' : ''}></div>
    <div class="auth-sheet ${state.currentScreen === 10 ? 'open' : ''}" id="authDialog" role="dialog" aria-modal="true" aria-labelledby="authSheetTitle" ${state.currentScreen !== 10 ? 'inert aria-hidden="true"' : ''}>
      <!-- Drag handle affordance -->
      <div style="display:flex;justify-content:center;padding:8px 0 0;">
        <span style="width:36px;height:4px;border-radius:9999px;background:#CCC7BE;"></span>
      </div>
      <div style="padding:8px 16px 12px;border-bottom:1px solid #ECE8E0;display:flex;align-items:center;justify-content:space-between;">
        <button class="icon-circle-btn" id="closeAuthModalBtn" type="button" aria-label="Close sign in sheet" style="background:transparent;">${ICONS.close}</button>
        <span id="authSheetTitle" style="font-family:var(--font-display);font-size:16px;font-weight:700;">
          ${state.authMode === 'login' ? 'Welcome back' : state.authMode === 'entry' ? 'Save your box' : 'Finish creating account'}
        </span>
        <span style="width:44px;"></span>
      </div>

      <div class="scroll-area" style="padding:20px 24px 36px;">
        ${state.authMode === 'entry' ? `
          <p class="type-caption" style="margin-bottom:14px;">Lock in <strong>${esc(name)}’s Tuesday Harvest</strong> for ${esc(pinArea)}${pin6 ? ' (' + esc(pin6) + ')' : ''} so you don’t lose your picks.</p>

          <div class="single-input-box ${state.focusedField==='authEmail'?'focused':''} ${state.authError ? 'error' : ''} ${state.shakeField==='authEmail' ? 'shake-error' : ''}">
            <label class="input-float-label" for="authEmailInput">Email</label>
            <input class="text-input" id="authEmailInput" type="email" autocomplete="email" value="${esc(state.authEmail)}" placeholder="ananya@example.in"/>
          </div>
          ${state.authError ? `<p class="field-error-msg" role="alert">${esc(state.authError)}</p>` : ''}

          <button class="btn-primary-pill" id="authEmailSubmitBtn" type="button" style="margin-top:16px;">
            ${state.authLoading ? '<span class="dots-loader"><span></span><span></span><span></span></span>' : 'Continue'}
          </button>

          <div style="text-align:center;margin-top:12px;">
            <button type="button" id="switchToLoginBtn" class="btn-ghost-link" style="font-size:13.5px;min-height:44px;">Already have an account? Log in</button>
          </div>

          <div style="display:flex;align-items:center;gap:12px;margin:14px 0 18px;">
            <div style="flex:1;height:1px;background:#E6E1D8;"></div>
            <span style="font-size:12.5px;color:var(--text-secondary);">or</span>
            <div style="flex:1;height:1px;background:#E6E1D8;"></div>
          </div>

          <div style="display:flex;flex-direction:column;gap:12px;">
            <button class="btn-sso-outline" id="ssoAppleBtn" type="button">${ICONS.apple} Continue with Apple</button>
            <button class="btn-sso-outline" id="ssoGoogleBtn" type="button">${ICONS.google} Continue with Google</button>
          </div>
        ` : state.authMode === 'login' ? `
          <p class="type-caption" style="margin-bottom:14px;">Sign in to sync your saved harvests and delivery schedule.</p>
          <div class="single-input-box ${state.focusedField==='authEmail'?'focused':''}">
            <label class="input-float-label" for="authEmailInput">Email</label>
            <input class="text-input" id="authEmailInput" type="email" autocomplete="email" value="${esc(state.authEmail)}" placeholder="you@example.com"/>
          </div>
          <div class="single-input-box ${state.focusedField==='authPw'?'focused':''}" style="margin-top:12px;">
            <label class="input-float-label" for="authPwInput">Password</label>
            <input class="text-input" id="authPwInput" type="${state.showPassword ? 'text' : 'password'}" autocomplete="current-password" value="${esc(state.authPassword)}" placeholder="Enter your password" style="padding-right:58px;"/>
            <button class="show-pw-btn" id="togglePwBtn" type="button">${state.showPassword ? 'Hide' : 'Show'}</button>
          </div>
          <button class="btn-primary-pill" id="authLoginBtn" type="button" style="margin-top:16px;">Log in</button>
          <div style="text-align:center;margin-top:12px;">
            <button type="button" id="switchToSignupBtn" class="btn-ghost-link" style="font-size:13.5px;min-height:44px;">New here? Create a new account</button>
          </div>
        ` : `
          <div class="single-input-box" style="background:#FAF7F2;">
            <span class="input-float-label">Email</span>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:15px;color:var(--text-primary);">${esc(state.authEmail)}</span>
              <button type="button" id="editEmailBtn" style="min-height:44px;padding:0 6px;border:none;background:none;font-size:13px;font-weight:600;text-decoration:underline;color:#164A32;cursor:pointer;">Edit</button>
            </div>
          </div>

          <div class="single-input-box ${state.focusedField==='authPw'?'focused':''}" style="margin-top:14px;">
            <label class="input-float-label" for="authPwInput">Password</label>
            <input class="text-input" id="authPwInput" type="${state.showPassword ? 'text' : 'password'}" autocomplete="new-password" aria-describedby="pwCriteriaBox" value="${esc(state.authPassword)}" placeholder="Create a password" style="padding-right:58px;"/>
            <button class="show-pw-btn" id="togglePwBtn" type="button">${state.showPassword ? 'Hide' : 'Show'}</button>
          </div>

          <!-- Progressive Password Criteria -->
          <div id="pwCriteriaBox" style="margin-top:12px;padding:12px 14px;border-radius:12px;border:1px solid #E6E1D8;background:#FAF7F2;">
            <div style="font-size:12.5px;font-weight:600;color:${pwAllValid ? '#217A4B' : 'var(--text-primary)'};margin-bottom:8px;">
              ${pwAllValid ? '✓ Password strength: strong' : 'Your password must include:'}
            </div>
            ${!pwAllValid ? `
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 10px;font-size:12px;color:var(--text-secondary);">
                <span style="color:${pw.len ? '#217A4B' : '#635F58'};">${pw.len ? '✓' : '•'} 8+ characters</span>
                <span style="color:${pw.upper ? '#217A4B' : '#635F58'};">${pw.upper ? '✓' : '•'} Uppercase letter</span>
                <span style="color:${pw.lower ? '#217A4B' : '#635F58'};">${pw.lower ? '✓' : '•'} Lowercase letter</span>
                <span style="color:${pw.num ? '#217A4B' : '#635F58'};">${pw.num ? '✓' : '•'} At least 1 number</span>
              </div>
            ` : ''}
          </div>

          <p class="type-caption" style="margin-top:16px;">
            By tapping Agree and continue, I agree to Sprout &amp; Crate’s <span class="inline-link">Terms of Service</span> and acknowledge the <span class="inline-link">Privacy Policy</span>.
          </p>

          <button class="btn-primary-pill" id="authCreateBtn" type="button" style="margin-top:16px;background:#1C1B18;" ${pwAllValid ? '' : 'disabled'}>
            ${state.authLoading ? '<span class="dots-loader"><span></span><span></span><span></span></span>' : 'Agree and continue'}
          </button>
        `}
      </div>
    </div>

    <!-- 11: Transparent First-Box Timeline (Headspace 17) -->
    <section ${screenAttr(11)}>
      <div style="position:relative;">
        ${MASCOTS.sunriseTrial()}
        <button class="icon-circle-btn white-elevated" id="skipTrialCloseBtn" type="button" aria-label="Skip reservation and browse market" style="position:absolute;top:54px;right:20px;">${ICONS.close}</button>
      </div>

      <div class="scroll-area" style="padding:0 24px 16px;">
        <h2 class="type-display-xl" style="text-align:center;font-size:27px;">How your first box works</h2>
        <p class="type-body-lg" style="text-align:center;margin-top:6px;font-size:15px;">
          40% off first box (<strong>${formatINR(price.first)}</strong>), then ${formatINR(price.regular)}/box
        </p>

        <div style="display:flex;justify-content:center;margin-top:12px;">
          <div class="segmented-pill">
            <button type="button" class="${state.cadence==='weekly'?'active':''}" data-cadence="weekly">Weekly</button>
            <button type="button" class="${state.cadence==='biweekly'?'active':''}" data-cadence="biweekly">Bi-weekly</button>
            <button type="button" class="${state.cadence==='monthly'?'active':''}" data-cadence="monthly">Monthly</button>
          </div>
        </div>

        <!-- 3-Node Vertical Timeline -->
        <div style="position:relative;margin-top:22px;padding-left:4px;display:flex;flex-direction:column;gap:20px;">
          <div style="position:absolute;left:21px;top:24px;bottom:14px;width:6px;border-radius:9999px;background:linear-gradient(180deg,#FADCD0 0%,#DCEEE2 100%);"></div>

          <div style="display:flex;gap:16px;align-items:flex-start;position:relative;">
            <div style="width:36px;height:36px;border-radius:9999px;background:#F26419;display:grid;place-items:center;flex-shrink:0;">${ICONS.lock}</div>
            <div>
              <div style="font-family:var(--font-display);font-size:16px;font-weight:700;">Today</div>
              <div class="type-caption" style="margin-top:2px;">Reserve ${esc(name)}’s ${itemCount}-item Tuesday box — <strong>₹0 charged today.</strong></div>
            </div>
          </div>

          <div style="display:flex;gap:16px;align-items:flex-start;position:relative;">
            <div style="width:36px;height:36px;border-radius:9999px;background:#F26419;display:grid;place-items:center;flex-shrink:0;">${ICONS.bell}</div>
            <div>
              <div style="font-family:var(--font-display);font-size:16px;font-weight:700;">Sunday, 6:00 PM</div>
              <div class="type-caption" style="margin-top:2px;">We’ll remind you before packing locks. Swap items or skip free.</div>
            </div>
          </div>

          <div style="display:flex;gap:16px;align-items:flex-start;position:relative;">
            <div style="width:36px;height:36px;border-radius:9999px;background:#164A32;display:grid;place-items:center;flex-shrink:0;">${ICONS.star}</div>
            <div>
              <div id="trialCadenceTitle" style="font-family:var(--font-display);font-size:16px;font-weight:700;">Tuesday delivery (${state.cadence})</div>
              <div class="type-caption" style="margin-top:2px;">Billed (${formatINR(price.first)}) only when your crate dispatches. UPI &amp; cards accepted · Cancel anytime.</div>
            </div>
          </div>
        </div>
      </div>

      <div class="bottom-dock" style="text-align:center;">
        <button class="btn-primary-pill" id="reserveBoxBtn" type="button">Reserve my box (${formatINR(price.first)})</button>
        <button class="btn-ghost-link" id="browseMarketBtn" type="button" style="margin-top:4px;min-height:44px;font-size:14px;">Browse market first</button>
      </div>
    </section>

    <!-- 12: Harvest & Delivery Alerts Primer + OS Dialog (Airbnb 14-16 + Headspace 18) -->
    <section ${screenAttr(12)}>
      <div style="padding:70px 24px 0;text-align:center;">
        <h2 class="type-display-xl" style="font-size:27px;">Never miss a box<br>lock-in</h2>
        <p class="type-body-lg" style="margin-top:10px;font-size:15px;">Get a ping before Sunday customization closes and when your crate lands at your door.</p>
      </div>

      <div id="pipAlertsStage" style="flex:1;display:grid;place-items:center;">
        ${MASCOTS.winkAlert()}
      </div>

      <div style="padding:0 24px 36px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 14px;border-radius:14px;background:#FFFFFF;border:1px solid #E5DFD3;margin-bottom:16px;">
          <span style="font-size:13.5px;color:var(--text-primary);line-height:1.3;">Seasonal farm drops &amp; weekly recipe notes</span>
          <button type="button" class="custom-switch ${state.dealsToggle ? 'on' : ''}" id="dealsSwitchBtn" aria-label="Toggle seasonal farm drops and recipe notes" aria-pressed="${state.dealsToggle}">
            <span class="custom-switch-knob" id="dealsSwitchKnob">${state.dealsToggle ? SWITCH_CHECK_SVG : ''}</span>
          </button>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;">
          <button class="btn-primary-pill" id="notifyTriggerBtn" type="button">Yes, notify me</button>
          <button class="btn-secondary-linen" id="alertsMaybeLaterBtn" type="button">Maybe later</button>
        </div>
      </div>

      <!-- Native iOS System Prompt Overlay -->
      <div class="ios-alert-overlay ${state.iosAlertOpen ? 'open' : ''}" ${!state.iosAlertOpen ? 'aria-hidden="true"' : ''}>
        <div class="ios-alert-box" role="alertdialog" aria-label="iOS Notification Permission">
          <div class="ios-alert-body">
            <h4>“Sprout &amp; Crate” Would Like to Send You Notifications</h4>
            <p>Notifications may include harvest reminders, delivery alerts, and order updates. These can be configured in Settings.</p>
          </div>
          <div class="ios-alert-actions">
            <button type="button" id="iosDenyBtn">Don’t Allow</button>
            <button type="button" id="iosAllowBtn">Allow</button>
          </div>
        </div>
      </div>
    </section>

    <!-- 13: Harvest List Celebration (2D HyperFrames-Rigged Pip + Seal) -->
    <section ${screenAttr(13)} style="background:#164A32;justify-content:center;align-items:center;text-align:center;padding:0 28px;">
      <div id="pipCelebrateStage" style="width:220px;height:196px;display:grid;place-items:center;">
        ${MASCOTS.celebrate()}
      </div>
      <h2 class="type-display-xl" style="color:#FFFFFF;margin-top:14px;">You’re on the harvest list, ${esc(name)}!</h2>
      <p class="type-body-lg" style="color:rgba(255,255,255,0.88);margin-top:10px;">
        ${state.notificationsAllowed
          ? 'Your first crate from Nandi Foothills &amp; local makers arrives Tuesday morning. We’ll ping you Sunday at 6 PM.'
          : `Your first crate arrives Tuesday morning. We’ll email your Sunday 6 PM lock-in reminder to ${esc(state.authEmail)}.`}
      </p>

      <button class="btn-compact-pill" data-next="14" type="button" style="margin-top:28px;background:#FFFFFF;color:#164A32;width:196px;height:52px;">Explore my box</button>
    </section>

    <!-- 14: First-Run Home ("My Box" Active Dashboard — WCAG AA contrast, 44pt actions, live tabs) -->
    <section ${screenAttr(14)}>
      <!-- Sticky Top Search & Status -->
      <div style="padding:58px 20px 12px;background:rgba(250,247,242,0.96);border-bottom:1px solid #E5DFD3;z-index:20;">
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="flex:1;height:46px;border-radius:9999px;background:#FFFFFF;border:1px solid #8E887E;box-shadow:0 4px 14px rgba(28,27,24,0.06);display:flex;align-items:center;gap:10px;padding:0 16px;">
            ${ICONS.search}
            <input id="homeSearchInput" type="search" value="${esc(state.homeSearch)}" placeholder="Search Karnataka produce or growers" aria-label="Search Karnataka farm items" style="flex:1;border:none;outline:none;background:transparent;font-family:var(--font-body);font-size:14px;color:var(--text-primary);"/>
          </div>
          <button type="button" id="homeFilterBtn" class="filter-icon-btn" aria-label="Toggle Nandi Foothills Farm filter" aria-pressed="${state.homeFilterOrganicOnly}" style="border:1.5px solid ${state.homeFilterOrganicOnly ? '#164A32' : '#8E887E'};background:${state.homeFilterOrganicOnly ? '#EDF6F0' : '#FFFFFF'};color:var(--text-primary);">
            ${ICONS.sliders}
          </button>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:12px;gap:8px;">
          ${state.boxReserved ? `
            <span style="padding:5px 11px;border-radius:9999px;background:#FFF3D6;font-size:12px;font-weight:700;color:#8D5900;">Box locks in 3d 14h · ${itemCount} items</span>
            <span style="font-size:12px;font-weight:700;color:#164A32;">40% off applied</span>
          ` : `
            <span style="padding:5px 11px;border-radius:9999px;background:#F3EDE3;font-size:12px;font-weight:700;color:#1C1B18;">Preview mode · Not reserved</span>
            <button type="button" data-next="11" class="inline-link-btn" style="font-size:12.5px;font-weight:700;color:#164A32;text-decoration:underline;min-height:44px;padding:0 6px;">Claim 40% off</button>
          `}
        </div>
      </div>

      <div class="scroll-area" id="screen14Scroll" style="padding:14px 20px 104px;">
        ${state.activeTab === 'box' ? `
          ${!state.tipDismissed ? `
            <div id="homeTipCard" style="background:#EDF6F0;border:1px solid rgba(33,122,75,0.28);border-radius:16px;padding:12px 10px 12px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:16px;">
              <div>
                <div style="font-family:var(--font-display);font-size:14px;font-weight:700;color:#164A32;">Customize your Tuesday harvest</div>
                <div style="font-size:12.5px;color:#3E5448;margin-top:3px;">Tap <strong>Swap</strong> on any item below before Sunday at 6 PM.</div>
              </div>
              <button type="button" id="dismissTipBtn" class="tip-close-btn" aria-label="Dismiss tip">
                <span style="width:28px;height:28px;border-radius:9999px;background:rgba(255,255,255,0.85);display:grid;place-items:center;">${ICONS.close}</span>
              </button>
            </div>
          ` : ''}

          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
            <div style="font-family:var(--font-display);font-size:18px;font-weight:700;">${esc(name)}’s Curated Crate</div>
            ${state.homeFilterOrganicOnly ? `<span style="font-size:12px;font-weight:600;color:#164A32;">Nandi Foothills only</span>` : ''}
          </div>

          ${filteredSlots.length === 0 ? `
            <div style="padding:28px 16px;text-align:center;background:#FFFFFF;border-radius:16px;border:1px solid #E5DFD3;">
              <div style="font-family:var(--font-display);font-size:15px;font-weight:700;">No matching harvest items</div>
              <div class="type-caption" style="margin-top:4px;">Try clearing your search or farm filter.</div>
              <button type="button" id="clearHomeFiltersBtn" class="pill-action-btn" style="margin-top:12px;min-height:44px;padding:0 18px;border-radius:9999px;border:1px solid #164A32;background:#EDF6F0;color:#164A32;font-weight:600;">Reset filters</button>
            </div>
          ` : `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              ${filteredSlots.map(({ slotId, swapped, item }, idx) => {
                const liked = state.likedItems.has(item.id);
                const burstCls = state.justLikedId === item.id ? 'heart-burst' : '';
                const settleCls = state.justSwappedSlot === slotId ? 'swap-settle' : '';
                return `
                  <div data-stagger style="--stagger-i:${idx};background:#FFFFFF;border-radius:18px;overflow:hidden;border:1px solid ${swapped ? '#164A32' : '#E5DFD3'};display:flex;flex-direction:column;" class="${settleCls}">
                    <div style="position:relative;height:130px;background:#FAF7F2;">
                      <img src="${item.img}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover;"/>
                      ${swapped ? `<span style="position:absolute;left:7px;top:7px;padding:3px 7px;border-radius:9999px;background:rgba(255,255,255,0.94);font-size:11px;font-weight:700;color:#217A4B;">Swapped ✓</span>` : ''}
                      <button type="button" class="card-heart-btn" data-like="${item.id}" aria-label="Favorite ${item.name}" aria-pressed="${liked}">
                        <span class="card-heart-circle ${burstCls}" style="color:${liked ? '#C2410C' : '#1C1B18'};">
                          ${liked ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="#F26419"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>` : ICONS.heart}
                        </span>
                      </button>
                    </div>
                    <div style="padding:10px 10px 10px;flex:1;display:flex;flex-direction:column;">
                      <div style="font-family:var(--font-display);font-size:13.5px;font-weight:700;color:var(--text-primary);line-height:1.2;">${item.name}</div>
                      <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;margin-bottom:10px;">${item.farm} · ${item.weight}</div>
                      <button type="button" class="card-swap-btn ${swapped ? 'swapped' : ''}" data-swap-slot="${slotId}">
                        ${ICONS.swap} ${swapped ? 'Change' : 'Swap'}
                      </button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        ` : `
          <div style="background:#FFFFFF;border-radius:18px;padding:20px;border:1px solid #E5DFD3;">
            <div style="font-family:var(--font-display);font-size:18px;font-weight:700;text-transform:capitalize;">${state.activeTab} Directory</div>
            <p class="type-body-lg" style="margin-top:8px;font-size:14.5px;">
              ${state.activeTab === 'market' ? 'Browse 200+ Karnataka add-ons like A2 bilona ghee, free-range eggs, and Coorg honey for Tuesday’s crate.' :
                state.activeTab === 'recipes' ? '20-minute Bengaluru weekday ideas tailored to your nati tomatoes, ragi sourdough, and Ooty carrots.' :
                state.activeTab === 'farms' ? 'Meet Nandi Foothills Farm, Indiranagar Hearth, and 12 more growers within 65 km of ' + esc(pinArea) + (pin6 ? ' (' + esc(pin6) + ')' : '') + '.' :
                'Signed in as ' + esc(state.authEmail) + ' · ' + (state.customHousehold ? `${state.peopleCount} people, ${state.mealsPerWeek} meals/wk` : state.household) + ' · ' + state.cadence + '.'}
            </p>
            <button type="button" data-tab="box" class="pill-action-btn" style="margin-top:16px;min-height:44px;padding:0 18px;border-radius:9999px;border:none;background:#164A32;color:#FFFFFF;font-weight:600;">Back to My Box</button>
          </div>
        `}
      </div>

      ${state.homeToast ? `
        <div role="status" aria-live="polite" class="toast-animate" style="position:absolute;left:24px;right:24px;bottom:94px;padding:10px 14px;border-radius:12px;background:#1C1B18;color:#FFFFFF;font-size:13px;font-weight:600;text-align:center;box-shadow:0 8px 20px rgba(0,0,0,0.22);z-index:28;">
          ${esc(state.homeToast)}
        </div>
      ` : ''}

      <!-- 5-Tab Bottom Bar (WCAG AA >=4.5:1 text #C2410C, 12px labels, >=44pt buttons) -->
      <nav aria-label="App Tabs" style="position:absolute;left:0;right:0;bottom:0;height:84px;padding:6px 10px 22px;background:rgba(255,255,255,0.96);backdrop-filter:blur(14px);border-top:1px solid #E5DFD3;display:grid;grid-template-columns:repeat(5,1fr);align-items:center;z-index:25;">
        ${[
          { id: 'box', label: 'My Box', icon: ICONS.box },
          { id: 'market', label: 'Market', icon: ICONS.store },
          { id: 'recipes', label: 'Recipes', icon: ICONS.book },
          { id: 'farms', label: 'Farms', icon: ICONS.leaf }
        ].map(t => {
          const active = state.activeTab === t.id;
          return `
            <button type="button" data-tab="${t.id}" class="tab-nav-btn" aria-current="${active ? 'page' : 'false'}" style="color:${active ? '#C2410C' : '#635F58'};font-weight:${active ? '700' : '500'};">
              <span class="tab-nav-icon" style="color:${active ? '#F26419' : '#635F58'};display:grid;place-items:center;">${t.icon}</span>
              <span>${t.label}</span>
            </button>
          `;
        }).join('')}
        <button type="button" data-tab="account" class="tab-nav-btn" aria-current="${state.activeTab === 'account' ? 'page' : 'false'}" style="color:${state.activeTab === 'account' ? '#C2410C' : '#635F58'};font-weight:${state.activeTab === 'account' ? '700' : '500'};">
          <span class="tab-nav-icon" style="width:22px;height:22px;border-radius:9999px;background:#FADCD0;color:#1C1B18;font-size:12px;font-weight:700;display:grid;place-items:center;">${esc(name[0].toUpperCase())}</span>
          <span>Account</span>
        </button>
      </nav>
    </section>

    <!-- Swap Item Bottom Sheet (shared by Screens 09 & 14) -->
    <div class="modal-backdrop ${swapSlotObj ? 'open' : ''}" id="swapBackdrop" ${!swapSlotObj ? 'aria-hidden="true"' : ''} style="z-index:32;"></div>
    <div class="swap-sheet ${swapSlotObj ? 'open' : ''}" id="swapSheet" role="dialog" aria-modal="true" aria-labelledby="swapSheetTitle" ${!swapSlotObj ? 'inert aria-hidden="true"' : ''}>
      <div style="display:flex;justify-content:center;padding:8px 0 0;">
        <span style="width:36px;height:4px;border-radius:9999px;background:#CCC7BE;"></span>
      </div>
      <div style="padding:6px 16px 12px;border-bottom:1px solid #ECE8E0;display:flex;align-items:center;justify-content:space-between;">
        <button class="icon-circle-btn" id="closeSwapSheetBtn" type="button" aria-label="Close swap sheet" style="background:transparent;">${ICONS.close}</button>
        <div style="text-align:center;">
          <div id="swapSheetTitle" style="font-family:var(--font-display);font-size:16px;font-weight:700;">Swap item</div>
          ${swapSlotObj ? `<div style="font-size:12px;color:var(--text-secondary);">Replacing ${esc(swapSlotObj.item.name)}</div>` : ''}
        </div>
        <span style="width:44px;"></span>
      </div>
      <div class="scroll-area" style="padding:14px 20px 32px;display:flex;flex-direction:column;gap:10px;">
        ${swapSlotObj && swapSlotObj.swapped ? `
          <button type="button" class="swap-option-row current" data-choose-swap="${swapSlotObj.original.id}">
            <img src="${swapSlotObj.original.img}" alt="${swapSlotObj.original.name}" style="width:52px;height:52px;border-radius:12px;object-fit:cover;flex-shrink:0;"/>
            <div style="flex:1;">
              <div style="font-family:var(--font-display);font-size:14.5px;font-weight:700;color:var(--text-primary);">Revert to ${esc(swapSlotObj.original.name)}</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:2px;">${swapSlotObj.original.farm} · ${swapSlotObj.original.weight}</div>
            </div>
            <span style="font-size:12px;font-weight:700;color:#164A32;">Original</span>
          </button>
        ` : ''}
        ${swapOptions.map(opt => `
          <button type="button" class="swap-option-row" data-choose-swap="${opt.id}">
            <img src="${opt.img}" alt="${opt.name}" style="width:52px;height:52px;border-radius:12px;object-fit:cover;flex-shrink:0;"/>
            <div style="flex:1;">
              <div style="font-family:var(--font-display);font-size:14.5px;font-weight:700;color:var(--text-primary);">${esc(opt.name)}</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:2px;">${opt.farm} · ${opt.weight}</div>
            </div>
            <span style="padding:4px 9px;border-radius:9999px;background:#EDF6F0;font-size:12px;font-weight:700;color:#164A32;">Included</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;

  bindScreenEvents();
}

function bindScreenEvents() {
  const splashScreen = screensMount.querySelector('[data-screen="1"]');
  if (splashScreen) {
    splashScreen.style.cursor = 'pointer';
    splashScreen.addEventListener('click', () => goTo(2));
  }
  document.getElementById('openLoginFromStartBtn')?.addEventListener('click', () => goTo(10, { openLogin: true }));

  screensMount.querySelectorAll('[data-next]').forEach(el => {
    el.addEventListener('click', () => goTo(Number(el.dataset.next)));
  });

  const animateCarouselSlide = (nextSlide) => {
    const prevSlide = state.carouselSlide;
    if (nextSlide === prevSlide) return;
    state.carouselSlide = nextSlide;
    const track = document.getElementById('carouselTrack200');
    const ctaBtn = document.getElementById('carouselContinueBtn');
    const dots = screensMount.querySelectorAll('.carousel-dot-pill');
    if (track) {
      track.style.transform = `translateX(${nextSlide === 0 ? '0px' : '-393px'})`;
      if (ctaBtn) ctaBtn.textContent = nextSlide === 0 ? 'Next' : 'Find farms near me';
      dots.forEach((dot, idx) => {
        dot.style.width = idx === nextSlide ? '22px' : '8px';
        dot.style.background = idx === nextSlide ? '#1C1B18' : '#8E887E';
      });
    } else {
      render();
    }
  };

  screensMount.querySelectorAll('[data-slide]').forEach(el => {
    el.addEventListener('click', () => animateCarouselSlide(Number(el.dataset.slide)));
  });

  // Carousel swipe support
  const stage = document.getElementById('carouselStage');
  if (stage) {
    let startX = null;
    stage.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', e => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (dx < -40 && state.carouselSlide === 0) animateCarouselSlide(1);
      if (dx > 40 && state.carouselSlide === 1) animateCarouselSlide(0);
      startX = null;
    });
  }

  document.getElementById('carouselContinueBtn')?.addEventListener('click', () => {
    if (state.carouselSlide === 0) {
      animateCarouselSlide(1);
    } else {
      goTo(4);
    }
  });

  const fnInput = document.getElementById('firstNameInput');
  const zipInput = document.getElementById('zipInput');
  [
    [fnInput, 'firstName', 'firstName'],
    [zipInput, 'zip', 'zip']
  ].forEach(([inp, key, focusKey]) => {
    if (!inp) return;
    inp.addEventListener('focus', () => { state.focusedField = focusKey; inp.closest('.input-cell')?.classList.add('focused'); });
    inp.addEventListener('blur', () => { state.focusedField = null; inp.closest('.input-cell')?.classList.remove('focused'); });
    inp.addEventListener('input', e => {
      state[key] = e.target.value;
      if (state.zipError) {
        state.zipError = '';
        const box = inp.closest('.grouped-input-box');
        box?.classList.remove('error', 'shake-error');
        box?.parentElement?.querySelector('.field-error-msg')?.remove();
      }
      if (key === 'zip') {
        state.waitlistJoined = false;
        const routeStatus = document.getElementById('zipRouteStatus');
        if (routeStatus) {
          routeStatus.innerHTML = zipRouteBannerMarkup();
          document.getElementById('joinWaitlistBtn')?.addEventListener('click', () => {
            state.waitlistJoined = true;
            routeStatus.innerHTML = zipRouteBannerMarkup();
          });
        }
      }
    });
  });

  document.getElementById('joinWaitlistBtn')?.addEventListener('click', () => {
    state.waitlistJoined = true;
    render();
  });

  document.getElementById('zipContinueBtn')?.addEventListener('click', () => {
    const p6 = parsePin6(state.zip);
    if (!state.firstName.trim()) {
      state.zipError = 'Please enter your first name so we can personalize your box.';
      state.shakeField = 'zipBox';
      render();
      document.getElementById('firstNameInput')?.focus();
      return;
    }
    if (!p6) {
      state.zipError = 'Please enter a valid 6-digit Indian PIN code (e.g. 560038).';
      state.shakeField = 'zipBox';
      render();
      document.getElementById('zipInput')?.focus();
      return;
    }
    if (!isBengaluruPin(p6)) {
      state.zipError = `Delivery routes aren’t live in ${p6} yet — join the waitlist above or try Bengaluru PIN 560038.`;
      state.shakeField = 'zipBox';
      render();
      return;
    }
    state.zipError = '';
    state.shakeField = null;
    goTo(5);
  });

  const syncHouseholdUI = (bumpedTarget = null) => {
    const customCard = document.getElementById('customHouseholdCard');
    const customBtn = document.getElementById('customHouseholdSwitch');
    const customKnob = document.getElementById('customSwitchKnob');
    const customDrawer = document.getElementById('customStepperDrawer');
    const customSub = document.getElementById('customHouseholdSub');
    const itemEst = document.getElementById('customItemEstimate');
    const pVal = document.getElementById('peopleVal');
    const mVal = document.getElementById('mealsVal');
    const pDec = document.getElementById('peopleDecBtn');
    const pInc = document.getElementById('peopleIncBtn');
    const mDec = document.getElementById('mealsDecBtn');
    const mInc = document.getElementById('mealsIncBtn');

    screensMount.querySelectorAll('[data-household]').forEach(optBtn => {
      const sel = !state.customHousehold && state.household === optBtn.dataset.household;
      optBtn.classList.toggle('selected', sel);
      optBtn.setAttribute('aria-pressed', String(sel));
      const rc = optBtn.querySelector('.radio-circle');
      if (rc) rc.innerHTML = sel ? ICONS.checkWhite : '';
    });

    if (customCard) customCard.classList.toggle('open', state.customHousehold);
    if (customBtn) {
      customBtn.classList.toggle('on', state.customHousehold);
      customBtn.setAttribute('aria-expanded', String(state.customHousehold));
    }
    if (customKnob) customKnob.innerHTML = state.customHousehold ? SWITCH_CHECK_SVG : '';
    if (customDrawer) {
      if (state.customHousehold) {
        customDrawer.removeAttribute('inert');
        customDrawer.removeAttribute('aria-hidden');
      } else {
        customDrawer.setAttribute('inert', '');
        customDrawer.setAttribute('aria-hidden', 'true');
      }
    }
    if (customSub) {
      customSub.textContent = state.customHousehold
        ? `${state.peopleCount} ${state.peopleCount === 1 ? 'person' : 'people'} · ${state.mealsPerWeek} meals/wk`
        : 'Need a custom meal count per week?';
    }
    if (itemEst) itemEst.textContent = `~${getCuratedItemCount()} farm items/box`;
    if (pVal) pVal.textContent = String(state.peopleCount);
    if (mVal) mVal.textContent = String(state.mealsPerWeek);
    if (pDec) pDec.disabled = state.peopleCount <= 1;
    if (pInc) pInc.disabled = state.peopleCount >= 10;
    if (mDec) mDec.disabled = state.mealsPerWeek <= 1;
    if (mInc) mInc.disabled = state.mealsPerWeek >= 35;

    if (bumpedTarget === 'people') bumpElement(pVal);
    if (bumpedTarget === 'meals') bumpElement(mVal);
  };

  screensMount.querySelectorAll('[data-household]').forEach(el => {
    el.addEventListener('click', () => {
      const defaults = {
        solo: { people: 1, meals: 4 },
        couple: { people: 2, meals: 6 },
        family: { people: 4, meals: 10 },
        host: { people: 6, meals: 4 }
      };
      state.household = el.dataset.household;
      state.customHousehold = false;
      const d = defaults[state.household];
      if (d) { state.peopleCount = d.people; state.mealsPerWeek = d.meals; }
      syncHouseholdUI();
    });
  });

  document.getElementById('customHouseholdSwitch')?.addEventListener('click', () => {
    state.customHousehold = !state.customHousehold;
    syncHouseholdUI();
    if (state.customHousehold) {
      const sc = document.getElementById('screen6Scroll');
      if (sc) setTimeout(() => sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' }), 80);
    }
  });

  const bindStepper = (id, targetKey, fn) => {
    document.getElementById(id)?.addEventListener('click', () => {
      fn();
      syncHouseholdUI(targetKey);
    });
  };
  bindStepper('peopleDecBtn', 'people', () => { state.peopleCount = Math.max(1, state.peopleCount - 1); });
  bindStepper('peopleIncBtn', 'people', () => { state.peopleCount = Math.min(10, state.peopleCount + 1); });
  bindStepper('mealsDecBtn', 'meals', () => { state.mealsPerWeek = Math.max(1, state.mealsPerWeek - 1); });
  bindStepper('mealsIncBtn', 'meals', () => { state.mealsPerWeek = Math.min(35, state.mealsPerWeek + 1); });

  screensMount.querySelectorAll('[data-diet]').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.dataset.diet;
      const nowSelected = !state.diets.has(id);
      if (nowSelected) state.diets.add(id); else state.diets.delete(id);

      el.classList.toggle('selected', nowSelected);
      el.setAttribute('aria-pressed', String(nowSelected));
      const dot = el.querySelector('.diet-check-dot');
      if (dot) {
        dot.style.background = nowSelected ? '#164A32' : '#E5DFD3';
        dot.innerHTML = nowSelected ? ICONS.checkWhite : '';
      }
      const cta = document.getElementById('dietContinueBtn');
      if (cta) {
        cta.textContent = state.diets.size > 0
          ? `Continue (${state.diets.size} selected)`
          : 'Continue with seasonal mix';
      }
    });
  });

  screensMount.querySelectorAll('[data-allergy]').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.dataset.allergy;
      const nowActive = !state.allergies.has(id);
      if (nowActive) state.allergies.add(id); else state.allergies.delete(id);

      el.classList.toggle('active', nowActive);
      el.setAttribute('aria-pressed', String(nowActive));
      el.textContent = `${nowActive ? '✕ ' : ''}${id}`;
    });
  });

  screensMount.querySelectorAll('[data-remove-custom-allergy]').forEach(el => {
    el.addEventListener('click', () => {
      const sc = document.getElementById('screen7Scroll');
      const prevTop = sc ? sc.scrollTop : 0;
      const val = el.dataset.removeCustomAllergy;
      state.customAllergies = state.customAllergies.filter(a => a !== val);
      render();
      const nextSc = document.getElementById('screen7Scroll');
      if (nextSc) nextSc.scrollTop = prevTop;
    });
  });

  const submitCustomAllergy = () => {
    const raw = state.customAllergyDraft.trim();
    if (!raw) return;
    const sc = document.getElementById('screen7Scroll');
    const prevTop = sc ? sc.scrollTop : 0;
    raw.split(',').map(s => s.trim()).filter(Boolean).forEach(entry => {
      const presetMatch = ALLERGIES.find(a => a.toLowerCase() === entry.toLowerCase());
      if (presetMatch) {
        state.allergies.add(presetMatch);
      } else if (!state.customAllergies.some(a => a.toLowerCase() === entry.toLowerCase())) {
        state.customAllergies.push(entry);
      }
    });
    state.customAllergyDraft = '';
    render();
    const nextSc = document.getElementById('screen7Scroll');
    if (nextSc) nextSc.scrollTop = prevTop;
    document.getElementById('customAllergyInput')?.focus();
  };

  const allergyInp = document.getElementById('customAllergyInput');
  allergyInp?.addEventListener('input', e => {
    state.customAllergyDraft = e.target.value;
    const addBtn = document.getElementById('addCustomAllergyBtn');
    if (addBtn) addBtn.disabled = !state.customAllergyDraft.trim();
  });
  allergyInp?.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitCustomAllergy();
    }
  });
  document.getElementById('addCustomAllergyBtn')?.addEventListener('click', submitCustomAllergy);

  screensMount.querySelectorAll('[data-mix]').forEach(el => {
    el.addEventListener('click', () => {
      state.boxMix = el.dataset.mix;
      screensMount.querySelectorAll('[data-mix]').forEach(btn => {
        const sel = btn.dataset.mix === state.boxMix;
        btn.classList.toggle('selected', sel);
        btn.setAttribute('aria-pressed', String(sel));
        const rc = btn.querySelector('.radio-circle');
        if (rc) rc.innerHTML = sel ? ICONS.checkWhite : '';
      });
    });
  });

  screensMount.querySelectorAll('[data-cadence]').forEach(el => {
    el.addEventListener('click', () => {
      state.cadence = el.dataset.cadence;
      screensMount.querySelectorAll('[data-cadence]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.cadence === state.cadence);
      });
      const descEl = document.getElementById('cadenceDescText');
      if (descEl) descEl.textContent = CADENCE_DESC[state.cadence];
      const trialTitleEl = document.getElementById('trialCadenceTitle');
      if (trialTitleEl) trialTitleEl.textContent = `Tuesday delivery (${state.cadence})`;
    });
  });

  document.getElementById('toggleAllItemsBtn')?.addEventListener('click', () => {
    state.showAllItems = !state.showAllItems;
    render();
  });

  document.getElementById('openSaveAuthBtn')?.addEventListener('click', () => goTo(10, { fromPreview: true }));

  let isClosingSwap = false;

  const attachSheetDrag = (sheetEl, backdropEl, onDismiss) => {
    if (!sheetEl) return;
    let startY = null;
    let currentDy = 0;
    let startTime = 0;
    let dragging = false;

    const onPointerDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      if (e.target.closest('button, a, input, textarea, select')) return;
      const scrollChild = sheetEl.querySelector('[style*="overflow-y:auto"], [style*="overflow-y: auto"]');
      const inHeader = !scrollChild || !scrollChild.contains(e.target);
      if (!inHeader && scrollChild.scrollTop > 2) return;
      startY = e.clientY;
      currentDy = 0;
      startTime = Date.now();
      dragging = true;
      sheetEl.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!dragging || startY === null) return;
      const dy = Math.max(0, e.clientY - startY);
      if (dy <= 0) return;
      currentDy = dy;
      sheetEl.classList.add('is-dragging');
      backdropEl?.classList.add('is-dragging');
      sheetEl.style.transform = `translateY(${dy}px)`;
      if (backdropEl) {
        const ratio = Math.max(0, 1 - dy / Math.max(sheetEl.offsetHeight, 320));
        backdropEl.style.opacity = String((0.4 * ratio).toFixed(3));
      }
    };

    const onPointerEnd = (e) => {
      if (!dragging) return;
      dragging = false;
      sheetEl.releasePointerCapture?.(e.pointerId);
      sheetEl.classList.remove('is-dragging');
      backdropEl?.classList.remove('is-dragging');
      sheetEl.style.transform = '';
      if (backdropEl) backdropEl.style.opacity = '';
      const dt = Date.now() - startTime;
      if (currentDy > 90 || (currentDy > 36 && dt < 220)) {
        onDismiss();
      }
      startY = null;
      currentDy = 0;
    };

    sheetEl.addEventListener('pointerdown', onPointerDown);
    sheetEl.addEventListener('pointermove', onPointerMove);
    sheetEl.addEventListener('pointerup', onPointerEnd);
    sheetEl.addEventListener('pointercancel', onPointerEnd);
  };

  screensMount.querySelectorAll('[data-swap-slot]').forEach(el => {
    el.addEventListener('click', () => {
      if (isClosingSwap) return;
      const scId = state.currentScreen === 14 ? 'screen14Scroll' : 'screen9Scroll';
      const sc = document.getElementById(scId);
      const prevTop = sc ? sc.scrollTop : 0;
      state.activeSwapSlot = el.dataset.swapSlot;
      render();
      const nextSc = document.getElementById(scId);
      if (nextSc) nextSc.scrollTop = prevTop;

      const sheet = document.getElementById('swapSheet');
      const backdrop = document.getElementById('swapBackdrop');
      if (sheet && backdrop) {
        sheet.classList.add('is-dragging');
        backdrop.classList.add('is-dragging');
        sheet.classList.remove('open');
        backdrop.classList.remove('open');
        void sheet.offsetHeight;
        requestAnimationFrame(() => {
          sheet.classList.remove('is-dragging');
          backdrop.classList.remove('is-dragging');
          void sheet.offsetHeight;
          requestAnimationFrame(() => {
            sheet.classList.add('open');
            backdrop.classList.add('open');
            document.getElementById('closeSwapSheetBtn')?.focus();
          });
        });
      }
    });
  });

  const closeSwapSheet = () => {
    if (isClosingSwap || !state.activeSwapSlot) return;
    const sheet = document.getElementById('swapSheet');
    const backdrop = document.getElementById('swapBackdrop');
    const finishClose = () => {
      const scId = state.currentScreen === 14 ? 'screen14Scroll' : 'screen9Scroll';
      const sc = document.getElementById(scId);
      const prevTop = sc ? sc.scrollTop : 0;
      state.activeSwapSlot = null;
      isClosingSwap = false;
      render();
      const nextSc = document.getElementById(scId);
      if (nextSc) nextSc.scrollTop = prevTop;
    };

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (sheet && backdrop && !reduced) {
      isClosingSwap = true;
      sheet.classList.remove('open');
      backdrop.classList.remove('open');
      setTimeout(finishClose, 225);
    } else {
      finishClose();
    }
  };
  document.getElementById('closeSwapSheetBtn')?.addEventListener('click', closeSwapSheet);
  document.getElementById('swapBackdrop')?.addEventListener('click', closeSwapSheet);

  attachSheetDrag(document.getElementById('swapSheet'), document.getElementById('swapBackdrop'), closeSwapSheet);

  const authSheet = document.getElementById('authDialog');
  const authBackdrop = document.getElementById('authBackdrop');
  if (authSheet && authBackdrop) {
    attachSheetDrag(authSheet, authBackdrop, () => {
      authSheet.classList.remove('open');
      authBackdrop.classList.remove('open');
      setTimeout(() => goTo(state.modalReturnScreen || 9), 225);
    });
    authBackdrop.addEventListener('click', () => {
      authSheet.classList.remove('open');
      authBackdrop.classList.remove('open');
      setTimeout(() => goTo(state.modalReturnScreen || 9), 225);
    });
  }

  screensMount.querySelectorAll('[data-choose-swap]').forEach(el => {
    el.addEventListener('click', () => {
      const slotId = state.activeSwapSlot;
      const chosenId = el.dataset.chooseSwap;
      if (!slotId) return;
      const scId = state.currentScreen === 14 ? 'screen14Scroll' : 'screen9Scroll';
      const sc = document.getElementById(scId);
      const prevTop = sc ? sc.scrollTop : 0;

      if (chosenId === slotId) {
        delete state.slotOverrides[slotId];
      } else {
        state.slotOverrides[slotId] = chosenId;
      }
      const chosenName = ITEM_CATALOG[chosenId]?.name || 'item';
      state.activeSwapSlot = null;
      state.justSwappedSlot = slotId;
      if (state.currentScreen === 14) {
        showHomeToast(`Swapped to ${chosenName} ✓`);
      } else {
        render();
      }
      const nextSc = document.getElementById(scId);
      if (nextSc) nextSc.scrollTop = prevTop;
    });
  });

  screensMount.querySelectorAll('[data-like]').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.dataset.like;
      const nowLiked = !state.likedItems.has(id);
      if (nowLiked) {
        state.likedItems.add(id);
      } else {
        state.likedItems.delete(id);
      }
      state.justLikedId = null;

      screensMount.querySelectorAll(`[data-like="${id}"]`).forEach(btn => {
        btn.setAttribute('aria-pressed', String(nowLiked));
        const circle = btn.querySelector('.card-heart-circle');
        if (circle) {
          circle.style.color = nowLiked ? '#C2410C' : '#1C1B18';
          circle.innerHTML = nowLiked ? HEART_FILLED_SVG : ICONS.heart;
          bumpElement(circle, nowLiked ? 'heart-burst' : 'heart-burst');
        }
      });
    });
  });

  // Auth Sheet bindings + Escape key close
  const closeModal = () => goTo(state.modalReturnScreen || 9);
  document.getElementById('closeAuthModalBtn')?.addEventListener('click', closeModal);
  document.getElementById('authBackdrop')?.addEventListener('click', closeModal);

  const emailInp = document.getElementById('authEmailInput');
  emailInp?.addEventListener('focus', () => { state.focusedField = 'authEmail'; emailInp.closest('.single-input-box')?.classList.add('focused'); });
  emailInp?.addEventListener('blur', () => { state.focusedField = null; emailInp.closest('.single-input-box')?.classList.remove('focused'); });
  emailInp?.addEventListener('input', e => {
    state.authEmail = e.target.value;
    state.authError = '';
  });

  document.getElementById('authEmailSubmitBtn')?.addEventListener('click', () => {
    if (state.authLoading) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.authEmail.trim())) {
      state.authError = 'Please enter a valid email address (e.g. ananya@example.in).';
      state.shakeField = 'authEmail';
      render();
      document.getElementById('authEmailInput')?.focus();
      return;
    }
    state.authError = '';
    state.authLoading = true;
    render();
    setTimeout(() => {
      state.authLoading = false;
      state.authMode = 'password';
      render();
    }, 650);
  });

  document.getElementById('switchToLoginBtn')?.addEventListener('click', () => {
    state.authMode = 'login';
    state.authError = '';
    render();
  });
  document.getElementById('switchToSignupBtn')?.addEventListener('click', () => {
    state.authMode = 'entry';
    state.authError = '';
    render();
  });
  document.getElementById('authLoginBtn')?.addEventListener('click', () => goTo(11));

  [document.getElementById('ssoAppleBtn'), document.getElementById('ssoGoogleBtn')].forEach(b => {
    b?.addEventListener('click', () => goTo(11));
  });

  document.getElementById('editEmailBtn')?.addEventListener('click', () => {
    state.authMode = 'entry';
    render();
  });

  const pwInp = document.getElementById('authPwInput');
  pwInp?.addEventListener('focus', () => { state.focusedField = 'authPw'; pwInp.closest('.single-input-box')?.classList.add('focused'); });
  pwInp?.addEventListener('blur', () => { state.focusedField = null; pwInp.closest('.single-input-box')?.classList.remove('focused'); });
  pwInp?.addEventListener('input', e => {
    state.authPassword = e.target.value;
    const caret = e.target.selectionStart;
    render();
    const nextPw = document.getElementById('authPwInput');
    nextPw?.focus();
    nextPw?.setSelectionRange(caret, caret);
  });

  document.getElementById('togglePwBtn')?.addEventListener('click', () => {
    state.showPassword = !state.showPassword;
    render();
  });

  document.getElementById('authCreateBtn')?.addEventListener('click', () => {
    if (state.authLoading) return;
    state.authLoading = true;
    render();
    setTimeout(() => {
      state.authLoading = false;
      goTo(11);
    }, 650);
  });

  // Screen 11 Reserve vs Browse Escape State
  document.getElementById('reserveBoxBtn')?.addEventListener('click', () => {
    state.boxReserved = true;
    goTo(12);
  });
  [document.getElementById('browseMarketBtn'), document.getElementById('skipTrialCloseBtn')].forEach(b => {
    b?.addEventListener('click', () => {
      state.boxReserved = false;
      goTo(14);
    });
  });

  // Notifications
  document.getElementById('dealsSwitchBtn')?.addEventListener('click', e => {
    state.dealsToggle = !state.dealsToggle;
    const btn = e.currentTarget;
    btn.classList.toggle('on', state.dealsToggle);
    btn.setAttribute('aria-pressed', String(state.dealsToggle));
    const knob = document.getElementById('dealsSwitchKnob');
    if (knob) knob.innerHTML = state.dealsToggle ? SWITCH_CHECK_SVG : '';
  });
  document.getElementById('notifyTriggerBtn')?.addEventListener('click', () => {
    state.iosAlertOpen = true;
    render();
  });
  document.getElementById('alertsMaybeLaterBtn')?.addEventListener('click', () => {
    state.notificationsAllowed = false;
    goTo(13);
  });
  document.getElementById('iosDenyBtn')?.addEventListener('click', () => {
    state.iosAlertOpen = false;
    state.notificationsAllowed = false;
    goTo(13);
  });
  document.getElementById('iosAllowBtn')?.addEventListener('click', () => {
    state.iosAlertOpen = false;
    state.notificationsAllowed = true;
    goTo(13);
  });

  // Screen 14 interactive Search, Filter, Dismiss & Tabs
  document.getElementById('dismissTipBtn')?.addEventListener('click', () => {
    state.tipDismissed = true;
    render();
  });
  const searchInp = document.getElementById('homeSearchInput');
  searchInp?.addEventListener('input', e => {
    state.homeSearch = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const nextSearch = document.getElementById('homeSearchInput');
    nextSearch?.focus();
    nextSearch?.setSelectionRange(pos, pos);
  });
  document.getElementById('homeFilterBtn')?.addEventListener('click', () => {
    state.homeFilterOrganicOnly = !state.homeFilterOrganicOnly;
    showHomeToast(state.homeFilterOrganicOnly ? 'Filtered: Nandi Foothills only' : 'Showing all Karnataka farms');
  });
  document.getElementById('clearHomeFiltersBtn')?.addEventListener('click', () => {
    state.homeSearch = '';
    state.homeFilterOrganicOnly = false;
    render();
  });
  screensMount.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.tab;
      render();
    });
  });
}

function render() {
  renderSidebarNav();
  updateChromeTone();
  renderScreens();
  // Clear one-shot entrance & micro-interaction triggers after DOM render
  state.enteredScreen = null;
  state.shakeField = null;
  state.justSwappedSlot = null;
  state.justLikedId = null;

  // Mount HyperFrames-style 2D GSAP character timelines on mascot screens
  if (state.currentScreen === 1) {
    mountMascotTimeline(document.getElementById('pipSplashStage'), 'splash');
  } else if (state.currentScreen === 2) {
    mountMascotTimeline(document.getElementById('pipOpenerStage'), 'opener');
  } else if (state.currentScreen === 4) {
    mountMascotTimeline(document.getElementById('pipZipStage'), 'zipCheck');
  } else if (state.currentScreen === 5) {
    mountMascotTimeline(document.getElementById('pipWelcomeStage'), 'welcome');
  } else if (state.currentScreen === 12) {
    mountMascotTimeline(document.getElementById('pipAlertsStage'), 'alerts');
  } else if (state.currentScreen === 13) {
    mountMascotTimeline(document.getElementById('pipCelebrateStage'), 'celebrate');
  } else {
    destroyMascotTimeline();
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (state.activeSwapSlot) {
      state.activeSwapSlot = null;
      render();
    } else if (state.currentScreen === 10) {
      goTo(state.modalReturnScreen || 9);
    }
  }
});

// Sidebar Controls
screenNav.addEventListener('click', e => {
  const btn = e.target.closest('[data-jump]');
  if (btn) goTo(Number(btn.dataset.jump));
});

document.getElementById('prevScreenBtn').addEventListener('click', () => goTo(state.currentScreen - 1));
document.getElementById('nextScreenBtn').addEventListener('click', () => goTo(state.currentScreen + 1));
function resetPrototypeState() {
  state.splashLit = false;
  state.carouselSlide = 0;
  state.firstName = 'Ananya';
  state.zip = '560038';
  state.zipError = '';
  state.waitlistJoined = false;
  state.household = 'couple';
  state.customHousehold = false;
  state.peopleCount = 2;
  state.mealsPerWeek = 6;
  state.diets = new Set(['veg', 'baker']);
  state.allergies = new Set();
  state.customAllergies = [];
  state.customAllergyDraft = '';
  state.boxMix = 'balanced';
  state.cadence = 'weekly';
  state.showAllItems = false;
  state.slotOverrides = {};
  state.activeSwapSlot = null;
  state.likedItems = new Set(['tomatoes']);
  state.authMode = 'entry';
  state.authPassword = '';
  state.authError = '';
  state.boxReserved = true;
  state.dealsToggle = false;
  state.notificationsAllowed = true;
  state.iosAlertOpen = false;
  state.tipDismissed = false;
  state.activeTab = 'box';
  state.homeSearch = '';
  state.homeFilterOrganicOnly = false;
  goTo(1);
}

document.getElementById('resetFlowBtn').addEventListener('click', resetPrototypeState);

const params = new URLSearchParams(window.location.search);
if (params.get('embed') === '1') {
  document.documentElement.classList.add('embed-mode');
  document.body.classList.add('embed-mode');

  const syncEmbedScale = () => {
    const scale = window.innerWidth > 0 ? window.innerWidth / 393 : 0.847328;
    document.documentElement.style.setProperty('--embed-scale', String(scale));
  };
  syncEmbedScale();
  window.addEventListener('resize', syncEmbedScale, { passive: true });
}

// Allow tapping anywhere on Screen 1 ("Tap anywhere to begin") to enter Screen 2
document.getElementById('screensMount')?.addEventListener('click', e => {
  const splashSection = e.target.closest('section[data-screen="1"]');
  if (splashSection && !e.target.closest('button')) {
    goTo(2);
  }
});
if (params.get('pin')) state.zip = params.get('pin');
if (params.get('custom') === '1') {
  state.customHousehold = true;
  state.peopleCount = 2;
  state.mealsPerWeek = 35;
}
if (params.get('slide')) state.carouselSlide = Number(params.get('slide')) || 0;
if (params.get('swap') === '1') state.activeSwapSlot = 'tomatoes';
if (params.get('preview') === '1') state.boxReserved = false;
if (params.get('alert') === '1') state.iosAlertOpen = true;
if (params.get('lit') === '1') state.splashLit = true;

const initialScreen = Number(params.get('screen')) || 1;
goTo(initialScreen);

window.addEventListener('message', e => {
  if (e.data && e.data.type === 'reset-prototype') {
    resetPrototypeState();
  } else if (e.data && typeof e.data.jumpScreen === 'number') {
    goTo(e.data.jumpScreen);
  }
});
