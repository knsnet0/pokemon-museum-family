// 실시간 WebAR 카메라 모드 (카메라 배경 위에 포켓몬 + 스킬 이펙트 + 기념사진 촬영)
import { SkillFxEngine } from './skill-fx.js';
import { TYPE_THEMES } from '../data/pokemon-data.js';

export class ArCameraMode {
  constructor({ modalEl, videoEl, pokeImgEl, fxCanvasEl, scaleSliderEl, titleEl, statusEl }) {
    this.modalEl = modalEl;
    this.videoEl = videoEl;
    this.pokeImgEl = pokeImgEl;
    this.fxCanvasEl = fxCanvasEl;
    this.scaleSliderEl = scaleSliderEl;
    this.titleEl = titleEl;
    this.statusEl = statusEl;

    this.stream = null;
    this.pokemon = null;
    this.scale = 1;
    this.offsetX = 0;
    this.offsetY = 0;
    this.facingMode = 'environment'; // 'environment'(후면) | 'user'(전면 셀카)
    this.fxEngine = new SkillFxEngine(fxCanvasEl);

    this.bindControls();
  }

  bindControls() {
    if (this.scaleSliderEl) {
      this.scaleSliderEl.addEventListener('input', (e) => {
        this.setScale(Number(e.target.value));
      });
    }

    // 한 손가락·마우스 드래그로 위치 이동, 두 손가락 벌리기·마우스 휠로 크기 조절
    const stage = this.pokeImgEl && this.pokeImgEl.closest('.ar-stage');
    if (!stage) return;
    const points = new Map();
    let pinch = null;
    const gap = () => {
      const [p, q] = [...points.values()];
      return Math.max(1, Math.hypot(p.x - q.x, p.y - q.y));
    };
    stage.addEventListener('pointerdown', (e) => {
      if (points.size >= 2) return;
      points.set(e.pointerId, { x: e.clientX, y: e.clientY, move: e.target === this.pokeImgEl });
      try { stage.setPointerCapture(e.pointerId); } catch { /* 이미 끝난 터치 */ }
      if (points.size === 2) pinch = { gap: gap(), scale: this.scale };
    });
    stage.addEventListener('pointermove', (e) => {
      const p = points.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x;
      const dy = e.clientY - p.y;
      p.x = e.clientX;
      p.y = e.clientY;
      if (pinch) {
        this.setScale(pinch.scale * (gap() / pinch.gap));
      } else if (p.move) {
        this.offsetX += dx;
        this.offsetY += dy;
        this.applyTransform();
      }
    });
    const release = (e) => {
      points.delete(e.pointerId);
      pinch = null;
    };
    stage.addEventListener('pointerup', release);
    stage.addEventListener('pointercancel', release);
    stage.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.setScale(this.scale * Math.exp(-e.deltaY * 0.0015));
    }, { passive: false });
  }

  setScale(value) {
    const s = this.scaleSliderEl;
    const min = s ? Number(s.min) : 0.3;
    const max = s ? Number(s.max) : 2.5;
    this.scale = Math.min(max, Math.max(min, value));
    if (s) s.value = String(this.scale);
    this.applyTransform();
  }

  applyTransform() {
    if (!this.pokeImgEl) return;
    // transform 은 둥실 애니메이션(floatFigure)이 쓰므로, 겹치지 않는 translate·scale 속성을 쓴다
    this.pokeImgEl.style.translate = `${this.offsetX}px ${this.offsetY}px`;
    this.pokeImgEl.style.scale = String(this.scale);
  }

  async open(pokemon) {
    this.pokemon = pokemon;
    this.scale = 1;
    this.offsetX = 0;
    this.offsetY = 0;
    if (this.scaleSliderEl) this.scaleSliderEl.value = '1';
    this.applyTransform();

    if (this.titleEl) {
      this.titleEl.textContent = `📸 실시간 AR 소환 — ${pokemon.name}`;
    }
    if (this.pokeImgEl) {
      this.pokeImgEl.crossOrigin = 'anonymous';
      this.pokeImgEl.src = pokemon.homeArtUrl;
    }

    this.modalEl.classList.add('open');
    this.fxEngine.resize();
    await this.startCameraStream();
  }

  async switchCamera() {
    this.facingMode = this.facingMode === 'environment' ? 'user' : 'environment';
    await this.startCameraStream();
  }

  async startCameraStream() {
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }

    if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
      this.statusEl.textContent = '⚠️ 카메라 AR은 보안 주소(https://)에서만 작동해요! HTTPS QR로 접속해 주세요.';
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.statusEl.textContent = '이 브라우저에서는 카메라 접근을 지원하지 않아 가상 AR 배경으로 표시 중이에요.';
      return;
    }

    this.statusEl.textContent = this.facingMode === 'environment'
      ? '후면 카메라를 연결하고 있어요...'
      : '전면(셀카) 카메라를 연결하고 있어요...';

    const attempts = [
      { video: { facingMode: { ideal: this.facingMode }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false },
      { video: { facingMode: this.facingMode }, audio: false },
      { video: true, audio: false }
    ];

    let lastErr = null;
    for (const constraints of attempts) {
      try {
        this.stream = await navigator.mediaDevices.getUserMedia(constraints);
        break;
      } catch (err) {
        lastErr = err;
      }
    }

    if (this.stream) {
      this.videoEl.srcObject = this.stream;
      this.videoEl.style.transform = this.facingMode === 'user' ? 'scaleX(-1)' : 'none';
      try {
        await this.videoEl.play();
      } catch {
        // iOS autoplay fallback
      }
      this.statusEl.textContent = '📸 카메라 연결 완료! 포켓몬을 드래그해 배치하고 스킬·사진 촬영을 해보세요!';
    } else {
      console.warn('AR 카메라 연결 실패:', lastErr);
      this.statusEl.textContent = '카메라 권한이 거부되었거나 사용 중인 앱이 있어요. 브라우저 설정에서 카메라를 허용해 주세요.';
    }
  }

  triggerSkill() {
    if (!this.pokemon) return;
    const theme = TYPE_THEMES[this.pokemon.types[0]] || TYPE_THEMES.psychic;
    this.fxEngine.trigger(this.pokemon.skill.effect, theme.color, theme.accent);
  }

  capturePhoto() {
    if (!this.pokemon) return;
    const canvas = document.createElement('canvas');
    const w = 1280;
    const h = 800;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    // 1. 카메라 프레임 또는 가상 배경
    if (this.videoEl && this.videoEl.readyState >= 2) {
      ctx.drawImage(this.videoEl, 0, 0, w, h);
    } else {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#1e293b');
      grad.addColorStop(1, '#312e81');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    // 2. 포켓몬 합성
    if (this.pokeImgEl && this.pokeImgEl.complete) {
      try {
        // 화면에서 맞춘 크기·위치 그대로 사진에 담는다
        const k = w / this.fxCanvasEl.clientWidth;
        const pw = this.pokeImgEl.offsetWidth * this.scale * k;
        const ph = this.pokeImgEl.offsetHeight * this.scale * k;
        ctx.drawImage(this.pokeImgEl, w / 2 - pw / 2 + this.offsetX * k, h / 2 - ph / 2 + this.offsetY * k, pw, ph);
      } catch (e) {
        console.warn('CORS 이미지 합성 건너뜀:', e);
      }
    }

    // 3. 박물관 기념 워터마크 프레임
    ctx.fillStyle = 'rgba(34, 23, 15, 0.78)';
    ctx.fillRect(0, h - 78, w, 78);
    ctx.fillStyle = '#f4d37e';
    ctx.font = 'bold 28px "Jua", sans-serif';
    ctx.fillText(`🏛️ 포켓몬 자연사 박물관 AR 기념사진 — ${this.pokemon.name} (${this.pokemon.skill.name})`, 32, h - 30);

    try {
      const link = document.createElement('a');
      link.download = `포켓몬박물관_AR_${this.pokemon.name}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch {
      alert('보안 정책으로 이미지 저장이 제한되었어요. 화면 캡처를 이용해 주세요!');
    }
  }

  close() {
    this.modalEl.classList.remove('open');
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    if (this.videoEl) this.videoEl.srcObject = null;
  }
}
