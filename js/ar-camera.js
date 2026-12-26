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
        this.scale = Number(e.target.value);
        this.applyTransform();
      });
    }

    // 드래그로 포켓몬 AR 위치 이동
    let dragging = false;
    let startX = 0;
    let startY = 0;
    if (this.pokeImgEl) {
      this.pokeImgEl.addEventListener('pointerdown', (e) => {
        dragging = true;
        startX = e.clientX - this.offsetX;
        startY = e.clientY - this.offsetY;
        this.pokeImgEl.setPointerCapture(e.pointerId);
      });
      this.pokeImgEl.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        this.offsetX = e.clientX - startX;
        this.offsetY = e.clientY - startY;
        this.applyTransform();
      });
      this.pokeImgEl.addEventListener('pointerup', () => {
        dragging = false;
      });
    }
  }

  applyTransform() {
    if (!this.pokeImgEl) return;
    this.pokeImgEl.style.transform = `translate(${this.offsetX}px, ${this.offsetY}px) scale(${this.scale})`;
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
        const size = 340 * this.scale;
        const x = w / 2 - size / 2 + this.offsetX * 1.4;
        const y = h / 2 - size / 2 + this.offsetY * 1.4;
        ctx.drawImage(this.pokeImgEl, x, y, size, size);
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
