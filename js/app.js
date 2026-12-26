// 포켓몬 자연사 박물관 메인 앱 컨트롤러
import { HALLS, POKEMON_LIST, TYPE_THEMES, getHallById, getPokemonByHall, getPokemonById } from '../data/pokemon-data.js';
import { MuseumBackground } from './museum-bg.js';
import { SkillFxEngine, soundSynth } from './skill-fx.js';
import { GazeTracker } from './gaze-tracker.js';
import { DocentController } from './docent.js';
import { StampTour } from './stamps.js';
import { ArCameraMode } from './ar-camera.js?v=3';

class PokemonMuseumApp {
  constructor() {
    this.view = 'lobby'; // 'lobby' | 'hall'
    this.currentHallId = 'kanto';
    this.currentPokemonId = 150;
    this.skillBannerTimer = null;

    // 1. 배경 캔버스
    this.bg = new MuseumBackground(document.getElementById('museum-bg-canvas'));

    // 2. 스킬 이펙트 엔진
    this.skillFx = new SkillFxEngine(document.getElementById('skill-fx-canvas'));

    // 3. 스탬프 투어
    this.stamps = new StampTour({
      onUpdate: (sum) => this.syncStampUI(sum),
      onToast: (msg) => this.showToast(msg)
    });

    // 4. 도슨트
    this.docent = new DocentController({
      bubbleEl: document.getElementById('docent-bubble'),
      factEl: document.getElementById('docent-fact'),
      skillInfoEl: document.getElementById('docent-skill-info'),
      ttsBtnEl: document.getElementById('docent-tts-btn'),
      quizBoxEl: document.getElementById('docent-quiz-box'),
      onQuizCorrect: (pokemon) => {
        this.stamps.markQuizCorrect(pokemon.id);
        soundSynth.playStampSound();
        this.triggerCurrentSkill('quiz');
      }
    });

    // 5. 이중 시선 감지기 (웹캠 + 호버)
    this.gaze = new GazeTracker({
      videoEl: document.getElementById('webcam-video'),
      statusEl: document.getElementById('webcam-status'),
      pipEl: document.getElementById('webcam-pip'),
      ringFillEl: document.getElementById('gaze-ring-fill'),
      ringTextEl: document.getElementById('gaze-ring-text'),
      stageEl: document.getElementById('viewer-stage'),
      onGazeComplete: (source) => {
        this.triggerCurrentSkill(source);
      }
    });

    // 6. 실시간 WebAR 카메라
    this.arCamera = new ArCameraMode({
      modalEl: document.getElementById('ar-modal'),
      videoEl: document.getElementById('ar-camera-video'),
      pokeImgEl: document.getElementById('ar-poke-img'),
      fxCanvasEl: document.getElementById('ar-fx-canvas'),
      scaleSliderEl: document.getElementById('ar-scale-slider'),
      titleEl: document.getElementById('ar-modal-title'),
      statusEl: document.getElementById('ar-status-text')
    });

    this.bindUI();
    this.renderHeaderHalls();
    this.renderLobbyHalls();
    this.syncStampUI(this.stamps.getSummary());

    // URL 해시(#kanto, #johto, #hoenn, #sinnoh) 지원 (팜플렛 QR 바로가기용)
    const hashHall = window.location.hash.replace('#', '');
    if (getHallById(hashHall)) {
      this.enterHall(hashHall);
    }
  }

