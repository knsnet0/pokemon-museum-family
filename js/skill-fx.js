// 포켓몬 전설 스킬 시네마틱 이펙트 & Web Audio 효과음 엔진

class SoundSynth {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  ensure() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playSkillSound(effectKey) {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;

    const playTone = (type, f1, f2, dur, gainVal = 0.16, delay = 0) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f1, now + delay);
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, f2), now + delay + dur);
      g.gain.setValueAtTime(0.001, now + delay);
      g.gain.linearRampToValueAtTime(gainVal, now + delay + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.05);
    };

    const playNoise = (dur, filterFreq, gainVal = 0.18, delay = 0) => {
      const bufferSize = Math.floor(ctx.sampleRate * dur);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(filterFreq, now + delay);
      const g = ctx.createGain();
      g.gain.setValueAtTime(gainVal, now + delay);
      g.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
      src.connect(filter);
      filter.connect(g);
      g.connect(ctx.destination);
      src.start(now + delay);
    };

    if (effectKey === 'thunderbolt') {
      playNoise(0.45, 1800, 0.24, 0);
      playTone('sawtooth', 980, 120, 0.4, 0.14, 0);
      playNoise(0.7, 320, 0.22, 0.12);
    } else if (effectKey === 'fire_blast' || effectKey === 'sacred_fire' || effectKey === 'eruption') {
      playNoise(1.1, 480, 0.24, 0);
      playTone('sawtooth', 160, 420, 0.45, 0.12, 0);
      playTone('triangle', 420, 90, 0.7, 0.12, 0.35);
    } else if (effectKey === 'hydro_pump' || effectKey === 'origin_pulse' || effectKey === 'aero_blast') {
      playNoise(1.0, 950, 0.2, 0);
      playTone('sine', 240, 720, 0.55, 0.14, 0);
      playTone('sine', 600, 180, 0.5, 0.1, 0.4);
    } else if (effectKey === 'blizzard') {
      playNoise(1.1, 2400, 0.16, 0);
      [880, 1175, 1568, 1760].forEach((f, idx) =>
        playTone('sine', f, f * 1.12, 0.35, 0.08, idx * 0.12)
      );
    } else if (effectKey === 'roar_of_time' || effectKey === 'spacial_rend') {
      playTone('sawtooth', 110, 620, 0.5, 0.15, 0);
      playTone('square', 880, 140, 0.7, 0.11, 0.25);
      playNoise(0.5, 1400, 0.16, 0.35);
    } else if (effectKey === 'judgment' || effectKey === 'doom_desire' || effectKey === 'supernova') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) =>
        playTone('triangle', f, f * 1.5, 0.85, 0.1, idx * 0.1)
      );
    } else if (effectKey === 'dark_void' || effectKey === 'shadow_force') {
      playTone('sawtooth', 180, 48, 0.9, 0.18, 0);
      playTone('sine', 340, 95, 0.8, 0.12, 0.15);
    } else {
      // psychic, dragon, grass, ground
      playTone('sine', 300, 900, 0.45, 0.14, 0);
      playTone('triangle', 660, 220, 0.65, 0.12, 0.22);
      playNoise(0.55, 700, 0.14, 0.15);
    }
  }

  playStampSound() {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + i * 0.08);
      g.gain.setValueAtTime(0.14, now + i * 0.08);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.32);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.35);
    });
  }
}

export const soundSynth = new SoundSynth();

