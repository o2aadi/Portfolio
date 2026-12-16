import type p5 from 'p5';
import { computeCalmFactor, paintRadialWash, type WindowPointerTracker } from './shared';

export type BackgroundSketchFactory = (
  tracker: WindowPointerTracker,
  reducedMotion: boolean,
) => (p: p5) => void;

export interface BackgroundPreset {
  id: string;
  name: string;
  createSketch: BackgroundSketchFactory;
}

// 1. First Background: Attentive Contours
const attentiveContours: BackgroundSketchFactory = (tracker, reducedMotion) => (p) => {
  const CFG = {
    seed: 4042,
    latticeSpacing: 28,
    contourCount: 52,
    fieldScale: 0.0032,
    driftSpeed: 0.35,
    cursorRadius: 200,
    centerCalm: 0.36,
    bg: { r: 252, g: 252, b: 252 },
    primary: { r: 24, g: 24, b: 27 },
    secondary: { r: 148, g: 163, b: 184 },
    accent: { r: 59, g: 130, b: 246 },
  };

  interface LatticeNode {
    bx: number;
    by: number;
    x: number;
    y: number;
    sensitivity: number;
    isAnchor: boolean;
  }

  interface Ripple {
    x: number;
    y: number;
    radius: number;
    maxRadius: number;
    strength: number;
  }

  let nodes: LatticeNode[] = [];
  let filaments: ContourFilament[] = [];
  const ripples: Ripple[] = [];
  let seedOffsetX = 0;
  let seedOffsetY = 0;
  let seedPhase = 0;
  let simTime = 0;

  const samplePotential = (x: number, y: number, t: number) => {
    const sc = CFG.fieldScale;
    const n1 = p.noise(x * sc + seedOffsetX + t * 0.12, y * sc + seedOffsetY - t * 0.08);
    const n2 = p.noise(x * sc * 2.1 + seedOffsetY - t * 0.06, y * sc * 2.1 + seedOffsetX + t * 0.1);
    return n1 * 0.68 + n2 * 0.32 + 0.06 * Math.sin(x * sc * 2.4 + y * sc * 1.8 + seedPhase + t * 0.3);
  };

  const sampleEquipotential = (x: number, y: number, t: number) => {
    const eps = 3.5;
    const gx = (samplePotential(x + eps, y, t) - samplePotential(x - eps, y, t)) / (2 * eps);
    const gy = (samplePotential(x, y + eps, t) - samplePotential(x, y - eps, t)) / (2 * eps);
    const mag = Math.hypot(gx, gy) || 1e-6;
    return { tx: -gy / mag, ty: gx / mag, strength: Math.min(1, mag * 260) };
  };

  const getCalm = (x: number, y: number) =>
    computeCalmFactor(x, y, p.width, p.height, {
      calm: CFG.centerCalm,
      minFloor: 0.05,
      rxScale: 0.42,
      ryScale: 0.36,
      innerScale: 0.72,
      outerScale: 1.65,
      outerPad: 0.18,
    });

  class ContourFilament {
    x = 0;
    y = 0;
    pts: { x: number; y: number }[] = [];
    maxPts = 36;
    life = 0;
    maxLife = 200;
    speed = 1.5;
    dir = 1;
    weight = 1;
    accentBias = 0.5;

    constructor(warmup = false) {
      this.reset(warmup);
    }

    reset(warmup = false) {
      let sx = p.width * 0.5;
      let sy = p.height * 0.5;
      for (let a = 0; a < 6; a++) {
        sx = p.random(30, Math.max(40, p.width - 30));
        sy = p.random(30, Math.max(40, p.height - 30));
        if (getCalm(sx, sy) > 0.25 || a === 5) break;
      }
      this.x = sx;
      this.y = sy;
      this.pts = [{ x: sx, y: sy }];
      this.maxPts = p.floor(p.random(26, 52));
      this.life = warmup ? p.floor(p.random(0, 120)) : 0;
      this.maxLife = p.floor(p.random(140, 260));
      this.speed = p.random(1.15, 2.0);
      this.dir = p.random() < 0.5 ? 1 : -1;
      this.weight = p.random(0.75, 1.3);
      this.accentBias = p.random();
      if (warmup) {
        const steps = p.floor(p.random(8, this.maxPts));
        for (let k = 0; k < steps; k++) this.step(0, false);
      }
    }

    step(t: number, checkBounds = true) {
      const eq = sampleEquipotential(this.x, this.y, t);
      let vx = eq.tx * this.dir;
      let vy = eq.ty * this.dir;

      const ptr = tracker.state;
      if (ptr.presence > 0.01) {
        const dx = this.x - ptr.x;
        const dy = this.y - ptr.y;
        const d = Math.hypot(dx, dy);
        const R = CFG.cursorRadius * 1.15;
        if (d > 4 && d < R) {
          const falloff = Math.pow(1 - d / R, 2) * ptr.presence;
          const ox = -dy / d;
          const oy = dx / d;
          const sign = vx * ox + vy * oy >= 0 ? 1 : -1;
          vx = p.lerp(vx, ox * sign, falloff * 0.65);
          vy = p.lerp(vy, oy * sign, falloff * 0.65);
          const norm = Math.hypot(vx, vy) || 1;
          vx /= norm;
          vy /= norm;
        }
      }

      this.x += vx * this.speed;
      this.y += vy * this.speed;
      this.pts.push({ x: this.x, y: this.y });
      if (this.pts.length > this.maxPts) this.pts.shift();

      this.life++;
      if (
        checkBounds &&
        (this.life > this.maxLife ||
          this.x < -20 ||
          this.x > p.width + 20 ||
          this.y < -20 ||
          this.y > p.height + 20)
      ) {
        this.reset(false);
      }
    }

    render() {
      if (this.pts.length < 3) return;
      const lifeEnv = Math.sin((this.life / this.maxLife) * Math.PI);
      if (lifeEnv <= 0.02) return;

      const segCount = this.pts.length - 1;
      const R = CFG.cursorRadius;
      const ptr = tracker.state;

      p.noFill();
      for (let i = 0; i < segCount; i++) {
        const p0 = this.pts[i];
        const p1 = this.pts[i + 1];
        const mx = (p0.x + p1.x) * 0.5;
        const my = (p0.y + p1.y) * 0.5;

        const calm = getCalm(mx, my);
        if (calm < 0.06) continue;

        const ribbonEnv = Math.sin((i / segCount) * Math.PI);
        const d = Math.hypot(mx - ptr.x, my - ptr.y);
        const lens = d < R ? Math.pow(1 - d / R, 2) * ptr.presence : 0;

        const blend = lens * (0.45 + 0.55 * this.accentBias);
        const r = p.lerp(CFG.secondary.r, CFG.accent.r, blend);
        const g = p.lerp(CFG.secondary.g, CFG.accent.g, blend);
        const b = p.lerp(CFG.secondary.b, CFG.accent.b, blend);

        const alpha = (26 + 75 * lens) * lifeEnv * ribbonEnv * calm;
        if (alpha < 1.2) continue;

        p.stroke(r, g, b, alpha);
        p.strokeWeight(this.weight * (0.85 + 0.45 * lens));
        p.line(p0.x, p0.y, p1.x, p1.y);
      }
    }
  }

  const initField = () => {
    p.randomSeed(CFG.seed);
    p.noiseSeed(CFG.seed);
    seedOffsetX = p.random(100, 900);
    seedOffsetY = p.random(100, 900);
    seedPhase = p.random(p.TWO_PI);

    nodes = [];
    const sp = CFG.latticeSpacing;
    const rowH = sp * 0.866;
    const margin = sp * 0.6;
    let rowIdx = 0;

    for (let y = margin; y <= p.height - margin; y += rowH) {
      const xOffset = rowIdx % 2 === 1 ? sp * 0.5 : 0;
      for (let x = margin + xOffset; x <= p.width - margin; x += sp) {
        const jx = p.random(-sp * 0.14, sp * 0.14);
        const jy = p.random(-sp * 0.14, sp * 0.14);
        nodes.push({
          bx: x + jx,
          by: y + jy,
          x: x + jx,
          y: y + jy,
          sensitivity: p.random(0.65, 1.35),
          isAnchor: p.random() < 0.11,
        });
      }
      rowIdx++;
    }

    filaments = [];
    for (let i = 0; i < CFG.contourCount; i++) {
      filaments.push(new ContourFilament(true));
    }
  };

  tracker.setPressHandler((x, y) => {
    ripples.push({ x, y, radius: 8, maxRadius: 460, strength: 1.0 });
  });

  p.setup = () => {
    p.pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
    p.createCanvas(p.windowWidth, p.windowHeight);
    tracker.state.x = p.width * 0.7;
    tracker.state.y = p.height * 0.35;
    initField();
    if (reducedMotion) p.noLoop();
  };

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight);
    initField();
    if (reducedMotion) p.redraw();
  };

  p.draw = () => {
    simTime += 0.014 * CFG.driftSpeed;
    tracker.update(p, simTime, seedPhase, {
      idleSpeedX: 0.45,
      idleSpeedY: 0.34,
      idleSpreadX: 0.28,
      idleSpreadY: 0.24,
      idlePresence: 0.35,
      lerpRate: 0.16,
    });

    const ptr = tracker.state;
    p.background(CFG.bg.r, CFG.bg.g, CFG.bg.b);
    paintRadialWash(p.drawingContext as CanvasRenderingContext2D, p.width, p.height, 0.6);

    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.radius += 7.5;
      rp.strength *= 0.962;
      if (rp.radius > rp.maxRadius || rp.strength < 0.02) {
        ripples.splice(i, 1);
      } else {
        p.noFill();
        p.stroke(CFG.accent.r, CFG.accent.g, CFG.accent.b, 55 * rp.strength);
        p.strokeWeight(1.1);
        p.circle(rp.x, rp.y, rp.radius * 2);
      }
    }

    for (let i = 0; i < filaments.length; i++) {
      filaments[i].step(simTime, true);
      filaments[i].render();
    }

    const R = CFG.cursorRadius;
    const awakenedAnchors: { x: number; y: number; energy: number }[] = [];

    for (let i = 0; i < nodes.length; i++) {
      const nd = nodes[i];
      const eq = sampleEquipotential(nd.bx, nd.by, simTime);
      let angle = Math.atan2(eq.ty, eq.tx);
      const calm = getCalm(nd.bx, nd.by);

      const dx = nd.bx - ptr.x;
      const dy = nd.by - ptr.y;
      const d = Math.hypot(dx, dy);
      let lens = 0;
      let pushX = 0;
      let pushY = 0;

      if (d < R && d > 0.001) {
        const normD = d / R;
        lens = Math.pow(1 - normD, 1.85) * ptr.presence;
        const disp = Math.sin(normD * Math.PI) * 11 * lens * nd.sensitivity;
        pushX = (dx / d) * disp;
        pushY = (dy / d) * disp;

        const targetAngle = Math.atan2(dy, dx) + p.HALF_PI * 0.85;
        let diff = targetAngle - angle;
        while (diff > Math.PI) diff -= p.TWO_PI;
        while (diff < -Math.PI) diff += p.TWO_PI;
        angle += diff * lens * 0.78;
      }

      let rippleBoost = 0;
      for (let rIdx = 0; rIdx < ripples.length; rIdx++) {
        const rp = ripples[rIdx];
        const rd = Math.hypot(nd.bx - rp.x, nd.by - rp.y);
        const wave = Math.exp(-Math.pow(rd - rp.radius, 2) / 1400) * rp.strength;
        if (wave > 0.01) {
          rippleBoost += wave;
          pushX += ((nd.bx - rp.x) / (rd || 1)) * wave * 8;
          pushY += ((nd.by - rp.y) / (rd || 1)) * wave * 8;
        }
      }

      nd.x = p.lerp(nd.x, nd.bx + pushX, 0.22);
      nd.y = p.lerp(nd.y, nd.by + pushY, 0.22);

      const energy = Math.min(1, lens * 0.95 + rippleBoost * 0.8);
      const visibility = calm * (0.28 + 0.72 * eq.strength) + energy * (0.22 + 0.65 * calm);
      if (visibility < 0.035) continue;

      const tickHalf = (2.8 + 4.4 * energy + 1.4 * eq.strength) * nd.sensitivity;
      const ca = Math.cos(angle) * tickHalf;
      const sa = Math.sin(angle) * tickHalf;

      const toneT = Math.min(1, energy * 0.85 + eq.strength * 0.25);
      let r = p.lerp(CFG.secondary.r, CFG.primary.r, toneT);
      let g = p.lerp(CFG.secondary.g, CFG.primary.g, toneT);
      let b = p.lerp(CFG.secondary.b, CFG.primary.b, toneT);

      if (energy > 0.22) {
        const tintAmt = (energy - 0.22) * 0.55;
        r = p.lerp(r, CFG.accent.r, tintAmt);
        g = p.lerp(g, CFG.accent.g, tintAmt);
        b = p.lerp(b, CFG.accent.b, tintAmt);
      }

      p.stroke(r, g, b, Math.min(205, 160 * visibility));
      p.strokeWeight(0.8 + energy * 0.65);
      p.line(nd.x - ca, nd.y - sa, nd.x + ca, nd.y + sa);

      if (nd.isAnchor && (energy > 0.18 || calm > 0.65)) {
        p.noStroke();
        p.fill(r, g, b, Math.min(180, 35 * calm + 145 * energy));
        p.circle(nd.x, nd.y, 2.1 + energy * 2.2);
        if (energy > 0.24) awakenedAnchors.push({ x: nd.x, y: nd.y, energy });
      }
    }

    if (awakenedAnchors.length > 1) {
      const maxBridgeDist = CFG.latticeSpacing * 2.6;
      p.strokeWeight(0.65);
      for (let i = 0; i < awakenedAnchors.length; i++) {
        for (let j = i + 1; j < awakenedAnchors.length; j++) {
          const a = awakenedAnchors[i];
          const b = awakenedAnchors[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxBridgeDist) {
            p.stroke(
              CFG.accent.r,
              CFG.accent.g,
              CFG.accent.b,
              (1 - dist / maxBridgeDist) * Math.min(a.energy, b.energy) * 75,
            );
            p.line(a.x, a.y, b.x, b.y);
          }
        }
      }
    }
  };
};

