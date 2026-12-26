// 포켓몬 타입별 전시관 배경 실시간 캔버스 엔진
import { TYPE_THEMES } from '../data/pokemon-data.js';

export class MuseumBackground {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.currentTheme = {
      bgStart: '#1e1928',
      bgMid: '#2d243b',
      bgEnd: '#15111b',
      color: '#f4d37e',
      accent: '#7dd3fc',
      particleType: 'lobby'
    };
    this.particles = [];
    this.time = 0;
    this.resize();
    this.initParticles();
    window.addEventListener('resize', () => this.resize());
    this.loop();
  }

  resize() {
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.canvas.width = this.w;
    this.canvas.height = this.h;
  }

  setType(typeKey) {
    if (!typeKey || !TYPE_THEMES[typeKey]) {
      this.currentTheme = {
        bgStart: '#1f1a16',
        bgMid: '#332820',
        bgEnd: '#16110e',
        color: '#f4d37e',
        accent: '#6ee7b7',
        particleType: 'lobby'
      };
    } else {
      this.currentTheme = TYPE_THEMES[typeKey];
      document.documentElement.style.setProperty('--type-color', this.currentTheme.color);
      document.documentElement.style.setProperty('--type-accent', this.currentTheme.accent);
    }
    this.initParticles();
  }

  initParticles() {
    const count = 68;
    this.particles = [];
    for (let i = 0; i < count; i++) {
      this.particles.push(this.createParticle(true));
    }
  }

  createParticle(randomY = false) {
    const kind = this.currentTheme.particleType;
    const x = Math.random() * this.w;
    const y = randomY ? Math.random() * this.h : (kind === 'fire' || kind === 'water' || kind === 'ground' ? this.h + 20 : -20);
    return {
      x,
      y,
      r: 2 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 0.9,
      vy: kind === 'fire' || kind === 'water' || kind === 'ground'
        ? -(0.6 + Math.random() * 1.6)
        : 0.4 + Math.random() * 1.1,
      alpha: 0.2 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.04
    };
  }

  loop() {
    this.time += 0.016;
    this.draw();
    requestAnimationFrame(() => this.loop());
  }

  draw() {
    const ctx = this.ctx;
    const { w, h } = this;
    const t = this.currentTheme;

    // 1. 타입별 그라데이션 배경
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.25, 40, w * 0.5, h * 0.5, Math.max(w, h) * 0.85);
    grad.addColorStop(0, t.bgMid);
    grad.addColorStop(0.55, t.bgStart);
    grad.addColorStop(1, t.bgEnd);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // 2. 타입별 고유 공간 연출 (수족관 물빛, 오로라, 만다라, 번개 펄스 등)
    this.drawEnvironmentAccents(ctx, w, h, t);

    // 3. 부유 파티클
    for (const p of this.particles) {
      p.phase += 0.03;
      p.rot += p.rotSpeed;

      switch (t.particleType) {
        case 'water':
          p.x += Math.sin(p.phase) * 0.5;
          p.y += p.vy;
          if (p.y < -20) Object.assign(p, this.createParticle(false));
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 1.15, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(186, 230, 253, ${p.alpha * 0.7})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.fillStyle = `rgba(56, 189, 248, ${p.alpha * 0.18})`;
          ctx.fill();
          break;

        case 'fire':
        case 'ground':
          p.x += Math.sin(p.phase * 1.5) * 0.9;
          p.y += p.vy * 1.3;
          if (p.y < -20) Object.assign(p, this.createParticle(false));
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.9, 0, Math.PI * 2);
          ctx.fillStyle = p.phase % 2 > 1
            ? `rgba(251, 146, 60, ${p.alpha})`
            : `rgba(254, 240, 138, ${p.alpha * 0.9})`;
          ctx.shadowColor = '#f97316';
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
          break;

        case 'ice':
          p.x += Math.sin(p.phase) * 0.7 + 0.3;
          p.y += p.vy * 0.9;
          if (p.y > h + 20) Object.assign(p, this.createParticle(false));
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.strokeStyle = `rgba(224, 242, 254, ${p.alpha})`;
          ctx.lineWidth = 1.3;
          for (let k = 0; k < 3; k++) {
            ctx.rotate(Math.PI / 3);
            ctx.beginPath();
            ctx.moveTo(-p.r * 1.4, 0);
            ctx.lineTo(p.r * 1.4, 0);
            ctx.stroke();
          }
          ctx.restore();
          break;

        case 'grass':
          p.x += Math.cos(p.phase) * 0.8 + 0.35;
          p.y += p.vy * 0.7;
          if (p.y > h + 20) Object.assign(p, this.createParticle(false));
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.phase % 2 > 1
            ? `rgba(74, 222, 128, ${p.alpha * 0.85})`
            : `rgba(249, 168, 212, ${p.alpha * 0.8})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.6, p.r * 0.75, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          break;

        case 'electric':
          p.x += (Math.random() - 0.5) * 2.2;
          p.y += (Math.random() - 0.5) * 2.2;
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h;
          if (p.y > h) p.y = 0;
          ctx.fillStyle = `rgba(250, 204, 21, ${p.alpha})`;
          ctx.fillRect(p.x, p.y, p.r * 1.4, 2);
          break;

        case 'steel':
          p.x += p.vx * 0.4;
          p.y += p.vy * 0.35;
          if (p.y > h + 20) Object.assign(p, this.createParticle(false));
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.strokeStyle = `rgba(148, 163, 184, ${p.alpha * 0.7})`;
          ctx.lineWidth = 1.4;
          ctx.strokeRect(-p.r, -p.r, p.r * 2, p.r * 2);
          ctx.restore();
          break;

        case 'ghost':
        case 'dark':
          p.x += Math.sin(p.phase) * 0.7;
          p.y -= 0.35;
          if (p.y < -20) {
            p.y = h + 20;
            p.x = Math.random() * w;
          }
          const gGrad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.r * 3.2);
          gGrad.addColorStop(0, `rgba(192, 132, 252, ${p.alpha})`);
          gGrad.addColorStop(1, 'rgba(192, 132, 252, 0)');
          ctx.fillStyle = gGrad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
          ctx.fill();
          break;

        default: {
          // psychic, dragon, divine, lobby — 별빛·신비 입자
          p.x += p.vx * 0.45;
          p.y -= 0.28;
          if (p.y < -15) {
            p.y = h + 15;
            p.x = Math.random() * w;
          }
          const twinkle = 0.5 + 0.5 * Math.sin(this.time * 3 + p.phase);
          ctx.fillStyle = t.color;
          ctx.globalAlpha = p.alpha * twinkle;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.85, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
          break;
        }
      }
    }
  }

  drawEnvironmentAccents(ctx, w, h, t) {
    ctx.save();
    if (t.particleType === 'water') {
      // 동물의 숲 수족관처럼 천장에서 내려오는 물결 빛줄기
      for (let i = 0; i < 6; i++) {
        const bx = (w / 6) * i + Math.sin(this.time + i) * 45;
        const beam = ctx.createLinearGradient(bx, 0, bx + 80, h * 0.85);
        beam.addColorStop(0, 'rgba(125, 211, 252, 0.14)');
        beam.addColorStop(1, 'rgba(125, 211, 252, 0)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(bx - 30, 0);
        ctx.lineTo(bx + 60, 0);
        ctx.lineTo(bx + 150, h * 0.85);
        ctx.lineTo(bx + 10, h * 0.85);
        ctx.closePath();
        ctx.fill();
      }
    } else if (t.particleType === 'grass') {
      // 유리 온실 햇살 기둥
      const sun = ctx.createRadialGradient(w * 0.82, 0, 20, w * 0.82, 0, w * 0.65);
      sun.addColorStop(0, 'rgba(254, 249, 195, 0.2)');
      sun.addColorStop(1, 'rgba(74, 222, 128, 0)');
      ctx.fillStyle = sun;
      ctx.fillRect(0, 0, w, h);
    } else if (t.particleType === 'divine' || t.particleType === 'psychic' || t.particleType === 'dragon') {
      // 회전하는 신전/성운 오로라 링
      ctx.translate(w * 0.55, h * 0.45);
      ctx.rotate(this.time * 0.15);
      ctx.strokeStyle = t.particleType === 'divine'
        ? 'rgba(252, 211, 77, 0.16)'
        : 'rgba(192, 132, 252, 0.13)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(w, h) * 0.34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([12, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(w, h) * 0.44, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (t.particleType === 'electric' && Math.random() < 0.03) {
      // 간헐적 원거리 번개 섬광
      ctx.fillStyle = 'rgba(250, 204, 21, 0.08)';
      ctx.fillRect(0, 0, w, h);
    } else if (t.particleType === 'ice') {
      // 극지방 오로라 웨이브
      const aurora = ctx.createLinearGradient(0, 0, w, h * 0.4);
      aurora.addColorStop(0, 'rgba(45, 212, 191, 0.08)');
      aurora.addColorStop(0.5, 'rgba(103, 232, 249, 0.14)');
      aurora.addColorStop(1, 'rgba(129, 140, 248, 0.07)');
      ctx.fillStyle = aurora;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.25);
      for (let x = 0; x <= w; x += 60) {
        ctx.lineTo(x, h * 0.22 + Math.sin(x * 0.008 + this.time) * 35);
      }
      ctx.lineTo(w, 0);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
}
