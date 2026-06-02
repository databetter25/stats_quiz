import QUESTIONS from './questions.js';

/* =====================================================
   Constants & Storage key
   ===================================================== */
const STORAGE_KEY = 'stats-quiz-scores';
const CAT_NAMES   = { CAT_A: '확률', CAT_B: '통계적 추론', CAT_C: '회귀분석' };

/* =====================================================
   State
   ===================================================== */
const state = {
  nickname:         '',
  selectedCategory: null,
  questions:        [],
  currentIndex:     0,
  answers:          [],   // { questionId, selectedIndex, isCorrect }
  score:            0,
  answered:         false,
  lastSaveTs:       null,
  wrongData:        [],   // lazy review: populated in renderWrongReview, built on first open
};

/* =====================================================
   DOM helpers
   ===================================================== */
const $ = id => document.getElementById(id);

function switchScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
}

/* =====================================================
   KaTeX helper
   ===================================================== */
function renderKaTeX(el) {
  if (!window.renderMathInElement) return;
  window.renderMathInElement(el, {
    delimiters: [
      { left: '$$', right: '$$', display: true  },
      { left: '$',  right: '$',  display: false },
    ],
    throwOnError: false,
  });
}

/* =====================================================
   Validation
   ===================================================== */
function nicknameError(val) {
  if (!val || val.length < 2) return '닉네임은 최소 2자 이상이어야 합니다.';
  if (val.length > 12)        return '닉네임은 최대 12자까지 입력할 수 있습니다.';
  if (/\s/.test(val))         return '공백은 사용할 수 없습니다.';
  return '';
}

function refreshStartBtn() {
  const ok = nicknameError($('nickname-input').value.trim()) === ''
          && state.selectedCategory !== null;
  $('start-btn').disabled = !ok;
}

/* =====================================================
   1. initGame — 시작 버튼
   ===================================================== */
function initGame() {
  const nick = $('nickname-input').value.trim();
  const err  = nicknameError(nick);
  if (err) { $('nickname-error').textContent = err; return; }
  if (!state.selectedCategory) return;

  state.nickname     = nick;
  state.currentIndex = 0;
  state.answers      = [];
  state.score        = 0;
  state.answered     = false;
  state.questions    = state.selectedCategory === 'ALL'
    ? [...QUESTIONS]
    : QUESTIONS.filter(q => q.category === state.selectedCategory);

  switchScreen('screen-quiz');
  renderQuestion(0);
}

/* =====================================================
   2. renderQuestion — 문제 렌더링
   ===================================================== */
function renderQuestion(index) {
  const q     = state.questions[index];
  const total = state.questions.length;

  state.answered = false;

  // Progress bar
  $('progress-bar').style.width = `${(index / total) * 100}%`;
  $('q-counter').textContent    = `${index + 1} / ${total}`;
  $('q-score').textContent      = `점수: ${state.score}`;

  // Category badge
  const badge   = $('q-cat-badge');
  badge.textContent = q.category;
  badge.className   = `cat-badge badge-${q.category.replace('CAT_', '')}`;

  // Difficulty tag
  const diff    = $('q-diff-tag');
  diff.textContent = { easy: 'EASY', medium: 'MEDIUM', hard: 'HARD' }[q.difficulty];
  diff.className   = `diff-tag diff-${q.difficulty}`;

  // Question text (textContent → KaTeX picks up $...$)
  $('q-text').textContent = q.question;

  // Option buttons
  const optCon = $('q-options');
  optCon.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn    = document.createElement('button');
    btn.className = 'opt-btn';

    const letter       = document.createElement('span');
    letter.className   = 'opt-letter';
    letter.textContent = String.fromCharCode(65 + i);  // A B C D

    const text         = document.createElement('span');
    text.className     = 'opt-text';
    text.textContent   = opt;

    btn.append(letter, text);
    btn.addEventListener('click', () => selectOption(i));
    optCon.appendChild(btn);
  });

  // Reset explanation panel & next button
  $('exp-panel').classList.remove('open');
  $('next-btn').classList.remove('show');

  renderKaTeX($('q-card'));
}

/* =====================================================
   3. selectOption — 보기 선택 처리
   ===================================================== */