// 2. Second Background: Tactile Meridians
const tactileMeridians: BackgroundSketchFactory = (tracker, reducedMotion) => (p) => {
  const CFG = {
    seed: 7184,
    meridianCount: 34,
    nodeResolution: 52,
    stringTension: 0.24,
    harmonicBreath: 0.75,
    lensRadius: 195,
    centerCalm: 0.36,
    bg: { r: 252, g: 252, b: 252 },
    primary: { r: 24, g: 24, b: 27 },
    secondary: { r: 203, g: 213, b: 225 },
    accent: { r: 99, g: 102, b: 241 },
  };

  interface MeridianPt {
    bx: number;
    by: number;
    x: number;
    y: number;
    tx: number;
    ty: number;
    vx: number;
    vy: number;
    strain: number;
  }

  interface Meridian {
    pts: MeridianPt[];
    vNorm: number;
    localPhase: number;
    weight: number;
    isMajor: boolean;
    accentBias: number;
  }

  let meridians: Meridian[] = [];
  let seedTilt = 0;
  let seedFreq = 1;
  let seedPhase = 0;
  let seedNoiseOff = 0;
  let simTime = 0;

  const getCalm = (x: number, y: number) =>
    computeCalmFactor(x, y, p.width, p.height, {
      calm: CFG.centerCalm,
      minFloor: 0.07,
      rxScale: 0.44,
      ryScale: 0.37,
      innerScale: 0.72,
      outerScale: 1.68,
      outerPad: 0.18,
    });

  const initMeridians = () => {
    p.randomSeed(CFG.seed);
    p.noiseSeed(CFG.seed);
    seedTilt = p.random(-0.22, 0.22);
    seedFreq = p.random(1.1, 2.3);
    seedPhase = p.random(p.TWO_PI);
    seedNoiseOff = p.random(100, 900);

    meridians = [];
    const count = CFG.meridianCount;
    const cols = CFG.nodeResolution;
    const ySpan = p.height + 260;
    const yStart = -130;

    for (let m = 0; m < count; m++) {
      const vNorm = count > 1 ? m / (count - 1) : 0.5;
      const baseCenterY = yStart + vNorm * ySpan;
      const archAmp = p.random(18, 52) * (p.random() < 0.5 ? 1 : -1);
      const localFreq = seedFreq * p.random(0.85, 1.2);
      const localPhase = seedPhase + vNorm * p.random(2.4, 5.2);
      const weight = p.random(0.65, 1.15);
      const isMajor = m % 3 === 0;

      const pts: MeridianPt[] = [];
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1);
        const bx = -40 + u * (p.width + 80);
        const tiltOffset = (u - 0.5) * p.width * seedTilt;
        const waveOffset =
          Math.sin(u * Math.PI * localFreq + localPhase) * archAmp * Math.sin(u * Math.PI);
        const by = baseCenterY + tiltOffset + waveOffset;
        pts.push({ bx, by, x: bx, y: by, tx: bx, ty: by, vx: 0, vy: 0, strain: 0 });
      }

      meridians.push({ pts, vNorm, localPhase, weight, isMajor, accentBias: p.random() });
    }
  };

  tracker.setPressHandler((mx, my) => {
    const pluckRadius = CFG.lensRadius * 1.35;
    for (let m = 0; m < meridians.length; m++) {
      const pts = meridians[m].pts;
      for (let i = 1; i < pts.length - 1; i++) {
        const pt = pts[i];
        const dx = pt.x - mx;
        const dy = pt.y - my;
        const d = Math.hypot(dx, dy);
        if (d < pluckRadius && d > 0.001) {
          const f = Math.pow(1 - d / pluckRadius, 1.5) * 18;
          pt.vx += (dx / d) * f;
          pt.vy += (dy / d) * f;
        }
      }
    }
  });

  p.setup = () => {
    p.pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
    p.createCanvas(p.windowWidth, p.windowHeight);
    tracker.state.x = p.width * 0.7;
    tracker.state.y = p.height * 0.35;
    initMeridians();
    if (reducedMotion) p.noLoop();
  };

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight);
    initMeridians();
    if (reducedMotion) p.redraw();
  };

  p.draw = () => {
    simTime += 0.016;
    tracker.update(p, simTime, seedPhase, {
      idleSpeedX: 0.42,
      idleSpeedY: 0.31,
      idleSpreadX: 0.3,
      idleSpreadY: 0.25,
      idlePresence: 0.38,
      lerpRate: 0.18,
    });

    const ptr = tracker.state;
    const kRestore = 0.055;
    const kTension = CFG.stringTension;
    const damping = 0.87;
    const breath = CFG.harmonicBreath;
    const R = CFG.lensRadius;

    for (let m = 0; m < meridians.length; m++) {
      const mer = meridians[m];
      const pts = mer.pts;
      const n = pts.length;

      for (let i = 0; i < n; i++) {
        const pt = pts[i];
        const u = i / (n - 1);
        const nVal = p.noise(u * 2.1 + seedNoiseOff, mer.vNorm * 2.4 + simTime * 0.16) - 0.5;
        const wave = Math.sin(u * 4.5 + simTime * 1.15 + mer.localPhase) * 14 * breath;
        const calm = getCalm(pt.bx, pt.by);

        pt.tx = pt.bx;
        pt.ty = pt.by + (nVal * 44 * breath + wave) * (0.2 + 0.8 * calm);

        if (i === 0 || i === n - 1) {
          pt.x = pt.tx;
          pt.y = pt.ty;
          pt.vx = 0;
          pt.vy = 0;
          pt.strain = 0;
          continue;
        }

        let fx = (pt.tx - pt.x) * kRestore;
        let fy = (pt.ty - pt.y) * kRestore;

        const prev = pts[i - 1];
        const next = pts[i + 1];
        fx += ((prev.x + next.x) * 0.5 - pt.x) * kTension;
        fy += ((prev.y + next.y) * 0.5 - pt.y) * kTension;

        if (ptr.presence > 0.01) {
          const dx = pt.x - ptr.x;
          const dy = pt.y - ptr.y;
          const d = Math.hypot(dx, dy);
          if (d < R && d > 0.001) {
            const falloff = Math.pow(1 - d / R, 1.7) * ptr.presence;
            const push = falloff * 5.2;
            fx += (dx / d) * push + ptr.vx * falloff * 0.16;
            fy += (dy / d) * push + ptr.vy * falloff * 0.16;
          }
        }

        pt.vx = (pt.vx + fx) * damping;
        pt.vy = (pt.vy + fy) * damping;
      }

      for (let i = 1; i < n - 1; i++) {
        const pt = pts[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.strain = Math.min(1, Math.hypot(pt.x - pt.tx, pt.y - pt.ty) / 38);
      }
    }

    p.background(CFG.bg.r, CFG.bg.g, CFG.bg.b);
    paintRadialWash(p.drawingContext as CanvasRenderingContext2D, p.width, p.height, 0.58);

    p.noStroke();
    for (let m = 0; m < meridians.length - 1; m += 2) {
      const a = meridians[m].pts;
      const b = meridians[m + 1].pts;
      p.fill(CFG.secondary.r, CFG.secondary.g, CFG.secondary.b, 14);
      p.beginShape();
      for (let i = 0; i < a.length; i++) p.vertex(a[i].x, a[i].y);
      for (let i = b.length - 1; i >= 0; i--) p.vertex(b[i].x, b[i].y);
      p.endShape(p.CLOSE);
    }

    p.noFill();
    for (let m = 0; m < meridians.length; m++) {
      const mer = meridians[m];
      const pts = mer.pts;

      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i];
        const p1 = pts[i + 1];
        const mx = (p0.x + p1.x) * 0.5;
        const my = (p0.y + p1.y) * 0.5;
        const calm = getCalm(mx, my);
        const strain = Math.max(p0.strain, p1.strain);
        const d = Math.hypot(mx - ptr.x, my - ptr.y);
        const lens = d < R ? Math.pow(1 - d / R, 1.8) * ptr.presence : 0;
        const energy = Math.min(1, strain * 1.15 + lens * 0.75);

        let r = p.lerp(CFG.secondary.r, CFG.primary.r, Math.min(1, energy * 0.85));
        let g = p.lerp(CFG.secondary.g, CFG.primary.g, Math.min(1, energy * 0.85));
        let b = p.lerp(CFG.secondary.b, CFG.primary.b, Math.min(1, energy * 0.85));

        if (energy > 0.2) {
          const accentAmt = Math.min(1, (energy - 0.2) * (0.55 + 0.45 * mer.accentBias));
          r = p.lerp(r, CFG.accent.r, accentAmt);
          g = p.lerp(g, CFG.accent.g, accentAmt);
          b = p.lerp(b, CFG.accent.b, accentAmt);
        }

        const baseAlpha = mer.isMajor ? 92 : 52;
        const alpha = (baseAlpha + 135 * energy) * (0.16 + 0.84 * calm);
        if (alpha < 1.5) continue;

        p.stroke(r, g, b, Math.min(220, alpha));
        p.strokeWeight(mer.weight * (0.75 + 0.75 * energy));
        p.line(p0.x, p0.y, p1.x, p1.y);

        if (mer.isMajor && i % 3 === 0 && energy > 0.36 && calm > 0.28) {
          p.noStroke();
          p.fill(r, g, b, Math.min(185, alpha * 0.95));
          p.circle(mx, my, 2.0 + energy * 2.1);
          p.noFill();
        }
      }
    }
  };
};

