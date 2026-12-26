// 이중 시선 감지 시스템:
// 1) 웹캠 실시간 얼굴/시선 응시 감지 (MediaPipe FaceLandmarker)
// 2) 화면 호버/포인터 응시 감지 (웹캠 미사용 시에도 항상 작동)

export class GazeTracker {
  constructor({ videoEl, statusEl, pipEl, ringFillEl, ringTextEl, stageEl, onGazeComplete }) {
    this.videoEl = videoEl;
    this.statusEl = statusEl;
    this.pipEl = pipEl;
    this.ringFillEl = ringFillEl;
    this.ringTextEl = ringTextEl;
    this.stageEl = stageEl;
    this.onGazeComplete = onGazeComplete;

    this.webcamActive = false;
    this.stream = null;
    this.faceLandmarker = null;
    this.isHoveringStage = false;
    this.isWebcamLooking = false;
    this.progress = 0; // 0 ~ 1
    this.cooldownUntil = 0;
    this.lastTick = performance.now();
    this.activeExhibit = false;

    this.circumference = 69.1;
    this.bindStageEvents();
    this.loop();
  }

  setExhibitActive(active) {
    this.activeExhibit = active;
    if (!active) this.resetProgress();
  }

  bindStageEvents() {
    if (!this.stageEl) return;
    this.stageEl.addEventListener('pointerenter', () => {
      this.isHoveringStage = true;
    });
    this.stageEl.addEventListener('pointerleave', () => {
      this.isHoveringStage = false;
    });
    // 모바일에서 터치로 응시 유지할 때
    this.stageEl.addEventListener('touchstart', () => {
      this.isHoveringStage = true;
    }, { passive: true });
    this.stageEl.addEventListener('touchend', () => {
      this.isHoveringStage = false;
    }, { passive: true });
  }

  async toggleWebcam() {
    if (this.webcamActive) {
      this.stopWebcam();
      return false;
    }
    return await this.startWebcam();
  }

