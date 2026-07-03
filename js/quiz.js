/**
 * KlimaKompass München — Quiz Engine (i18n-aware)
 */

import { t } from './i18n.js?v=18';

const WEIGHTS = {
  F1: { aktiv: [0,0,1,2,3], kulturell: [0,0,1,2,2], nachhaltig: [0,0,1,2,2] },
  F2: { aktiv: [0,1,1,2,3], kulturell: [1,1,1,1,1], nachhaltig: [0,1,2,2,3] },
  F3: { aktiv: [0,0,1,2,3], kulturell: [3,2,1,0,0], nachhaltig: [1,1,1,1,1] },
  F4: { aktiv: [1,1,1,1,1], kulturell: [1,1,1,1,1], nachhaltig: [0,1,2,2,3] },
  F5: { aktiv: [1,1,1,2,2], kulturell: [2,2,1,1,1], nachhaltig: [1,1,1,2,2] },
  F6: { aktiv: [3,2,2,1,1], kulturell: [1,1,2,2,3], nachhaltig: [2,2,2,2,2] },
  F7: { aktiv: [3,2,1,1,0], kulturell: [1,1,1,2,3], nachhaltig: [2,2,1,1,0] },
};

// Questions resolved at render time via t()
const QUESTION_KEYS = ['F1','F2','F3','F4','F5','F6','F7'];

function getQuestions() {
  return QUESTION_KEYS.map(id => ({
    id,
    text:      t(`q.${id}`),
    labelLow:  t(`q.${id}.low`),
    labelHigh: t(`q.${id}.high`),
  }));
}

function getCategory(key) {
  const map = {
    aktiv:      { key:'aktiv',      emoji:'🏃', color:'#1565C0', label: t('cat.aktiv.label'), badge: t('cat.aktiv.badge'), desc: t('cat.aktiv.result'), acts: t('cat.aktiv.acts').split(',') },
    kulturell:  { key:'kulturell',  emoji:'🏛️', color:'#6A1B9A', label: t('cat.kult.label'),  badge: t('cat.kult.badge'),  desc: t('cat.kult.result'),  acts: t('cat.kult.acts').split(',')  },
    nachhaltig: { key:'nachhaltig', emoji:'🌱', color:'#2E7D32', label: t('cat.nach.label'),  badge: t('cat.nach.badge'),  desc: t('cat.nach.result'),  acts: t('cat.nach.acts').split(',')  },
  };
  return map[key];
}

export class Quiz {
  constructor(containerEl, onComplete) {
    this.container  = containerEl;
    this.onComplete = onComplete;
    this.answers    = {};
    this.currentIdx = 0;
    this._onResult  = false;

    // Re-render when language switches
    document.addEventListener('langchange', () => {
      if (this._onResult) this.showResult();
      else this.render();
    });

    this.render();
  }

  get total() { return QUESTION_KEYS.length; }