// 3. 3rd Background: Luminous Isobars
const luminousIsobars: BackgroundSketchFactory = (tracker, reducedMotion) => (p) => {
  const CFG = {
    seed: 9316,
    contourLevels: 11,
    cellSize: 14,
    terrainScale: 0.003,
    morphSpeed: 0.45,
    peakRadius: 170,
    centerCalm: 0.38,
    bg: { r: 252, g: 252, b: 252 },
    primary: { r: 24, g: 24, b: 27 },
    secondary: { r: 148, g: 163, b: 184 },
    accent: { r: 14, g: 165, b: 233 },
  };

  interface Metaball {
    cx: number;
    cy: number;
    ax: number;
    ay: number;
    fx: number;
    fy: number;
    px: number;
    py: number;
    radius: number;
    sign: number;
  }

  let cols = 0;
  let rows = 0;
  let fieldValues = new Float32Array(0);
  let cursorGlow = new Float32Array(0);
  let metaballs: Metaball[] = [];
  const ripples: { x: number; y: number; radius: number; maxRadius: number; strength: number }[] = [];
  let seedOffX = 0;
  let seedOffY = 0;
  let seedPhase = 0;
  let simTime = 0;

  const getCalm = (x: number, y: number) =>
    computeCalmFactor(x, y, p.width, p.height, {
      calm: CFG.centerCalm,
      minFloor: 0.04,
      rxScale: 0.43,
      ryScale: 0.36,
      innerScale: 0.68,
      outerScale: 1.65,
      outerPad: 0.18,
    });

  const interpEdge = (a: number, b: number, iso: number) => {
    const denom = b - a;
    if (Math.abs(denom) < 1e-6) return 0.5;
    return (iso - a) / denom;
  };

  const edgePoint = (
    edgeId: number,
    x: number,
    y: number,
    cs: number,
    v0: number,
    v1: number,
    v2: number,
    v3: number,
    iso: number,
  ): [number, number] => {
    switch (edgeId) {
      case 0:
        return [x + cs * interpEdge(v0, v1, iso), y];
      case 1:
        return [x + cs, y + cs * interpEdge(v1, v2, iso)];
      case 2:
        return [x + cs * interpEdge(v3, v2, iso), y + cs];
      default:
        return [x, y + cs * interpEdge(v0, v3, iso)];
    }
  };

  const allocateGrid = () => {
    const cs = CFG.cellSize;
    cols = Math.ceil(p.width / cs) + 1;
    rows = Math.ceil(p.height / cs) + 1;
    fieldValues = new Float32Array(cols * rows);
    cursorGlow = new Float32Array(cols * rows);
  };

  const initTerrain = () => {
    p.randomSeed(CFG.seed);
    p.noiseSeed(CFG.seed);
    seedOffX = p.random(100, 900);
    seedOffY = p.random(100, 900);
    seedPhase = p.random(p.TWO_PI);

    metaballs = [];
    for (let i = 0; i < 6; i++) {
      metaballs.push({
        cx: p.random(0.15, 0.85),
        cy: p.random(0.15, 0.85),
        ax: p.random(0.08, 0.22),
        ay: p.random(0.08, 0.22),
        fx: p.random(0.4, 0.9),
        fy: p.random(0.4, 0.9),
        px: p.random(p.TWO_PI),
        py: p.random(p.TWO_PI),
        radius: p.random(110, 220),
        sign: i % 3 === 0 ? -0.45 : 0.65,
      });
    }
    allocateGrid();
  };

  tracker.setPressHandler((x, y) => {
    ripples.push({ x, y, radius: 10, maxRadius: 520, strength: 1.0 });
  });

  p.setup = () => {
    p.pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
    p.createCanvas(p.windowWidth, p.windowHeight);
    tracker.state.x = p.width * 0.72;
    tracker.state.y = p.height * 0.34;
    initTerrain();
    if (reducedMotion) p.noLoop();
  };

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight);
    allocateGrid();
    if (reducedMotion) p.redraw();
  };

  p.draw = () => {
    simTime += 0.015 * CFG.morphSpeed;
    tracker.update(p, simTime, seedPhase, {
      idleSpeedX: 0.45,
      idleSpeedY: 0.32,
      idleSpreadX: 0.3,
      idleSpreadY: 0.25,
      idlePresence: 0.42,
      lerpRate: 0.18,
    });

    const ptr = tracker.state;

    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.radius += 6.8;
      rp.strength *= 0.965;
      if (rp.radius > rp.maxRadius || rp.strength < 0.02) ripples.splice(i, 1);
    }

    const cs = CFG.cellSize;
    const sc = CFG.terrainScale;
    const peakR = CFG.peakRadius;
    const peakInv2Var = 1 / (2 * (peakR * 0.45) * (peakR * 0.45));

    const balls = metaballs.map((b) => ({
      x: (b.cx + Math.cos(simTime * b.fx + b.px) * b.ax) * p.width,
      y: (b.cy + Math.sin(simTime * b.fy + b.py) * b.ay) * p.height,
      inv2Var: 1 / (2 * b.radius * b.radius),
      sign: b.sign,
    }));

    for (let j = 0; j < rows; j++) {
      const y = j * cs;
      const ny = y * sc + seedOffY;
      const rowOffset = j * cols;

      for (let i = 0; i < cols; i++) {
        const x = i * cs;
        const idx = rowOffset + i;

        let h = p.noise(x * sc + seedOffX + simTime * 0.09, ny - simTime * 0.06) * 0.75;
        h += p.noise(x * sc * 1.9 + seedOffY - simTime * 0.05, ny * 1.9 + simTime * 0.08) * 0.25;

        for (let b = 0; b < balls.length; b++) {
          const mb = balls[b];
          const dx = x - mb.x;
          const dy = y - mb.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 260000) h += mb.sign * Math.exp(-d2 * mb.inv2Var);
        }

        const calm = getCalm(x, y);
        h = 0.08 + (h - 0.08) * calm;

        const pdx = x - ptr.x;
        const pdy = y - ptr.y;
        const pd2 = pdx * pdx + pdy * pdy;
        let glow = 0;
        if (pd2 < peakR * peakR * 2.4 && ptr.presence > 0.01) {
          glow = Math.exp(-pd2 * peakInv2Var) * ptr.presence;
          h += glow * 0.56 * (0.35 + 0.65 * calm);
        }

        for (let r = 0; r < ripples.length; r++) {
          const rp = ripples[r];
          const rd = Math.hypot(x - rp.x, y - rp.y);
          const diff = rd - rp.radius;
          const env = Math.exp(-(diff * diff) / 3600) * rp.strength;
          if (env > 0.005) {
            const wave = env * Math.cos(diff * 0.065);
            h += wave * 0.42 * (0.3 + 0.7 * calm);
            glow = Math.min(1, glow + Math.abs(wave) * 1.2);
          }
        }

        fieldValues[idx] = h;
        cursorGlow[idx] = glow;
      }
    }

    p.background(CFG.bg.r, CFG.bg.g, CFG.bg.b);
    const ctx = p.drawingContext as CanvasRenderingContext2D;
    paintRadialWash(ctx, p.width, p.height, 0.56);

    const levels = CFG.contourLevels;
    ctx.lineCap = 'round';

    for (let l = 0; l < levels; l++) {
      const iso = 0.16 + (l / Math.max(1, levels - 1)) * 0.8;
      const isIndex = l % 3 === 0;

      const baseR = isIndex ? p.lerp(CFG.secondary.r, CFG.primary.r, 0.55) : CFG.secondary.r;
      const baseG = isIndex ? p.lerp(CFG.secondary.g, CFG.primary.g, 0.55) : CFG.secondary.g;
      const baseB = isIndex ? p.lerp(CFG.secondary.b, CFG.primary.b, 0.55) : CFG.secondary.b;
      const baseAlpha = isIndex ? 0.52 : 0.28;
      const baseWeight = isIndex ? 1.15 : 0.72;

      ctx.beginPath();
      ctx.strokeStyle = `rgba(${Math.round(baseR)}, ${Math.round(baseG)}, ${Math.round(baseB)}, ${baseAlpha})`;
      ctx.lineWidth = baseWeight;

      const glowSegs: { pA: [number, number]; pB: [number, number]; g: number }[] = [];

      for (let j = 0; j < rows - 1; j++) {
        const y = j * cs;
        const r0 = j * cols;
        const r1 = (j + 1) * cols;

        for (let i = 0; i < cols - 1; i++) {
          const i0 = r0 + i;
          const i1 = i0 + 1;
          const i3 = r1 + i;
          const i2 = i3 + 1;
          const v0 = fieldValues[i0];
          const v1 = fieldValues[i1];
          const v2 = fieldValues[i2];
          const v3 = fieldValues[i3];

          const cMin = Math.min(v0, v1, v2, v3);
          const cMax = Math.max(v0, v1, v2, v3);
          if (iso < cMin || iso > cMax) continue;

          let state = 0;
          if (v0 >= iso) state |= 8;
          if (v1 >= iso) state |= 4;
          if (v2 >= iso) state |= 2;
          if (v3 >= iso) state |= 1;
          if (state === 0 || state === 15) continue;

          const x = i * cs;
          let pairs: [number, number][] | null = null;

          switch (state) {
            case 1:
            case 14:
              pairs = [[3, 2]];
              break;
            case 2:
            case 13:
              pairs = [[2, 1]];
              break;
            case 3:
            case 12:
              pairs = [[3, 1]];
              break;
            case 4:
            case 11:
              pairs = [[0, 1]];
              break;
            case 6:
            case 9:
              pairs = [[0, 2]];
              break;
            case 7:
            case 8:
              pairs = [[0, 3]];
              break;
            case 5: {
              const vc = (v0 + v1 + v2 + v3) * 0.25;
              pairs = vc >= iso ? [[0, 3], [1, 2]] : [[0, 1], [3, 2]];
              break;
            }
            case 10: {
              const vc = (v0 + v1 + v2 + v3) * 0.25;
              pairs = vc >= iso ? [[0, 1], [2, 3]] : [[0, 3], [1, 2]];
              break;
            }
          }

          if (!pairs) continue;
          const gVal = Math.max(cursorGlow[i0], cursorGlow[i1], cursorGlow[i2], cursorGlow[i3]);

          for (let q = 0; q < pairs.length; q++) {
            const pA = edgePoint(pairs[q][0], x, y, cs, v0, v1, v2, v3, iso);
            const pB = edgePoint(pairs[q][1], x, y, cs, v0, v1, v2, v3, iso);
            if (gVal > 0.14) {
              glowSegs.push({ pA, pB, g: gVal });
            } else {
              ctx.moveTo(pA[0], pA[1]);
              ctx.lineTo(pB[0], pB[1]);
            }
          }
        }
      }

      ctx.stroke();

      for (let k = 0; k < glowSegs.length; k++) {
        const seg = glowSegs[k];
        const t = Math.min(1, (seg.g - 0.14) * 1.15);
        const rr = Math.round(p.lerp(baseR, CFG.accent.r, t));
        const gg = Math.round(p.lerp(baseG, CFG.accent.g, t));
        const bb = Math.round(p.lerp(baseB, CFG.accent.b, t));

        ctx.beginPath();
        ctx.strokeStyle = `rgba(${rr}, ${gg}, ${bb}, ${Math.min(0.88, baseAlpha + t * 0.45)})`;
        ctx.lineWidth = baseWeight + t * 0.55;
        ctx.moveTo(seg.pA[0], seg.pA[1]);
        ctx.lineTo(seg.pB[0], seg.pB[1]);
        ctx.stroke();
      }
    }
  };
};