export class SkillFxEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.activeAnimations = [];
    this.running = false;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(300, rect.width || 640);
    this.h = Math.max(240, rect.height || 440);
    this.canvas.width = this.w * dpr;
    this.canvas.height = this.h * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  trigger(effectKey, primaryColor = '#facc15', accentColor = '#ffffff') {
    this.resize();
    soundSynth.playSkillSound(effectKey);

    const cx = this.w * 0.5;
    const cy = this.h * 0.5;
    const anim = {
      effectKey,
      primaryColor,
      accentColor,
      cx,
      cy,
      start: performance.now(),
      duration: 1850,
      particles: this.seedParticles(effectKey, cx, cy),
      bolts: effectKey === 'thunderbolt' ? this.createBolts(cx, cy) : []
    };

    this.activeAnimations.push(anim);
    if (!this.running) {
      this.running = true;
      requestAnimationFrame((t) => this.tick(t));
    }
  }

  createBolts(cx, cy) {
    const bolts = [];
    for (let b = 0; b < 5; b++) {
      const pts = [];
      let x = cx + (Math.random() - 0.5) * this.w * 0.7;
      let y = 0;
      const targetX = cx + (Math.random() - 0.5) * 120;
      const targetY = cy + 60 + Math.random() * 80;
      const steps = 11;
      for (let i = 0; i <= steps; i++) {
        const ratio = i / steps;
        const px = x + (targetX - x) * ratio + (i === 0 || i === steps ? 0 : (Math.random() - 0.5) * 55);
        const py = y + (targetY - y) * ratio;
        pts.push({ x: px, y: py });
      }
      bolts.push(pts);
    }
    return bolts;
  }

  seedParticles(effectKey, cx, cy) {
    const list = [];
    const count = 95;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
      const speed = 2.4 + Math.random() * 7.5;
      list.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        angle,
        dist: 10 + Math.random() * 60,
        size: 3 + Math.random() * 9,
        hueShift: Math.random(),
        delay: Math.random() * 0.25,
        sx: Math.random() * this.w,
        sy: -20 - Math.random() * 140
      });
    }
    return list;
  }

  tick(now) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);

    this.activeAnimations = this.activeAnimations.filter((anim) => {
      const elapsed = now - anim.start;
      const p = Math.min(1, elapsed / anim.duration);
      this.renderAnimation(ctx, anim, p);
      return p < 1;
    });

    if (this.activeAnimations.length > 0) {
      requestAnimationFrame((t) => this.tick(t));
    } else {
      ctx.clearRect(0, 0, this.w, this.h);
      this.running = false;
    }
  }

  renderAnimation(ctx, a, p) {
    const { cx, cy, w, h } = { cx: a.cx, cy: a.cy, w: this.w, h: this.h };
    const fadeOut = p > 0.72 ? 1 - (p - 0.72) / 0.28 : 1;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // 1. 공통 중심 플래시 & 충격파 링
    if (p < 0.22) {
      const flashAlpha = (1 - p / 0.22) * 0.45;
      const rg = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * 0.65);
      rg.addColorStop(0, `rgba(255,255,255,${flashAlpha})`);
      rg.addColorStop(0.5, a.primaryColor);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = flashAlpha;
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
    }

    // 확장 충격파 링 2겹
    [0, 0.14].forEach((offset) => {
      const rp = Math.max(0, Math.min(1, (p - offset) / 0.7));
      if (rp > 0 && rp < 1) {
        ctx.beginPath();
        ctx.arc(cx, cy, 24 + rp * Math.min(w, h) * 0.52, 0, Math.PI * 2);
        ctx.strokeStyle = a.primaryColor;
        ctx.globalAlpha = (1 - rp) * 0.85;
        ctx.lineWidth = 7 * (1 - rp) + 1;
        ctx.stroke();
      }
    });
    ctx.globalAlpha = fadeOut;

    // 2. 스킬별 특화 시네마틱 연출
    switch (a.effectKey) {
      case 'thunderbolt': {
        // 번개 지그재그 낙뢰
        const pulse = Math.sin(p * Math.PI * 10) > -0.35;
        if (pulse) {
          a.bolts.forEach((pts, idx) => {
            ctx.beginPath();
            pts.forEach((pt, i) => {
              const jitter = (Math.random() - 0.5) * 10;
              if (i === 0) ctx.moveTo(pt.x, pt.y);
              else ctx.lineTo(pt.x + jitter, pt.y);
            });
            ctx.strokeStyle = idx % 2 === 0 ? '#fef08a' : '#38bdf8';
            ctx.lineWidth = idx === 0 ? 6 : 3;
            ctx.shadowColor = '#facc15';
            ctx.shadowBlur = 18;
            ctx.stroke();
          });
          ctx.shadowBlur = 0;
        }
        this.drawRadialParticles(ctx, a, p, ['#fef08a', '#facc15', '#ffffff']);
        break;
      }

      case 'fire_blast':
      case 'sacred_fire':
      case 'eruption': {
        // 불꽃 기둥 + 칠색조는 무지개 화염!
        const palette = a.effectKey === 'sacred_fire'
          ? ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#c084fc']
          : ['#fef08a', '#fb923c', '#ef4444', '#f97316'];
        // 타오르는 소용돌이 기둥
        for (let i = 0; i < 6; i++) {
          const angle = p * 7 + (Math.PI * 2 * i) / 6;
          const rad = 28 + Math.sin(p * Math.PI) * 105;
          const fx = cx + Math.cos(angle) * rad;
          const fy = cy + Math.sin(angle) * rad * 0.65 - p * 45;
          const fg = ctx.createRadialGradient(fx, fy, 4, fx, fy, 44);
          fg.addColorStop(0, '#fff7ed');
          fg.addColorStop(0.4, palette[i % palette.length]);
          fg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.arc(fx, fy, 44, 0, Math.PI * 2);
          ctx.fill();
        }
        this.drawRadialParticles(ctx, a, p, palette);
        break;
      }

      case 'hydro_pump':
      case 'origin_pulse':
      case 'aero_blast': {
        // 고압 물/폭풍 회전 회오리 광선
        const colors = a.effectKey === 'aero_blast'
          ? ['#e0f2fe', '#7dd3fc', '#c4b5fd']
          : ['#e0f2fe', '#38bdf8', '#0284c7', '#2dd4bf'];
        for (let r = 0; r < 5; r++) {
          const spiralP = (p * 1.4 + r * 0.16) % 1;
          ctx.beginPath();
          ctx.ellipse(
            cx,
            cy,
            30 + spiralP * w * 0.42,
            18 + spiralP * h * 0.26,
            p * 4 + r,
            0,
            Math.PI * 2
          );
          ctx.strokeStyle = colors[r % colors.length];
          ctx.lineWidth = 4 * (1 - spiralP) + 1;
          ctx.stroke();
        }
        this.drawRadialParticles(ctx, a, p, colors);
        break;
      }

      case 'draco_meteor':
      case 'dragon_ascent':
      case 'doom_desire': {
        // 하늘에서 떨어지는 거대 유성우 / 화룡점정 에메랄드 강하
        const meteorColors = a.effectKey === 'dragon_ascent'
          ? ['#34d399', '#a7f3d0', '#facc15']
          : a.effectKey === 'doom_desire'
            ? ['#fef08a', '#f59e0b', '#e0f2fe']
            : ['#fb923c', '#facc15', '#818cf8'];

        for (let i = 0; i < 14; i++) {
          const mp = Math.max(0, Math.min(1, (p - i * 0.04) * 1.8));
          if (mp <= 0 || mp >= 1) continue;
          const startX = (w / 14) * i + 90;
          const startY = -40;
          const mx = startX - mp * 150;
          const my = startY + mp * (h + 60);
          const grad = ctx.createLinearGradient(mx + 60, my - 90, mx, my);
          grad.addColorStop(0, 'rgba(255,255,255,0)');
          grad.addColorStop(1, meteorColors[i % meteorColors.length]);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.moveTo(mx + 60, my - 90);
          ctx.lineTo(mx, my);
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(mx, my, 8, 0, Math.PI * 2);
          ctx.fill();
        }
        this.drawRadialParticles(ctx, a, p, meteorColors);
        break;
      }

      case 'roar_of_time': {
        // 디아루가 — 거대 황금·청록 시계 톱니바퀴 & 시간의 광선
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(p * Math.PI * 2.5);
        const radius = 50 + Math.sin(p * Math.PI) * 130;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.stroke();
        // 시계 눈금 12개
        for (let k = 0; k < 12; k++) {
          const ang = (Math.PI * 2 * k) / 12;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * (radius - 16), Math.sin(ang) * (radius - 16));
          ctx.lineTo(Math.cos(ang) * (radius + 10), Math.sin(ang) * (radius + 10));
          ctx.strokeStyle = k % 3 === 0 ? '#fde047' : '#7dd3fc';
          ctx.lineWidth = k % 3 === 0 ? 4 : 2;
          ctx.stroke();
        }
        // 시계 바늘 고속 회전
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(p * 18) * (radius * 0.8), Math.sin(p * 18) * (radius * 0.8));
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.restore();
        this.drawRadialParticles(ctx, a, p, ['#38bdf8', '#818cf8', '#e0f2fe']);
        break;
      }

      case 'spacial_rend': {
        // 펄기아 — 차원을 가르는 자홍빛 대각선 공간 절단 슬래시!
        const slashes = [
          { x1: w * 0.12, y1: h * 0.15, x2: w * 0.88, y2: h * 0.85 },
          { x1: w * 0.85, y1: h * 0.14, x2: w * 0.15, y2: h * 0.84 },
          { x1: w * 0.08, y1: h * 0.52, x2: w * 0.92, y2: h * 0.48 }
        ];
        slashes.forEach((s, idx) => {
          const sp = Math.max(0, Math.min(1, (p - idx * 0.1) * 2.6));
          if (sp <= 0) return;
          const ex = s.x1 + (s.x2 - s.x1) * sp;
          const ey = s.y1 + (s.y2 - s.y1) * sp;
          ctx.strokeStyle = '#f472b6';
          ctx.lineWidth = 14 * (1 - p * 0.6);
          ctx.shadowColor = '#ec4899';
          ctx.shadowBlur = 24;
          ctx.beginPath();
          ctx.moveTo(s.x1, s.y1);
          ctx.lineTo(ex, ey);
          ctx.stroke();

          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 4;
          ctx.stroke();
          ctx.shadowBlur = 0;
        });
        this.drawRadialParticles(ctx, a, p, ['#f472b6', '#c084fc', '#ffffff']);
        break;
      }

      case 'judgment': {
        // 아르세우스 — 창조신의 황금 만다라 + 12갈래 신성 광선
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(p * 1.5);
        for (let i = 0; i < 12; i++) {
          const ang = (Math.PI * 2 * i) / 12;
          const len = Math.sin(p * Math.PI) * Math.max(w, h) * 0.55;
          const lg = ctx.createLinearGradient(0, 0, Math.cos(ang) * len, Math.sin(ang) * len);
          lg.addColorStop(0, '#ffffff');
          lg.addColorStop(0.5, '#fcd34d');
          lg.addColorStop(1, 'rgba(252, 211, 77, 0)');
          ctx.strokeStyle = lg;
          ctx.lineWidth = 8;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(ang) * len, Math.sin(ang) * len);
          ctx.stroke();
        }
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, 42 + p * 120, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        this.drawRadialParticles(ctx, a, p, ['#fef9c3', '#fcd34d', '#ffffff']);
        break;
      }

      case 'dark_void':
      case 'shadow_force': {
        // 기라티나/다크라이 — 반전세계 암흑 소용돌이 블랙홀
        ctx.globalCompositeOperation = 'source-over';
        const holeR = Math.sin(p * Math.PI) * 120;
        const hg = ctx.createRadialGradient(cx, cy, 4, cx, cy, holeR + 50);
        hg.addColorStop(0, 'rgba(8, 4, 18, 0.92)');
        hg.addColorStop(0.55, 'rgba(139, 92, 246, 0.65)');
        hg.addColorStop(0.8, 'rgba(244, 63, 94, 0.4)');
        hg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(cx, cy, holeR + 50, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = 'lighter';
        this.drawRadialParticles(ctx, a, p, ['#a855f7', '#f43f5e', '#6366f1']);
        break;
      }

      case 'precipice_blades': {
        // 그란돈 — 땅에서 솟구치는 용암 바위 칼날 7개
        for (let i = 0; i < 7; i++) {
          const bx = (w / 8) * (i + 1);
          const rise = Math.sin(p * Math.PI) * (130 + (i % 3) * 45);
          ctx.beginPath();
          ctx.moveTo(bx - 24, h);
          ctx.lineTo(bx, h - rise);
          ctx.lineTo(bx + 24, h);
          ctx.closePath();
          const bg = ctx.createLinearGradient(bx, h - rise, bx, h);
          bg.addColorStop(0, '#fef08a');
          bg.addColorStop(0.4, '#f97316');
          bg.addColorStop(1, '#7c2d12');
          ctx.fillStyle = bg;
          ctx.fill();
        }
        this.drawRadialParticles(ctx, a, p, ['#fb923c', '#f59e0b', '#fef08a']);
        break;
      }

      case 'blizzard': {
        // 프리져 — 얼음 결정 눈보라 폭풍
        a.particles.forEach((pt) => {
          const px = (pt.sx + p * 420) % (w + 40) - 20;
          const py = (pt.sy + p * 360) % (h + 40);
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(p * 8 + pt.angle);
          ctx.strokeStyle = '#e0f2fe';
          ctx.lineWidth = 2;
          for (let k = 0; k < 3; k++) {
            ctx.rotate(Math.PI / 3);
            ctx.beginPath();
            ctx.moveTo(-pt.size, 0);
            ctx.lineTo(pt.size, 0);
            ctx.stroke();
          }
          ctx.restore();
        });
        break;
      }

      case 'leaf_storm':
      case 'seed_flare': {
        // 세레비·쉐이미 — 초록 나뭇잎 & 분홍 그라시데아 꽃잎 회오리
        const leafColors = a.effectKey === 'seed_flare'
          ? ['#f9a8d4', '#f472b6', '#4ade80', '#fef08a']
          : ['#4ade80', '#22c55e', '#a3e635', '#fef08a'];
        a.particles.forEach((pt, idx) => {
          const ang = pt.angle + p * 6;
          const rad = pt.dist + p * Math.min(w, h) * 0.45;
          const px = cx + Math.cos(ang) * rad;
          const py = cy + Math.sin(ang) * rad;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(ang);
          ctx.fillStyle = leafColors[idx % leafColors.length];
          ctx.beginPath();
          ctx.ellipse(0, 0, pt.size * 1.4, pt.size * 0.65, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
        break;
      }

      default: {
        // psychic_burst, supernova, mist_ball, psycho_boost — 염력 파동 + 은하 별빛 폭발
        const palette = a.effectKey === 'psycho_boost'
          ? ['#f43f5e', '#38bdf8', '#c084fc']
          : ['#f472b6', '#c084fc', '#fde047', '#ffffff'];
        for (let k = 0; k < 4; k++) {
          ctx.beginPath();
          ctx.arc(cx, cy, (20 + p * 210 + k * 25) % 240, 0, Math.PI * 2);
          ctx.strokeStyle = palette[k % palette.length];
          ctx.lineWidth = 3;
          ctx.stroke();
        }
        this.drawRadialParticles(ctx, a, p, palette);
        break;
      }
    }

    ctx.restore();
  }

  drawRadialParticles(ctx, a, p, palette) {
    a.particles.forEach((pt, idx) => {
      const localP = Math.max(0, Math.min(1, (p - pt.delay) / (1 - pt.delay)));
      if (localP <= 0) return;
      const px = a.cx + pt.vx * localP * 38;
      const py = a.cy + pt.vy * localP * 38;
      const r = Math.max(1, pt.size * (1 - localP * 0.65));
      ctx.fillStyle = palette[idx % palette.length];
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    });
  }
}