  render() {
    this._onResult = false;
    const questions = getQuestions();
    const q   = questions[this.currentIdx];
    const num = this.currentIdx + 1;
    const sel = this.answers[q.id];

    this.container.innerHTML = `
      <div class="quiz-progress">
        <div class="quiz-progress__bar" style="width:${(num - 1) / this.total * 100}%"></div>
      </div>

      <div class="quiz-header">
        <div class="quiz-step-label">${t('quiz.step', { n: num, total: this.total })}</div>
        <h2 class="quiz-header__title">${q.text}</h2>
      </div>

      <div class="quiz-body">
        <div class="quiz-scale">
          <div class="quiz-scale__poles">
            <span class="quiz-pole quiz-pole--low">${q.labelLow}</span>
            <span class="quiz-pole quiz-pole--high">${q.labelHigh}</span>
          </div>
          <div class="quiz-scale__dots" role="group" aria-label="1–5">
            ${[1,2,3,4,5].map(v => `
              <button class="quiz-dot-btn${sel === v ? ' selected' : ''}${sel !== undefined && v <= sel ? ' in-range' : ''}"
                data-value="${v}" aria-pressed="${sel === v}" aria-label="${v}">
                ${v}
              </button>`).join('')}
          </div>
        </div>
      </div>

      <div class="quiz-footer">
        <div class="quiz-footer__dots">
          ${QUESTION_KEYS.map((_, i) => {
            let cls = 'quiz-progress-dot';
            if (i < this.currentIdx) cls += ' done';
            if (i === this.currentIdx) cls += ' active';
            return `<span class="${cls}"></span>`;
          }).join('')}
        </div>
        <button class="btn-quiz-next" id="btn-next" ${sel === undefined ? 'disabled' : ''}>
          ${this.currentIdx < this.total - 1 ? t('quiz.next') : t('quiz.submit')}
        </button>
      </div>
    `;

    this.container.querySelectorAll('.quiz-dot-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = parseInt(btn.dataset.value, 10);
        this.answers[q.id] = val;
        this.container.querySelectorAll('.quiz-dot-btn').forEach(b => {
          const v = parseInt(b.dataset.value, 10);
          b.classList.toggle('selected', v === val);
          b.classList.toggle('in-range', v <= val);
          b.setAttribute('aria-pressed', v === val);
        });
        this.container.querySelector('#btn-next').disabled = false;
      });
    });

    this.container.querySelector('#btn-next')?.addEventListener('click', () => this.advance());
  }

  advance() {
    const q = getQuestions()[this.currentIdx];
    if (this.answers[q.id] === undefined) return;
    if (this.currentIdx < this.total - 1) {
      this.currentIdx++;
      this.render();
    } else {
      this.showResult();
    }
  }

  computeScores() {
    const s = { aktiv: 0, kulturell: 0, nachhaltig: 0 };
    for (const id of QUESTION_KEYS) {
      const val = this.answers[id];
      if (val === undefined) continue;
      const idx = val - 1;
      for (const cat of ['aktiv','kulturell','nachhaltig']) s[cat] += WEIGHTS[id][cat][idx];
    }
    return s;
  }

  showResult() {
    this._onResult = true;
    const scores  = this.computeScores();
    const total   = scores.aktiv + scores.kulturell + scores.nachhaltig;
    const winner  = Object.entries(scores).sort((a,b) => b[1]-a[1])[0][0];
    const cat     = getCategory(winner);
    const pct     = k => Math.round(scores[k] / total * 100);

    const catOrder = ['aktiv','kulturell','nachhaltig'];

    this.container.innerHTML = `
      <div class="quiz-result">
        <div class="quiz-result__icon">${cat.emoji}</div>
        <div class="quiz-result__badge" style="background:${cat.color}20;color:${cat.color}">${cat.badge}</div>
        <h2 class="quiz-result__title">${cat.label}</h2>
        <p class="quiz-result__desc">${cat.desc}</p>

        <div class="quiz-result__scores">
          ${catOrder.map(k => {
            const c = getCategory(k);
            const p = pct(k);
            return `
              <div class="score-bar">
                <div class="score-bar__label">
                  <span>${c.emoji} ${c.label}</span>
                  <span class="score-bar__pct">${p}%</span>
                </div>
                <div class="score-bar__track">
                  <div class="score-bar__fill ${k === winner ? 'winner' : ''}"
                       style="width:${p}%;background:${c.color}"></div>
                </div>
              </div>`;
          }).join('')}
        </div>

        <div class="quiz-result__activities">
          <div class="quiz-result__activities-title">${t('result.places.title')}</div>
          <div class="quiz-result__chips">
            ${cat.acts.map(a => `<span class="activity-chip" style="border-color:${cat.color};color:${cat.color}">${a.trim()}</span>`).join('')}
          </div>
        </div>

        ${winner === 'aktiv' ? `
        <div class="quiz-result__routes">
          <div class="quiz-result__activities-title">${t('result.routes.title')}</div>
          <div class="route-cards">
            <div class="route-card"><div class="route-card__icon">🏙️</div><div class="route-card__body">
              <div class="route-card__name">${t('route.1.name')}</div>
              <div class="route-card__meta">${t('route.1.meta')}</div>
            </div></div>
            <div class="route-card"><div class="route-card__icon">🌿</div><div class="route-card__body">
              <div class="route-card__name">${t('route.2.name')}</div>
              <div class="route-card__meta">${t('route.2.meta')}</div>
            </div></div>
            <div class="route-card"><div class="route-card__icon">🌲</div><div class="route-card__body">
              <div class="route-card__name">${t('route.3.name')}</div>
              <div class="route-card__meta">${t('route.3.meta')}</div>
            </div></div>
          </div>
        </div>` : ''}

        <button class="btn-show-map" id="btn-show-map" style="background:${cat.color}">
          ${t('result.btn.map')}
        </button>
        <button class="quiz-restart" id="btn-restart">${t('result.btn.restart')}</button>
      </div>
    `;

    this.container.querySelector('#btn-show-map').addEventListener('click', () => this.onComplete(winner));
    this.container.querySelector('#btn-restart').addEventListener('click', () => {
      this.answers = {}; this.currentIdx = 0; this.render();
    });
  }
}