// 4. 4th Background: Vellum Facets
const vellumFacets: BackgroundSketchFactory = (tracker, reducedMotion) => (p) => {
  const CFG = {
    seed: 5209,
    siteCount: 54,
    lloydStrength: 0.04,
    driftSpeed: 0.4,
    bevelScale: 0.16,
    lensRadius: 210,
    centerCalm: 0.36,
    bg: { r: 252, g: 252, b: 252 },
    primary: { r: 24, g: 24, b: 27 },
    secondary: { r: 203, g: 213, b: 225 },
    accent: { r: 194, g: 106, b: 74 },
  };

  interface Site {
    hx: number;
    hy: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    orbitR: number;
    phase: number;
    freq: number;
    energy: number;
    toneBias: number;
  }

  let sites: Site[] = [];
  const ripples: { x: number; y: number; radius: number; maxRadius: number; strength: number }[] = [];
  let seedPhase = 0;
  let simTime = 0;

  const getCalm = (x: number, y: number) =>
    computeCalmFactor(x, y, p.width, p.height, {
      calm: CFG.centerCalm,
      minFloor: 0.06,
      rxScale: 0.43,
      ryScale: 0.36,
      innerScale: 0.68,
      outerScale: 1.68,
      outerPad: 0.18,
    });

  const computeVoronoiCell = (idx: number) => {
    const sA = sites[idx];
    let poly = [
      { x: -24, y: -24 },
      { x: p.width + 24, y: -24 },
      { x: p.width + 24, y: p.height + 24 },
      { x: -24, y: p.height + 24 },
    ];

    for (let j = 0; j < sites.length; j++) {
      if (j === idx || poly.length < 3) continue;
      const sB = sites[j];
      const mx = (sA.x + sB.x) * 0.5;
      const my = (sA.y + sB.y) * 0.5;
      const nx = sB.x - sA.x;
      const ny = sB.y - sA.y;
      const nextPoly: { x: number; y: number }[] = [];
      const len = poly.length;

      for (let k = 0; k < len; k++) {
        const p1 = poly[k];
        const p2 = poly[(k + 1) % len];
        const d1 = (p1.x - mx) * nx + (p1.y - my) * ny;
        const d2 = (p2.x - mx) * nx + (p2.y - my) * ny;

        if (d1 <= 0) {
          if (d2 <= 0) nextPoly.push(p2);
          else {
            const denom = d1 - d2;
            const t = Math.abs(denom) < 1e-7 ? 0.5 : d1 / denom;
            nextPoly.push({ x: p1.x + t * (p2.x - p1.x), y: p1.y + t * (p2.y - p1.y) });
          }
        } else if (d2 <= 0) {
          const denom = d1 - d2;
          const t = Math.abs(denom) < 1e-7 ? 0.5 : d1 / denom;
          nextPoly.push({ x: p1.x + t * (p2.x - p1.x), y: p1.y + t * (p2.y - p1.y) });
          nextPoly.push(p2);
        }
      }
      poly = nextPoly;
    }
    return poly;
  };

  const polygonCentroid = (poly: { x: number; y: number }[]) => {
    let area2 = 0;
    let cx = 0;
    let cy = 0;
    const n = poly.length;
    if (n < 3) return { x: 0, y: 0 };
    for (let i = 0; i < n; i++) {
      const p0 = poly[i];
      const p1 = poly[(i + 1) % n];
      const cross = p0.x * p1.y - p1.x * p0.y;
      area2 += cross;
      cx += (p0.x + p1.x) * cross;
      cy += (p0.y + p1.y) * cross;
    }
    if (Math.abs(area2) < 1e-5) {
      let sx = 0;
      let sy = 0;
      for (let i = 0; i < n; i++) {
        sx += poly[i].x;
        sy += poly[i].y;
      }
      return { x: sx / n, y: sy / n };
    }
    const inv3A = 1 / (3 * area2);
    return { x: cx * inv3A, y: cy * inv3A };
  };

  const initSites = () => {
    p.randomSeed(CFG.seed);
    p.noiseSeed(CFG.seed);
    seedPhase = p.random(p.TWO_PI);
    sites = [];
    const pad = 36;

    for (let i = 0; i < CFG.siteCount; i++) {
      let hx = p.width * 0.5;
      let hy = p.height * 0.5;
      for (let attempt = 0; attempt < 10; attempt++) {
        hx = p.random(pad, Math.max(pad + 10, p.width - pad));
        hy = p.random(pad, Math.max(pad + 10, p.height - pad));
        const nx = (hx - p.width * 0.5) / Math.max(180, p.width * 0.27);
        const ny = (hy - p.height * 0.5) / Math.max(140, p.height * 0.25);
        if (Math.hypot(nx, ny) > 0.95 || attempt === 9) break;
      }
      sites.push({
        hx,
        hy,
        x: hx,
        y: hy,
        vx: 0,
        vy: 0,
        orbitR: p.random(14, 34),
        phase: p.random(p.TWO_PI),
        freq: p.random(0.65, 1.35),
        energy: 0,
        toneBias: p.random(),
      });
    }
  };

  tracker.setPressHandler((x, y) => {
    ripples.push({ x, y, radius: 12, maxRadius: 560, strength: 1.0 });
  });

  p.setup = () => {
    p.pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
    p.createCanvas(p.windowWidth, p.windowHeight);
    tracker.state.x = p.width * 0.72;
    tracker.state.y = p.height * 0.34;
    initSites();
    if (reducedMotion) p.noLoop();
  };

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight);
    initSites();
    if (reducedMotion) p.redraw();
  };

  p.draw = () => {
    simTime += 0.015 * CFG.driftSpeed;
    tracker.update(p, simTime, seedPhase, {
      idleSpeedX: 0.42,
      idleSpeedY: 0.31,
      idleSpreadX: 0.31,
      idleSpreadY: 0.26,
      idlePresence: 0.42,
      lerpRate: 0.18,
    });

    const ptr = tracker.state;

    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.radius += 8.2;
      rp.strength *= 0.96;
      if (rp.radius > rp.maxRadius || rp.strength < 0.02) ripples.splice(i, 1);
    }

    const cells = new Array<{
      poly: { x: number; y: number }[];
      centroid: { x: number; y: number };
    }>(sites.length);
    for (let i = 0; i < sites.length; i++) {
      const poly = computeVoronoiCell(i);
      cells[i] = { poly, centroid: polygonCentroid(poly) };
    }

    const R = CFG.lensRadius;
    for (let i = 0; i < sites.length; i++) {
      const s = sites[i];
      const { centroid } = cells[i];

      const tx = s.hx + Math.cos(simTime * s.freq + s.phase) * s.orbitR;
      const ty = s.hy + Math.sin(simTime * s.freq * 0.82 + s.phase) * s.orbitR;

      let fx = (tx - s.x) * 0.032 + (centroid.x - s.x) * CFG.lloydStrength;
      let fy = (ty - s.y) * 0.032 + (centroid.y - s.y) * CFG.lloydStrength;

      const rx = (s.x - p.width * 0.5) / Math.max(190, p.width * 0.31);
      const ry = (s.y - p.height * 0.5) / Math.max(150, p.height * 0.27);
      const rd = Math.hypot(rx, ry);
      if (rd < 1.0 && rd > 0.001) {
        const push = (1 - rd) * 3.8;
        fx += (rx / rd) * push;
        fy += (ry / rd) * push;
      }

      let targetEnergy = 0;
      const pdx = s.x - ptr.x;
      const pdy = s.y - ptr.y;
      const pd = Math.hypot(pdx, pdy);
      if (pd < R && pd > 0.001 && ptr.presence > 0.01) {
        const falloff = Math.pow(1 - pd / R, 1.65) * ptr.presence;
        fx += (pdx / pd) * falloff * 5.2;
        fy += (pdy / pd) * falloff * 5.2;
        targetEnergy = Math.max(targetEnergy, falloff);
      }

      for (let r = 0; r < ripples.length; r++) {
        const rp = ripples[r];
        const rdx = s.x - rp.x;
        const rdy = s.y - rp.y;
        const rDist = Math.hypot(rdx, rdy);
        const wave = Math.exp(-Math.pow(rDist - rp.radius, 2) / 2600) * rp.strength;
        if (wave > 0.01 && rDist > 0.001) {
          fx += (rdx / rDist) * wave * 6.5;
          fy += (rdy / rDist) * wave * 6.5;
          targetEnergy = Math.max(targetEnergy, wave * 0.95);
        }
      }

      s.vx = (s.vx + fx) * 0.84;
      s.vy = (s.vy + fy) * 0.84;
      s.x = p.constrain(s.x + s.vx, 12, Math.max(14, p.width - 12));
      s.y = p.constrain(s.y + s.vy, 12, Math.max(14, p.height - 12));
      s.energy = p.lerp(s.energy, targetEnergy, 0.16);
    }

    p.background(CFG.bg.r, CFG.bg.g, CFG.bg.b);
    const ctx = p.drawingContext as CanvasRenderingContext2D;
    paintRadialWash(ctx, p.width, p.height, 0.56);

    const bevel = CFG.bevelScale;

    for (let i = 0; i < sites.length; i++) {
      const s = sites[i];
      const { poly, centroid } = cells[i];
      if (poly.length < 3) continue;

      const calm = getCalm(centroid.x, centroid.y);
      const e = s.energy;

      let r = p.lerp(CFG.secondary.r, CFG.primary.r, Math.min(1, e * 0.72));
      let g = p.lerp(CFG.secondary.g, CFG.primary.g, Math.min(1, e * 0.72));
      let b = p.lerp(CFG.secondary.b, CFG.primary.b, Math.min(1, e * 0.72));

      if (e > 0.16) {
        const accAmt = Math.min(1, (e - 0.16) * (0.65 + 0.35 * s.toneBias));
        r = p.lerp(r, CFG.accent.r, accAmt);
        g = p.lerp(g, CFG.accent.g, accAmt);
        b = p.lerp(b, CFG.accent.b, accAmt);
      }

      const edgeAlpha = (0.14 + 0.56 * e) * (0.14 + 0.86 * calm);
      if (edgeAlpha > 0.015) {
        if (e > 0.12 && calm > 0.15) {
          ctx.beginPath();
          ctx.moveTo(poly[0].x, poly[0].y);
          for (let k = 1; k < poly.length; k++) ctx.lineTo(poly[k].x, poly[k].y);
          ctx.closePath();
          ctx.fillStyle = `rgba(${CFG.accent.r}, ${CFG.accent.g}, ${CFG.accent.b}, ${(e * 0.045 * calm).toFixed(4)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.moveTo(poly[0].x, poly[0].y);
        for (let k = 1; k < poly.length; k++) ctx.lineTo(poly[k].x, poly[k].y);
        ctx.closePath();
        ctx.strokeStyle = `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${edgeAlpha.toFixed(3)})`;
        ctx.lineWidth = 0.7 + e * 0.55;
        ctx.stroke();

        const bevelVis = (e * 0.85 + 0.16 * calm) * calm;
        if (bevelVis > 0.14) {
          ctx.beginPath();
          for (let k = 0; k < poly.length; k++) {
            const ix = p.lerp(poly[k].x, centroid.x, bevel);
            const iy = p.lerp(poly[k].y, centroid.y, bevel);
            if (k === 0) ctx.moveTo(ix, iy);
            else ctx.lineTo(ix, iy);
          }
          ctx.closePath();
          ctx.strokeStyle = `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${(bevelVis * 0.36).toFixed(3)})`;
          ctx.lineWidth = 0.55;
          ctx.stroke();
        }

        if (e > 0.18 && calm > 0.18) {
          p.noStroke();
          p.fill(r, g, b, Math.min(180, e * 185 * calm));
          p.circle(centroid.x, centroid.y, 1.8 + e * 2.2);
        }
      }
    }
  };
};

export const BACKGROUND_PRESETS: BackgroundPreset[] = [
  { id: 'attentive-contours', name: 'Attentive Contours', createSketch: attentiveContours },
  { id: 'tactile-meridians', name: 'Tactile Meridians', createSketch: tactileMeridians },
  { id: 'luminous-isobars', name: 'Luminous Isobars', createSketch: luminousIsobars },
  { id: 'vellum-facets', name: 'Vellum Facets', createSketch: vellumFacets },
];