function selectOption(selectedIndex) {
  if (state.answered) return;
  state.answered = true;

  const q         = state.questions[state.currentIndex];
  const isCorrect = selectedIndex === q.answer_index;

  state.answers.push({ questionId: q.id, selectedIndex, isCorrect });
  if (isCorrect) state.score++;

  $('q-score').textContent = `점수: ${state.score}`;

  // Progress to 100% on last question
  if (state.currentIndex === state.questions.length - 1) {
    $('progress-bar').style.width = '100%';
  }

  // Apply button states
  $('q-options').querySelectorAll('.opt-btn').forEach((btn, i) => {
    btn.disabled = true;
    const letter = btn.querySelector('.opt-letter');
    if (i === q.answer_index) {
      btn.classList.add('correct');
      letter.textContent = '✓';
    } else if (i === selectedIndex) {
      btn.classList.add('incorrect');
      letter.textContent = '✗';
    }
  });

  // Explanation panel
  $('exp-text').textContent = q.explanation;
  $('exp-panel').classList.add('open');
  renderKaTeX($('exp-panel'));

  // Next button label
  const isLast = state.currentIndex === state.questions.length - 1;
  $('next-label').textContent = isLast ? '결과 보기 →' : '다음 문제 →';
  $('next-btn').classList.add('show');
}

/* =====================================================
   4. nextQuestion — 다음 문제 또는 결과 화면
   ===================================================== */
function nextQuestion() {
  state.currentIndex++;
  if (state.currentIndex >= state.questions.length) {
    showResult();
    switchScreen('screen-result');
  } else {
    renderQuestion(state.currentIndex);
  }
}

/* =====================================================
   5. showResult — 결과 화면 렌더링
   ===================================================== */
function showResult() {
  const total = state.questions.length;
  const pct   = Math.round(state.score / total * 100);

  // Grade
  const [emoji, msg] =
    pct >= 90 ? ['🏆', '최우수! 통계 마스터입니다']
  : pct >= 70 ? ['🎯', '우수! 핵심 개념을 잘 이해하고 있습니다']
  : pct >= 50 ? ['📚', '보통. 오답 리뷰로 부족한 부분을 채워보세요']
  :             ['💪', '분발 필요. 기초부터 다시 점검해봅시다'];

  $('result-emoji').textContent     = emoji;
  $('result-heading').textContent   = `${state.nickname}님의 결과`;
  $('result-correct').textContent   = state.score;
  $('result-total').textContent     = ` / ${total}`;
  $('result-pct').textContent       = `(${pct}%)`;
  $('result-grade-msg').textContent = msg;

  renderCatChart();
  renderWrongReview();

  // Disable "오답만 다시 풀기" if perfect score
  const wrongCount = state.answers.filter(a => !a.isCorrect).length;
  $('retry-wrong-btn').disabled = wrongCount === 0;

  // Save to localStorage
  saveScore(total, pct);
}

/* --- Category bar chart ----------------------------- */
function renderCatChart() {
  const catStats = {};
  state.questions.forEach((q, i) => {
    if (!catStats[q.category]) catStats[q.category] = { correct: 0, total: 0 };
    catStats[q.category].total++;
    if (state.answers[i]?.isCorrect) catStats[q.category].correct++;
  });

  const chart = $('cat-chart');
  chart.innerHTML = '';

  Object.entries(catStats).forEach(([cat, s]) => {
    const pct       = s.total > 0 ? Math.round(s.correct / s.total * 100) : 0;
    const colorCls  = pct >= 80 ? 'good' : pct >= 50 ? 'medium' : 'poor';
    const shortCode = cat.replace('CAT_', '');

    const row = document.createElement('div');
    row.className = 'cat-bar-row';

    const label = document.createElement('span');
    label.className = 'cat-bar-label';
    const badge = document.createElement('span');
    badge.className   = `cat-badge badge-${shortCode}`;
    badge.textContent = cat;
    label.appendChild(badge);

    const track = document.createElement('div');
    track.className = 'cat-bar-track';
    const fill = document.createElement('div');
    fill.className       = `cat-bar-fill ${colorCls}`;
    fill.style.width     = '0%';
    fill.dataset.pct     = pct;
    track.appendChild(fill);

    const count = document.createElement('span');
    count.className   = 'cat-bar-count';
    count.textContent = `${s.correct}/${s.total}`;

    row.append(label, track, count);
    chart.appendChild(row);
  });

  // Animate bars after paint
  requestAnimationFrame(() => {
    chart.querySelectorAll('.cat-bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.pct + '%';
    });
  });
}

