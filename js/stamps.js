// 전시관별 스탬프 투어 & 명예 포켓몬 박사 수료증 관리 모듈
import { HALLS, POKEMON_LIST, getPokemonByHall } from '../data/pokemon-data.js';
import { soundSynth } from './skill-fx.js';

const STORAGE_KEY = 'pokemon_museum_stamps_v1';

export class StampTour {
  constructor({ onUpdate, onToast }) {
    this.onUpdate = onUpdate;
    this.onToast = onToast;
    this.state = this.load();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          visitedIds: Array.isArray(parsed.visitedIds) ? parsed.visitedIds : [],
          skillIds: Array.isArray(parsed.skillIds) ? parsed.skillIds : [],
          quizIds: Array.isArray(parsed.quizIds) ? parsed.quizIds : [],
          visitorName: parsed.visitorName || '꼬마 포켓몬 박사'
        };
      }
    } catch {
      // ignore
    }
    return { visitedIds: [], skillIds: [], quizIds: [], visitorName: '꼬마 포켓몬 박사' };
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // ignore
    }
    if (this.onUpdate) this.onUpdate(this.getSummary());
  }

  markVisited(pokemonId) {
    if (!this.state.visitedIds.includes(pokemonId)) {
      const prevHalls = this.getCompletedHallIds();
      this.state.visitedIds.push(pokemonId);
      this.save();
      this.checkNewHallStamp(prevHalls);
    }
  }

  markSkillSeen(pokemonId) {
    const prevHalls = this.getCompletedHallIds();
    let changed = false;
    if (!this.state.visitedIds.includes(pokemonId)) {
      this.state.visitedIds.push(pokemonId);
      changed = true;
    }
    if (!this.state.skillIds.includes(pokemonId)) {
      this.state.skillIds.push(pokemonId);
      changed = true;
    }
    if (changed) {
      this.save();
      this.checkNewHallStamp(prevHalls);
    }
  }

  markQuizCorrect(pokemonId) {
    if (!this.state.quizIds.includes(pokemonId)) {
      this.state.quizIds.push(pokemonId);
      this.save();
    }
  }

  setVisitorName(name) {
    this.state.visitorName = name.trim() || '꼬마 포켓몬 박사';
    this.save();
  }

  // 각 관의 6마리 중 2마리 이상 관람하거나 스킬 발동하면 해당 관 스탬프 획득 (아이들 체험 친화 기준)
  isHallStamped(hallId) {
    const hallPokes = getPokemonByHall(hallId);
    const seenCount = hallPokes.filter((p) => this.state.visitedIds.includes(p.id)).length;
    return seenCount >= 2;
  }

  getHallProgress(hallId) {
    const hallPokes = getPokemonByHall(hallId);
    const seen = hallPokes.filter((p) => this.state.visitedIds.includes(p.id)).length;
    return { seen, total: hallPokes.length, stamped: seen >= 2 };
  }

  getCompletedHallIds() {
    return HALLS.filter((h) => this.isHallStamped(h.id)).map((h) => h.id);
  }

  checkNewHallStamp(prevHalls) {
    const nowHalls = this.getCompletedHallIds();
    const newly = nowHalls.filter((id) => !prevHalls.includes(id));
    if (newly.length > 0) {
      const hall = HALLS.find((h) => h.id === newly[0]);
      soundSynth.playStampSound();
      if (this.onToast && hall) {
        this.onToast(`🏅 쾅! [${hall.number} ${hall.name}] 스탬프를 획득했어요!`);
      }
      if (nowHalls.length === HALLS.length && this.onToast) {
        setTimeout(() => {
          this.onToast('👑 축하합니다! 4개 관 스탬프 완주! 스탬프북에서 수료증을 확인하세요!');
        }, 2600);
      }
    }
  }

  resetAll() {
    this.state = { visitedIds: [], skillIds: [], quizIds: [], visitorName: this.state.visitorName };
    this.save();
  }

  getSummary() {
    const completedHalls = this.getCompletedHallIds();
    return {
      visitedIds: this.state.visitedIds,
      skillIds: this.state.skillIds,
      quizIds: this.state.quizIds,
      visitorName: this.state.visitorName,
      totalPokemon: POKEMON_LIST.length,
      completedHalls,
      allCleared: completedHalls.length === HALLS.length
    };
  }

  renderStampModal(containerEl) {
    const sum = this.getSummary();
    const today = new Date();
    const dateStr = `${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일`;

    containerEl.innerHTML = `
      <div class="stamp-summary-bar">
        <div>
          <strong>🎫 나의 박물관 탐험 기록</strong>
          <div style="font-size:13px;color:#6c5949;margin-top:3px;">
            관람한 전설 포켓몬 <strong>${sum.visitedIds.length} / ${sum.totalPokemon}</strong>마리 ·
            스킬 체험 <strong>${sum.skillIds.length}</strong>회 ·
            퀴즈 정답 <strong>${sum.quizIds.length}</strong>개
          </div>
        </div>
        <div style="font-family:'Jua',sans-serif;font-size:18px;color:#2c6b49;">
          전시관 도장 ${sum.completedHalls.length} / ${HALLS.length}
        </div>
      </div>

      <p style="font-size:13px;color:#6c5949;margin-bottom:14px;">
        💡 <strong>도장 받는 방법:</strong> 각 전시관에서 포켓몬을 <strong>2마리 이상</strong> 관람하고 해설을 들으면 그 관의 마스터 도장이 자동으로 쾅! 찍힙니다.
      </p>

      <div class="stamp-halls-grid">
        ${HALLS.map((hall) => {
          const prog = this.getHallProgress(hall.id);
          return `
            <div class="stamp-slot ${prog.stamped ? 'stamped' : ''}" style="--stamp-color:${hall.stampColor}">
              <div class="stamp-circle">
                <span class="stamp-emoji">${prog.stamped ? hall.badge : '⬜'}</span>
                <strong>${prog.stamped ? '인증 완료!' : `${prog.seen}/2 관람`}</strong>
              </div>
              <h4>${hall.number} ${hall.name}</h4>
              <small>${prog.seen}/${prog.total}마리 관람</small>
            </div>
          `;
        }).join('')}
      </div>

      <div class="certificate-box" id="certificate-print-area">
        <div style="font-size:13px;font-weight:800;color:#8a6220;letter-spacing:0.12em;">
          POKÉMON NATURAL HISTORY MUSEUM
        </div>
        <h3>🏆 명예 포켓몬 박사 수료증</h3>
        <p style="font-size:14px;color:#5a4636;margin:10px 0 14px;">
          ${sum.allCleared
            ? '축하합니다! 4개 전시관의 전설 포켓몬 탐험을 모두 완주하였습니다!'
            : '4개 전시관 도장을 모두 모으면 공식 박사 수료증이 완성됩니다! (이름을 미리 입력해 볼 수 있어요)'}
        </p>
        <div style="margin:12px 0;">
          <input
            type="text"
            class="cert-name-input"
            id="cert-name-input"
            value="${sum.visitorName.replace(/"/g, '&quot;')}"
            maxlength="16"
            aria-label="탐험가 이름"
          />
          <span style="font-family:'Jua',sans-serif;font-size:20px;color:#4b3322;"> 어린이</span>
        </div>
        <p style="font-size:13.5px;color:#5a4636;line-height:1.7;max-width:520px;margin:10px auto;">
          위 탐험가는 포켓몬 자연사 박물관의 관동·성도·호연·신오 4개 전시관을 성실히 탐험하고,
          전설 포켓몬의 생태와 신비한 기술을 배웠기에 이 수료증을 수여합니다.
        </p>
        <div style="margin-top:16px;display:flex;align-items:center;justify-content:center;gap:18px;font-size:13px;color:#6c5949;">
          <span>발급일: ${dateStr}</span>
          <span>·</span>
          <strong style="color:#4b3322;">🦉 부엉 도슨트 관장 인</strong>
        </div>
      </div>

      <div style="margin-top:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <button class="pill-btn" id="reset-stamps-btn" style="background:#fee2e2;color:#991b1b;border-color:#fca5a5;">
          🔄 스탬프 기록 초기화
        </button>
        <button class="cta-primary" id="print-cert-btn" style="font-size:15px;padding:10px 20px;">
          🖨️ 수료증 인쇄하기
        </button>
      </div>
    `;

    const nameInput = containerEl.querySelector('#cert-name-input');
    if (nameInput) {
      nameInput.addEventListener('input', (e) => {
        this.setVisitorName(e.target.value);
      });
    }

    const resetBtn = containerEl.querySelector('#reset-stamps-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm('스탬프 투어 기록을 처음부터 다시 시작할까요?')) {
          this.resetAll();
          this.renderStampModal(containerEl);
        }
      });
    }

    const printBtn = containerEl.querySelector('#print-cert-btn');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        window.print();
      });
    }
  }
}