  bindUI() {
    document.getElementById('brand-home-btn').addEventListener('click', () => this.showLobby());
    document.getElementById('start-tour-btn').addEventListener('click', () => this.enterHall('kanto'));

    // 웹캠 시선 감지 토글
    const gazeBtn = document.getElementById('toggle-gaze-btn');
    gazeBtn.addEventListener('click', async () => {
      const on = await this.gaze.toggleWebcam();
      gazeBtn.classList.toggle('active', on);
      gazeBtn.textContent = on ? '👁️ 시선 감지 ON' : '👁️ 웹캠 시선 감지';
    });

    document.getElementById('webcam-close-btn').addEventListener('click', () => {
      this.gaze.stopWebcam();
      gazeBtn.classList.remove('active');
      gazeBtn.textContent = '👁️ 웹캠 시선 감지';
    });

    // 스탬프북 모달
    const stampModal = document.getElementById('stamp-modal');
    const openStamps = () => {
      this.stamps.renderStampModal(document.getElementById('stamp-modal-body'));
      stampModal.classList.add('open');
    };
    document.getElementById('open-stamps-btn').addEventListener('click', openStamps);
    document.getElementById('lobby-stamps-btn').addEventListener('click', openStamps);
    document.getElementById('close-stamp-modal').addEventListener('click', () => {
      stampModal.classList.remove('open');
    });
    stampModal.addEventListener('click', (e) => {
      if (e.target === stampModal) stampModal.classList.remove('open');
    });

    // 스테이지 스킬 발동 버튼
    document.getElementById('trigger-skill-btn').addEventListener('click', () => {
      this.triggerCurrentSkill('button');
    });

    // 효과음 토글
    const soundBtn = document.getElementById('toggle-sound-btn');
    soundBtn.addEventListener('click', () => {
      soundSynth.enabled = !soundSynth.enabled;
      soundBtn.textContent = soundSynth.enabled ? '🔔 효과음 ON' : '🔕 효과음 OFF';
    });

    // 실시간 WebAR 카메라 열기/닫기/기능
    document.getElementById('open-ar-live-btn').addEventListener('click', () => {
      const poke = getPokemonById(this.currentPokemonId);
      if (poke) this.arCamera.open(poke);
    });
    document.getElementById('close-ar-modal').addEventListener('click', () => this.arCamera.close());
    document.getElementById('ar-flip-btn').addEventListener('click', () => this.arCamera.switchCamera());
    document.getElementById('ar-skill-btn').addEventListener('click', () => this.arCamera.triggerSkill());
    document.getElementById('ar-photo-btn').addEventListener('click', () => this.arCamera.capturePhoto());

    // 네이티브 모바일 AR (model-viewer activateAR)
    document.getElementById('open-ar-native-btn').addEventListener('click', () => {
      const mv = document.getElementById('pokemon-3d-viewer');
      if (mv && mv.canActivateAR) {
        mv.activateAR();
      } else {
        this.showToast('📱 모바일 AR 미지원 기기여서 실시간 카메라 AR 모드로 열어요!');
        const poke = getPokemonById(this.currentPokemonId);
        if (poke) this.arCamera.open(poke);
      }
    });

    // 3D 모델 로딩 실패 시 Pokémon HOME 3D 피규어 자동 폴백
    const mv = document.getElementById('pokemon-3d-viewer');
    const fallbackEl = document.getElementById('fallback-figure');
    mv.addEventListener('error', () => {
      mv.style.display = 'none';
      fallbackEl.classList.add('visible');
    });
    mv.addEventListener('load', () => {
      mv.style.display = 'block';
      fallbackEl.classList.remove('visible');
    });
  }

  renderHeaderHalls() {
    const nav = document.getElementById('hall-nav');
    nav.innerHTML = HALLS.map(
      (h) => `
      <button class="hall-tab" data-hall="${h.id}">
        <span>${h.badge}</span>
        <span>${h.name}</span>
        <span class="stamp-dot" id="nav-dot-${h.id}"></span>
      </button>
    `
    ).join('');

    nav.querySelectorAll('.hall-tab').forEach((btn) => {
      btn.addEventListener('click', () => this.enterHall(btn.dataset.hall));
    });
  }