/* --- Wrong answer review list ----------------------- */
function renderWrongReview() {
  const wrongs = state.answers
    .map((a, i) => ({ ...a, q: state.questions[i] }))
    .filter(a => !a.isCorrect);

  // Reset list — no DOM items yet (lazy rendering prevents scroll-height bloat)
  const list = $('wrong-review-list');
  list.innerHTML = '';
  list.classList.remove('open');
  delete list.dataset.built;

  const btn = $('toggle-review-btn');
  if (wrongs.length === 0) {
    btn.style.display = 'none';
    state.wrongData = [];
    return;
  }

  // Store data; DOM items are built on first open (see toggle handler)
  state.wrongData = wrongs;
  btn.style.display = '';
  $('toggle-review-label').textContent = `오답 리뷰 펼치기 (${wrongs.length}개) ▼`;
}

/* --- Build wrong items into DOM (called lazily on first open) --- */
function buildWrongItems() {
  const list = $('wrong-review-list');
  state.wrongData.forEach(({ q, selectedIndex }) => {
    const item = document.createElement('div');
    item.className = 'wrong-item';

    const hdr = document.createElement('div');
    hdr.className = 'wrong-item-header';
    hdr.innerHTML = `
      <span class="cat-badge badge-${q.category.replace('CAT_', '')}">${q.category}</span>
      <span class="diff-tag diff-${q.difficulty}">${q.difficulty.toUpperCase()}</span>
      <span class="wrong-id">${q.id}</span>
    `;

    const qp = document.createElement('p');
    qp.className   = 'wrong-question';
    qp.textContent = q.question;

    const ansWrap = document.createElement('div');
    ansWrap.className = 'wrong-answers';

    const myRow = document.createElement('div');
    myRow.className = 'wrong-my-ans';
    myRow.innerHTML = '<span class="ans-label ans-wrong">내 답</span>';
    const myText = document.createElement('span');
    myText.className   = 'ans-text';
    myText.textContent = q.options[selectedIndex];
    myRow.appendChild(myText);

    const corrRow = document.createElement('div');
    corrRow.className = 'wrong-correct-ans';
    corrRow.innerHTML = '<span class="ans-label ans-correct">정답</span>';
    const corrText = document.createElement('span');
    corrText.className   = 'ans-text';
    corrText.textContent = q.options[q.answer_index];
    corrRow.appendChild(corrText);

    ansWrap.append(myRow, corrRow);

    const expDiv = document.createElement('div');
    expDiv.className = 'wrong-explanation';
    const expLbl = document.createElement('p');
    expLbl.className   = 'exp-label';
    expLbl.textContent = '해설';
    const expTxt = document.createElement('p');
    expTxt.className   = 'exp-text';
    expTxt.textContent = q.explanation;
    expDiv.append(expLbl, expTxt);

    item.append(hdr, qp, ansWrap, expDiv);
    list.appendChild(item);
  });
  renderKaTeX(list);
}

/* --- localStorage ----------------------------------- */
function saveScore(total, pct) {
  const entry = {
    nickname: state.nickname,
    score:    state.score,
    total,
    pct,
    date: new Date().toLocaleDateString('ko-KR'),
    ts:   Date.now(),
  };
  state.lastSaveTs = entry.ts;

  const scores = loadScores();
  scores.push(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
}

function loadScores() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
}

/* =====================================================
   6. showLeaderboard — 리더보드 렌더링
   ===================================================== */
