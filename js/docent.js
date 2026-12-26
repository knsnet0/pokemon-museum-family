// 부엉 관장 도슨트 해설 + 한국어 음성(TTS) + 미니 퀴즈 모듈

export class DocentController {
  constructor({ bubbleEl, factEl, skillInfoEl, ttsBtnEl, quizBoxEl, onQuizCorrect }) {
    this.bubbleEl = bubbleEl;
    this.factEl = factEl;
    this.skillInfoEl = skillInfoEl;
    this.ttsBtnEl = ttsBtnEl;
    this.quizBoxEl = quizBoxEl;
    this.onQuizCorrect = onQuizCorrect;

    this.currentPokemon = null;
    this.typingTimer = null;
    this.isSpeaking = false;

    if (this.ttsBtnEl) {
      this.ttsBtnEl.addEventListener('click', () => this.toggleSpeech());
    }
  }

  presentPokemon(pokemon) {
    this.currentPokemon = pokemon;
    this.stopSpeech();
    this.typeText(pokemon.docentScript);

    if (this.factEl) {
      this.factEl.innerHTML = `<strong>🦉 관장님의 비밀 수첩:</strong> ${pokemon.funFact}`;
    }
    if (this.skillInfoEl) {
      this.skillInfoEl.innerHTML = `<strong>⚡ 대표 스킬 — ${pokemon.skill.name}:</strong> ${pokemon.skill.desc}`;
    }
    this.renderQuiz(pokemon);
  }

  typeText(fullText) {
    if (this.typingTimer) clearInterval(this.typingTimer);
    if (!this.bubbleEl) return;
    this.bubbleEl.textContent = '';
    let idx = 0;
    this.typingTimer = setInterval(() => {
      idx += 2;
      this.bubbleEl.textContent = fullText.slice(0, idx);
      if (idx >= fullText.length) {
        clearInterval(this.typingTimer);
        this.typingTimer = null;
      }
    }, 18);
  }

  toggleSpeech() {
    if (this.isSpeaking) {
      this.stopSpeech();
    } else if (this.currentPokemon) {
      const full = `${this.currentPokemon.name}. ${this.currentPokemon.docentScript} ${this.currentPokemon.funFact}`;
      this.speak(full);
    }
  }

  speak(text) {
    if (!('speechSynthesis' in window)) {
      alert('이 브라우저는 음성 해설 기능을 지원하지 않아요.');
      return;
    }
    this.stopSpeech();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ko-KR';
    utter.rate = 1.02;
    utter.pitch = 1.08;

    const voices = window.speechSynthesis.getVoices();
    const koVoice = voices.find((v) => v.lang.startsWith('ko'));
    if (koVoice) utter.voice = koVoice;

    utter.onstart = () => {
      this.isSpeaking = true;
      this.updateTtsBtn();
    };
    utter.onend = () => {
      this.isSpeaking = false;
      this.updateTtsBtn();
    };
    utter.onerror = () => {
      this.isSpeaking = false;
      this.updateTtsBtn();
    };
    window.speechSynthesis.speak(utter);
  }

  stopSpeech() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking = false;
    this.updateTtsBtn();
  }

  updateTtsBtn() {
    if (!this.ttsBtnEl) return;
    if (this.isSpeaking) {
      this.ttsBtnEl.classList.add('speaking');
      this.ttsBtnEl.textContent = '⏹️ 해설 멈추기';
    } else {
      this.ttsBtnEl.classList.remove('speaking');
      this.ttsBtnEl.textContent = '🔊 도슨트 음성 듣기';
    }
  }

  renderQuiz(pokemon) {
    if (!this.quizBoxEl || !pokemon.quiz) return;
    const { q, options, answer } = pokemon.quiz;
    this.quizBoxEl.innerHTML = `
      <h4>🧩 도슨트 미니 퀴즈</h4>
      <div class="quiz-question">${q}</div>
      <div class="quiz-options">
        ${options
          .map(
            (opt, idx) =>
              `<button class="quiz-opt-btn" data-idx="${idx}">${idx + 1}. ${opt}</button>`
          )
          .join('')}
      </div>
      <div class="quiz-feedback" id="quiz-feedback"></div>
    `;

    const feedbackEl = this.quizBoxEl.querySelector('#quiz-feedback');
    const btns = this.quizBoxEl.querySelectorAll('.quiz-opt-btn');

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = Number(btn.dataset.idx);
        btns.forEach((b) => (b.disabled = true));
        if (chosen === answer) {
          btn.classList.add('correct');
          feedbackEl.style.color = '#15803d';
          feedbackEl.textContent = '🎉 정답이에요! 호호, 정말 훌륭한 포켓몬 박사님이네요!';
          if (this.onQuizCorrect) this.onQuizCorrect(pokemon);
        } else {
          btn.classList.add('wrong');
          btns[answer].classList.add('correct');
          feedbackEl.style.color = '#b91c1c';
          feedbackEl.textContent = '아쉬워요! 초록색 보기가 정답이랍니다. 다시 기억해 둬요!';
        }
      });
    });
  }
}