  renderLobbyHalls() {
    const grid = document.getElementById('lobby-halls-grid');
    grid.innerHTML = HALLS.map((hall) => {
      const pokes = getPokemonByHall(hall.id);
      const prog = this.stamps.getHallProgress(hall.id);
      return `
        <article class="hall-card" data-hall="${hall.id}">
          <div class="hall-card-top">
            <span class="hall-num-pill">${hall.number} · 6마리</span>
            <span class="hall-stamp-status ${prog.stamped ? 'cleared' : ''}" id="lobby-status-${hall.id}">
              ${prog.stamped ? '🏅 스탬프 완료' : `${prog.seen}/${prog.total} 관람`}
            </span>
          </div>
          <h3>${hall.badge} ${hall.name}</h3>
          <div class="hall-sub">${hall.subtitle}</div>
          <p>${hall.ambientNote}</p>
          <div class="hall-preview-thumbs">
            ${pokes
              .map(
                (p) => `<img src="${p.homeArtUrl}" alt="${p.name}" loading="lazy" title="${p.name}" />`
              )
              .join('')}
          </div>
          <div class="hall-enter-bar">
            <span>전시관 입장하기</span>
            <span>→</span>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('.hall-card').forEach((card) => {
      card.addEventListener('click', () => this.enterHall(card.dataset.hall));
    });
  }

  showLobby() {
    this.view = 'lobby';
    this.docent.stopSpeech();
    this.gaze.setExhibitActive(false);
    this.bg.setType(null);
    document.getElementById('lobby-view').classList.remove('hidden');
    document.getElementById('exhibit-view').classList.add('hidden');
    document.querySelectorAll('.hall-tab').forEach((b) => b.classList.remove('active'));
    this.renderLobbyHalls();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  enterHall(hallId) {
    const hall = getHallById(hallId);
    if (!hall) return;
    this.view = 'hall';
    this.currentHallId = hallId;

    document.getElementById('lobby-view').classList.add('hidden');
    document.getElementById('exhibit-view').classList.remove('hidden');
    document.querySelectorAll('.hall-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.hall === hallId);
    });

    document.getElementById('sidebar-hall-num').textContent = `${hall.number} · 전설 전시실`;
    document.getElementById('sidebar-hall-name').textContent = `${hall.badge} ${hall.name}`;
    document.getElementById('sidebar-hall-sub').textContent = hall.subtitle;

    const pokes = getPokemonByHall(hallId);
    this.renderPokemonShelf(pokes);
    this.selectPokemon(pokes[0].id);
    this.gaze.setExhibitActive(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  renderPokemonShelf(pokes) {
    const shelf = document.getElementById('pokemon-shelf');
    const visited = this.stamps.getSummary().visitedIds;
    shelf.innerHTML = pokes
      .map((p) => {
        const t = TYPE_THEMES[p.types[0]] || TYPE_THEMES.psychic;
        const done = visited.includes(p.id);
        return `
          <button class="pokemon-item-btn ${p.id === this.currentPokemonId ? 'active' : ''}" data-id="${p.id}">
            <img class="pokemon-item-thumb" src="${p.homeArtUrl}" alt="${p.name}" loading="lazy" />
            <div class="pokemon-item-meta">
              <div class="pokemon-item-name">
                <span>${p.name}</span>
              </div>
              <div class="pokemon-item-sub">
                <span>${t.icon} ${t.ko}</span>
                <span>·</span>
                <span>${p.skill.name}</span>
              </div>
            </div>
            <span class="visited-check ${done ? 'done' : ''}" title="${done ? '관람 완료' : '미관람'}">
              ${done ? '✓' : '·'}
            </span>
          </button>
        `;
      })
      .join('');

    shelf.querySelectorAll('.pokemon-item-btn').forEach((btn) => {
      btn.addEventListener('click', () => this.selectPokemon(Number(btn.dataset.id)));
    });
  }

  selectPokemon(pokemonId) {
    const poke = getPokemonById(pokemonId);
    if (!poke) return;
    this.currentPokemonId = pokemonId;

    // 1. 포켓몬 주 타입에 따라 박물관 전체 배경 & 조명 실시간 전환!
    const primaryType = poke.types[0];
    const theme = TYPE_THEMES[primaryType] || TYPE_THEMES.psychic;
    this.bg.setType(primaryType);

    // 2. 상단 명판 정보 업데이트
    document.getElementById('stage-dex-no').textContent = `No.${String(poke.id).padStart(3, '0')}`;
    document.getElementById('stage-poke-name').textContent = poke.name;
    document.getElementById('stage-rarity').textContent = poke.rarity;
    document.getElementById('stage-room-env').textContent = `${theme.icon} ${theme.roomLabel}`;
    document.getElementById('pedestal-plaque').textContent = `${poke.name} · ${poke.enName} (${poke.category})`;
    document.getElementById('stage-specs').innerHTML = `
      <span>📏 키 ${poke.height}</span>
      <span>⚖️ 몸무게 ${poke.weight}</span>
      <span>✨ ${poke.category}</span>
    `;

    document.getElementById('stage-type-badges').innerHTML = poke.types
      .map((tk) => {
        const tt = TYPE_THEMES[tk] || TYPE_THEMES.normal;
        return `<span class="type-badge" style="background:${tt.color}">${tt.icon} ${tt.ko}</span>`;
      })
      .join('');

    document.getElementById('trigger-skill-btn').textContent = `⚡ ${poke.skill.name} 발동!`;

    // 3. 3D 모델(<model-viewer>) + 폴백 피규어 갱신
    const mv = document.getElementById('pokemon-3d-viewer');
    const fallbackEl = document.getElementById('fallback-figure');
    const fallbackImg = document.getElementById('fallback-img');
    fallbackImg.src = poke.homeArtUrl;
    fallbackImg.alt = poke.name;

    mv.style.display = 'block';
    fallbackEl.classList.remove('visible');
    mv.setAttribute('poster', poke.homeArtUrl);
    mv.setAttribute('alt', `${poke.name} 3D 전시 모델`);
    mv.setAttribute('src', poke.modelUrl);

    // 4. 도슨트 해설 & 미니 퀴즈 갱신
    this.docent.presentPokemon(poke);

    // 5. 스탬프 관람 기록 & 좌측 선반 UI 갱신
    this.stamps.markVisited(poke.id);
    this.renderPokemonShelf(getPokemonByHall(this.currentHallId));
    this.gaze.resetProgress();
  }

  triggerCurrentSkill(source = 'button') {
    const poke = getPokemonById(this.currentPokemonId);
    if (!poke) return;
    const theme = TYPE_THEMES[poke.skill.type] || TYPE_THEMES[poke.types[0]] || TYPE_THEMES.psychic;

    // 캔버스 시네마틱 스킬 FX + Web Audio 효과음
    this.skillFx.trigger(poke.skill.effect, theme.color, theme.accent);

    // 3D 모델 점프/발광 + 스테이지 흔들림
    const mv = document.getElementById('pokemon-3d-viewer');
    const fb = document.getElementById('fallback-figure');
    const stage = document.getElementById('viewer-stage');

    mv.classList.remove('skill-active');
    fb.classList.remove('skill-active');
    stage.classList.remove('shake');
    void stage.offsetWidth;
    mv.classList.add('skill-active');
    fb.classList.add('skill-active');
    stage.classList.add('shake');

    setTimeout(() => {
      mv.classList.remove('skill-active');
      fb.classList.remove('skill-active');
      stage.classList.remove('shake');
    }, 1500);

    // 스킬 배너 팝업
    const banner = document.getElementById('skill-banner');
    const sourceLabel = source === 'webcam'
      ? '👁️ 시선 감지 스킬 발동!'
      : source === 'hover'
        ? '🎯 응시 스킬 발동!'
        : source === 'quiz'
          ? '🎉 정답 축하 스킬!'
          : '⚡ 전설의 기술 발동!';
    banner.querySelector('.skill-kicker').textContent = sourceLabel;
    banner.querySelector('.skill-name-big').textContent = `${poke.name} — ${poke.skill.name}!`;
    banner.classList.add('show');
    if (this.skillBannerTimer) clearTimeout(this.skillBannerTimer);
    this.skillBannerTimer = setTimeout(() => banner.classList.remove('show'), 2100);

    this.stamps.markSkillSeen(poke.id);
  }

  syncStampUI(sum) {
    const countBtn = document.getElementById('stamp-count-label');
    if (countBtn) countBtn.textContent = `${sum.completedHalls.length}/${HALLS.length}`;

    HALLS.forEach((h) => {
      const done = sum.completedHalls.includes(h.id);
      const navDot = document.getElementById(`nav-dot-${h.id}`);
      if (navDot) navDot.textContent = done ? '🏅' : '';
    });
  }

  showToast(message) {
    const toast = document.getElementById('toast-banner');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.pokemonMuseum = new PokemonMuseumApp();
});