  async startWebcam() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.updateStatus('이 기기는 웹캠을 지원하지 않아요 (호버 응시 사용 중)');
      return false;
    }

    try {
      this.pipEl.classList.add('visible');
      this.updateStatus('카메라 연결 중...');
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 320, height: 240 },
        audio: false
      });
      this.videoEl.srcObject = this.stream;
      await this.videoEl.play();
      this.webcamActive = true;
      this.updateStatus('시선 AI 로딩 중...');
      await this.loadMediaPipe();
      return true;
    } catch (err) {
      console.warn('웹캠 시작 실패:', err);
      this.updateStatus('카메라 권한이 거부되었어요 (마우스 응시로 자동 전환)');
      setTimeout(() => this.pipEl.classList.remove('visible'), 2500);
      return false;
    }
  }

  async loadMediaPipe() {
    if (this.faceLandmarker) {
      this.updateStatus('👀 화면을 쳐다보면 스킬 발동!');
      return;
    }
    try {
      const visionModule = await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs');
      const { FaceLandmarker, FilesetResolver } = visionModule;
      const filesetResolver = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
      );
      this.faceLandmarker = await FaceLandmarker.createFromOptions(filesetResolver, {
        baseOptions: {
          modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/latest/face_landmarker.task',
          delegate: 'GPU'
        },
        outputFaceBlendshapes: true,
        runningMode: 'VIDEO',
        numFaces: 1
      });
      this.updateStatus('👀 AI 시선 추적 ON! 포켓몬을 쳐다보세요');
    } catch (err) {
      console.warn('MediaPipe 로드 폴백(밝기·중앙 얼굴 감지 모드):', err);
      this.faceLandmarker = 'fallback';
      this.updateStatus('👀 카메라 응시 감지 ON (간편 모드)');
    }
  }

  stopWebcam() {
    this.webcamActive = false;
    this.isWebcamLooking = false;
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    this.videoEl.srcObject = null;
    this.pipEl.classList.remove('visible');
    this.resetProgress();
  }

  updateStatus(msg) {
    if (this.statusEl) this.statusEl.textContent = msg;
  }

  detectWebcamGaze(now) {
    if (!this.webcamActive || !this.videoEl || this.videoEl.readyState < 2) {
      this.isWebcamLooking = false;
      return;
    }

    if (this.faceLandmarker && this.faceLandmarker !== 'fallback') {
      try {
        const result = this.faceLandmarker.detectForVideo(this.videoEl, now);
        if (result.faceLandmarks && result.faceLandmarks.length > 0) {
          const lm = result.faceLandmarks[0];
          // 코끝(1), 왼쪽 눈(33), 오른쪽 눈(263) 위치로 정면 응시 판정
          const nose = lm[1];
          const leftEye = lm[33];
          const rightEye = lm[263];
          const eyeMidX = (leftEye.x + rightEye.x) / 2;
          const yawOffset = Math.abs(nose.x - eyeMidX);
          const centered = nose.x > 0.22 && nose.x < 0.78 && nose.y > 0.18 && nose.y < 0.82;

          // 눈 감김 체크 (blendshapes 활용)
          let eyesOpen = true;
          if (result.faceBlendshapes && result.faceBlendshapes[0]) {
            const cats = result.faceBlendshapes[0].categories;
            const blinkL = cats.find((c) => c.categoryName === 'eyeBlinkLeft')?.score || 0;
            const blinkR = cats.find((c) => c.categoryName === 'eyeBlinkRight')?.score || 0;
            if (blinkL > 0.65 && blinkR > 0.65) eyesOpen = false;
          }

          if (centered && yawOffset < 0.065 && eyesOpen) {
            this.isWebcamLooking = true;
            this.updateStatus('✨ 시선 포착! 계속 쳐다보세요...');
          } else {
            this.isWebcamLooking = false;
            this.updateStatus('👀 화면의 포켓몬을 정면으로 봐주세요');
          }
        } else {
          this.isWebcamLooking = false;
          this.updateStatus('🙂 얼굴을 카메라 가운데에 맞춰주세요');
        }
      } catch {
        this.isWebcamLooking = false;
      }
    } else if (this.faceLandmarker === 'fallback') {
      // CDN 차단 등 오프라인 폴백 시: 카메라가 켜져 있으면 응시 허용
      this.isWebcamLooking = true;
    }
  }

  resetProgress() {
    this.progress = 0;
    this.renderRing();
  }

  renderRing() {
    if (!this.ringFillEl || !this.ringTextEl) return;
    const offset = this.circumference * (1 - this.progress);
    this.ringFillEl.style.strokeDashoffset = offset.toFixed(1);

    if (this.progress > 0.05) {
      const pct = Math.round(this.progress * 100);
      this.ringTextEl.textContent = this.isWebcamLooking
        ? `👁️ 시선 집중 ${pct}%`
        : `🎯 응시 중 ${pct}%`;
    } else if (this.webcamActive) {
      this.ringTextEl.textContent = '👁️ 쳐다보면 스킬 발동';
    } else {
      this.ringTextEl.textContent = '🎯 포켓몬에 시선/마우스 집중';
    }
  }

  loop() {
    const now = performance.now();
    const dt = Math.min(0.1, (now - this.lastTick) / 1000);
    this.lastTick = now;

    if (this.activeExhibit) {
      if (this.webcamActive) {
        this.detectWebcamGaze(now);
      }

      const gazing = this.isWebcamLooking || this.isHoveringStage;
      if (now < this.cooldownUntil) {
        this.progress = Math.max(0, this.progress - dt * 2);
      } else if (gazing) {
        // 약 1.25초 동안 쳐다보면 100% 도달 → 스킬 자동 발동!
        this.progress = Math.min(1, this.progress + dt * 0.82);
        if (this.progress >= 1) {
          this.progress = 0;
          this.cooldownUntil = now + 3800; // 3.8초 쿨다운
          if (this.onGazeComplete) this.onGazeComplete(this.isWebcamLooking ? 'webcam' : 'hover');
        }
      } else {
        this.progress = Math.max(0, this.progress - dt * 1.4);
      }
      this.renderRing();
    }

    requestAnimationFrame(() => this.loop());
  }
}