function showLeaderboard() {
  const scores = loadScores()
    .sort((a, b) => (b.pct ?? b.score / b.total * 100) - (a.pct ?? a.score / a.total * 100)
                 || b.ts - a.ts)
    .slice(0, 10);

  const content = $('lb-content');

  if (scores.length === 0) {
    content.innerHTML = '<p class="lb-empty">아직 기록이 없습니다.</p>';
    return;
  }

  const medals = ['🥇', '🥈', '🥉'];

  const rows = scores.map((s, i) => {
    const isCurrent = s.ts === state.lastSaveTs;
    const pct       = s.pct ?? Math.round(s.score / s.total * 100);
    return `
      <tr class="${isCurrent ? 'current' : ''}">
        <td class="lb-rank">${medals[i] ?? (i + 1)}</td>
        <td class="lb-name">${escapeHtml(s.nickname)}</td>
        <td class="lb-score">${s.score} / ${s.total} <span class="lb-pct">(${pct}%)</span></td>
        <td class="lb-date">${s.date}</td>
      </tr>`;
  }).join('');

  content.innerHTML = `
    <table class="lb-table">
      <thead>
        <tr>
          <th>순위</th><th>닉네임</th><th>점수</th><th>날짜</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g,  '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;')
    .replace(/"/g,  '&quot;');
}

/* =====================================================
   7. retryWrongAnswers — 오답만 다시 풀기
   ===================================================== */
function retryWrongAnswers() {
  const wrongIds = new Set(
    state.answers.filter(a => !a.isCorrect).map(a => a.questionId)
  );
  state.questions    = state.questions.filter(q => wrongIds.has(q.id));
  state.currentIndex = 0;
  state.answers      = [];
  state.score        = 0;
  state.answered     = false;

  switchScreen('screen-quiz');
  renderQuestion(0);
}

/* =====================================================
   Keyboard shortcuts
   — 1/2/3/4: 보기 선택  |  Enter: 다음 문제
   ===================================================== */
document.addEventListener('keydown', e => {
  if (!$('screen-quiz').classList.contains('active')) return;

  if (!state.answered) {
    const idx = { '1': 0, '2': 1, '3': 2, '4': 3 }[e.key];
    if (idx !== undefined) {
      const btns = $('q-options').querySelectorAll('.opt-btn:not(:disabled)');
      if (btns[idx]) btns[idx].click();
    }
  } else if (e.key === 'Enter') {
    $('next-btn').click();
  }
});

/* =====================================================
   Event wiring
   ===================================================== */

// Start screen
$('nickname-input').addEventListener('input', () => {
  $('nickname-error').textContent = nicknameError($('nickname-input').value.trim());
  refreshStartBtn();
});

document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    state.selectedCategory = card.dataset.cat;
    refreshStartBtn();
  });
});

$('start-btn').addEventListener('click', initGame);

// Quiz screen
$('next-btn').addEventListener('click', nextQuestion);

// Result screen
$('retry-all-btn').addEventListener('click', () => {
  // Full reset → start screen
  Object.assign(state, {
    nickname: '', selectedCategory: null,
    questions: [], currentIndex: 0, answers: [], score: 0, answered: false,
  });
  document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('selected'));
  $('nickname-input').value       = '';
  $('nickname-error').textContent = '';
  $('start-btn').disabled         = true;
  switchScreen('screen-start');
});

$('show-lb-btn').addEventListener('click', () => {
  showLeaderboard();
  switchScreen('screen-leaderboard');
});

$('retry-wrong-btn').addEventListener('click', retryWrongAnswers);

$('toggle-review-btn').addEventListener('click', () => {
  const list = $('wrong-review-list');
  const cnt  = state.wrongData.length;

  // Build DOM items only on first open
  if (!list.dataset.built) {
    buildWrongItems();
    list.dataset.built = '1';
  }

  const isOpen = list.classList.toggle('open');
  $('toggle-review-label').textContent = isOpen
    ? `오답 리뷰 접기 (${cnt}개) ▲`
    : `오답 리뷰 펼치기 (${cnt}개) ▼`;
});

// Leaderboard screen
$('lb-clear-btn').addEventListener('click', () => {
  if (confirm('모든 기록을 삭제하시겠습니까?')) {
    localStorage.removeItem(STORAGE_KEY);
    state.lastSaveTs = null;
    showLeaderboard();
  }
});

$('lb-back-btn').addEventListener('click', () => switchScreen('screen-start'));
