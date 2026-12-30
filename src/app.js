import {
  TENDENCY_GROUPS,
  TENDENCIES,
  GROUP_MAP,
  TENDENCY_MAP,
  TENDENCIES_BY_GROUP,
} from './data/tendencies.js';
import {
  GENERAL_QUESTIONS,
  PRE_GROUP_QUESTIONS,
  PRE_GROUP_BY_PAIR,
  GROUP_QUESTIONS,
  ALL_QUESTIONS,
} from './data/questions/index.js';
import {
  SCORING_STAGES,
  calculateScores,
  determineNextGroups,
  determinePreGroupTiebreaker,
  getTendencyBreakdown,
  encodeStateToHash,
  decodeStateFromHash,
  orderGeneralQuestions,
} from './engine/scoring.js';

const STORAGE_KEY = 'truesocialist_session_v1';
const THEME_KEY = 'truesocialist_theme_v1';
const DEBUG_COLLAPSED_KEY = 'truesocialist_debug_collapsed_v1';

const appEl = document.getElementById('app');
const brandHomeBtn = document.getElementById('brandHomeBtn');
const brandTag = document.getElementById('brandTag');
const openGuideBtn = document.getElementById('openGuideBtn');
const closeGuideBtn = document.getElementById('closeGuideBtn');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const headerRestartBtn = document.getElementById('headerRestartBtn');
const guideModal = document.getElementById('guideModal');
const guideModalBody = document.getElementById('guideModalBody');
const toastEl = document.getElementById('toast');

let floatingTooltipEl = null;
let activeTooltipTrigger = null;

function getFloatingTooltip() {
  if (!floatingTooltipEl) {
    floatingTooltipEl = document.createElement('div');
    floatingTooltipEl.id = 'floatingTooltip';
    floatingTooltipEl.className = 'floating-tooltip hidden';
    floatingTooltipEl.setAttribute('role', 'tooltip');
    document.body.appendChild(floatingTooltipEl);
  }
  return floatingTooltipEl;
}

function hideTooltip() {
  if (floatingTooltipEl) {
    floatingTooltipEl.classList.add('hidden');
  }
  if (activeTooltipTrigger) {
    activeTooltipTrigger.setAttribute('aria-expanded', 'false');
    activeTooltipTrigger = null;
  }
}

function showTooltip(trigger) {
  const text = trigger?.dataset?.tooltip;
  if (!text) return;

  const tip = getFloatingTooltip();
  tip.textContent = text;
  tip.classList.remove('hidden');

  if (activeTooltipTrigger && activeTooltipTrigger !== trigger) {
    activeTooltipTrigger.setAttribute('aria-expanded', 'false');
  }
  activeTooltipTrigger = trigger;
  trigger.setAttribute('aria-expanded', 'true');

  const pad = 8;
  const gap = 8;
  const rect = trigger.getBoundingClientRect();
  const tipRect = tip.getBoundingClientRect();

  let left = rect.left + rect.width / 2 - tipRect.width / 2;
  left = Math.max(pad, Math.min(window.innerWidth - tipRect.width - pad, left));

  let top = rect.top - tipRect.height - gap;
  if (top < pad) {
    top = Math.min(window.innerHeight - tipRect.height - pad, rect.bottom + gap);
  }

  tip.style.left = `${Math.round(left)}px`;
  tip.style.top = `${Math.round(top)}px`;
}

let state = {
  view: 'start', // 'start' | 'quiz' | 'transition' | 'results'
  mode: 'adaptive',
  phase: 'general', // 'general' | 'pre-group' | 'group'
  queue: [],
  generalQueue: [],
  preGroupPair: null,
  preGroupQueue: [],
  cursor: 0,
  answers: {},
  queuedGroups: [],
  completedGroups: [],
  activeFilter: 'all',
  sortBy: 'score', // 'score' | 'group'
  expandedTendency: null,
  fromShareHash: false,
  lastAnsweredId: null,
  debugCollapsed: false,
  debugShowAffectedOnly: false,
};

let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2400);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function saveSession() {
  if (state.fromShareHash) return;
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        view: state.view,
        mode: state.mode,
        phase: state.phase,
        queue: state.queue,
        generalQueue: state.generalQueue,
        preGroupPair: state.preGroupPair,
        preGroupQueue: state.preGroupQueue,
        cursor: state.cursor,
        answers: state.answers,
        queuedGroups: state.queuedGroups,
        completedGroups: state.completedGroups,
      })
    );
  } catch {
    // ignore storage errors
  }
}

function loadSavedSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    if (Object.keys(parsed.answers || {}).length === 0) return null;
    return parsed;
  } catch {
    return null;
  }
}

function clearSavedSession() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeToggleBtn.textContent = theme === 'dark' ? 'Light' : 'Dark';
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}

function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem(THEME_KEY);
  } catch {
    saved = null;
  }
  applyTheme(saved === 'light' ? 'light' : 'dark');
}

function initDebugPanelState() {
  try {
    state.debugCollapsed = localStorage.getItem(DEBUG_COLLAPSED_KEY) === 'true';
  } catch {
    state.debugCollapsed = false;
  }
}

function startQuiz() {
  clearSavedSession();
  if (window.location.hash) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }

  const orderedIds = orderGeneralQuestions(GENERAL_QUESTIONS).map((q) => q.id);

  state = {
    ...state,
    view: 'quiz',
    mode: 'adaptive',
    phase: 'general',
    queue: [...orderedIds],
    generalQueue: [...orderedIds],
    preGroupPair: null,
    preGroupQueue: [],
    cursor: 0,
    answers: {},
    queuedGroups: [],
    completedGroups: [],
    activeFilter: 'all',
    sortBy: 'score',
    expandedTendency: null,
    fromShareHash: false,
    lastAnsweredId: null,
  };

  saveSession();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getGeneralQueueIds() {
  if (Array.isArray(state.generalQueue) && state.generalQueue.length > 0) {
    return [...state.generalQueue];
  }
  return orderGeneralQuestions(GENERAL_QUESTIONS).map((q) => q.id);
}

function resumeSession() {
  const saved = loadSavedSession();
  if (!saved) return;
  state = {
    ...state,
    ...saved,
    generalQueue:
      Array.isArray(saved.generalQueue) && saved.generalQueue.length > 0
        ? saved.generalQueue
        : saved.phase === 'general' && Array.isArray(saved.queue)
          ? [...saved.queue]
          : GENERAL_QUESTIONS.map((q) => q.id),
    preGroupPair: saved.preGroupPair || null,
    preGroupQueue: Array.isArray(saved.preGroupQueue) ? saved.preGroupQueue : [],
    fromShareHash: false,
  };
  render();
}

function getCurrentQuestion() {
  const id = state.queue[state.cursor];
  return ALL_QUESTIONS.find((q) => q.id === id) || null;
}

function advanceAfterAnswer() {
  if (state.cursor < state.queue.length - 1) {
    state.cursor += 1;
    saveSession();
    render();
    return;
  }

  // Reached the end of the current queue
  if (state.phase === 'general') {
    const generalResults = calculateScores(
      state.answers,
      GENERAL_QUESTIONS,
      []
    );
    const tiebreaker = determinePreGroupTiebreaker(generalResults);

    if (tiebreaker) {
      state.phase = 'pre-group';
      state.preGroupPair = tiebreaker.id;
      state.preGroupQueue = tiebreaker.questions.map((q) => q.id);
      state.queue = [...state.preGroupQueue];
      state.cursor = 0;
      state.view = 'quiz';
      saveSession();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    state.preGroupPair = null;
    state.preGroupQueue = [];
    state.queuedGroups = determineNextGroups(generalResults);

    if (state.queuedGroups.length > 0) {
      state.view = 'transition';
      saveSession();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
  }

  if (state.phase === 'pre-group') {
    const tiebreakerResults = calculateScores(
      state.answers,
      [...GENERAL_QUESTIONS, ...PRE_GROUP_QUESTIONS],
      []
    );
    state.queuedGroups = determineNextGroups(tiebreakerResults);

    if (state.queuedGroups.length > 0) {
      state.view = 'transition';
      saveSession();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
  }

  if (state.phase === 'group') {
    for (const gid of state.queuedGroups) {
      if (!state.completedGroups.includes(gid)) {
        state.completedGroups.push(gid);
      }
    }
  }

  state.view = 'results';
  saveSession();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startGroupRound(groupIds) {
  const ids = [];
  for (const gid of groupIds) {
    for (const q of GROUP_QUESTIONS[gid] || []) {
      ids.push(q.id);
    }
  }

  if (ids.length === 0) {
    state.view = 'results';
    render();
    return;
  }

  state.phase = 'group';
  state.queuedGroups = [...groupIds];
  state.queue = ids;
  state.cursor = 0;
  state.view = 'quiz';
  state.fromShareHash = false;
  saveSession();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function selectOption(optionIndex) {
  const q = getCurrentQuestion();
  if (!q) return;
  state.answers[q.id] = optionIndex;
  state.lastAnsweredId = q.id;
  saveSession();
  render();
  setTimeout(() => {
    // Only auto-advance if user is still on the same question
    if (state.view === 'quiz' && getCurrentQuestion()?.id === q.id) {
      advanceAfterAnswer();
    }
  }, 130);
}

function skipQuestion() {
  const q = getCurrentQuestion();
  if (!q) return;
  state.answers[q.id] = 'skip';
  state.lastAnsweredId = q.id;
  advanceAfterAnswer();
}

function goBack() {
  if (state.view !== 'quiz') return;
  if (state.cursor > 0) {
    state.cursor -= 1;
    saveSession();
    render();
  } else if (state.phase === 'pre-group') {
    state.phase = 'general';
    state.queue = getGeneralQueueIds();
    state.cursor = Math.max(0, state.queue.length - 1);
    saveSession();
    render();
  } else if (state.phase === 'group') {
    // Allow going back to the results or previous phase
    if (state.completedGroups.length > 0) {
      state.view = 'results';
    } else if (Array.isArray(state.preGroupQueue) && state.preGroupQueue.length > 0) {
      state.phase = 'pre-group';
      state.queue = [...state.preGroupQueue];
      state.cursor = state.queue.length - 1;
    } else {
      state.phase = 'general';
      state.queue = getGeneralQueueIds();
      state.cursor = state.queue.length - 1;
    }
    saveSession();
    render();
  }
}

function renderStart() {
  const saved = loadSavedSession();
  const umbrellaCount = TENDENCIES.filter(
    (t) => Array.isArray(t.fallbackFor) && t.fallbackFor.length > 0
  ).length;

  appEl.innerHTML = `
    <section class="hero">
      <p class="eyebrow">Leftist tendency quiz</p>
      <h1>Which leftist tendency matches your politics?</h1>
      <p class="hero-lead">
        Each question presents concrete theoretical and strategic positions that raise or lower
        compatibility scores across <strong>${TENDENCIES.length} tendencies</strong> in
        <strong>${TENDENCY_GROUPS.length} groups</strong>. You start with ${GENERAL_QUESTIONS.length}
        general questions, then answer follow-up questions for the closest group or groups.
      </p>

      <div class="start-actions">
        <button type="button" class="btn-primary btn-lg" id="startQuizBtn">
          Start quiz →
        </button>
        ${
          saved
            ? `<button type="button" class="btn-secondary btn-lg" id="resumeQuizBtn">
                 Resume saved (${Object.keys(saved.answers).length} answered)
               </button>`
            : ''
        }
      </div>

      <div class="feature-strip">
        <div class="feature-item">
          <strong>Direct compatibility scoring</strong>
          <span>Each answer applies positive or negative deltas to specific tendencies instead of plotting 1D axes.</span>
        </div>
        <div class="feature-item">
          <strong>Two-stage branching</strong>
          <span>Inspired by Ideosorter: general questions narrow the field, group questions separate close traditions.</span>
        </div>
        <div class="feature-item feature-item-wide">
          <strong>Umbrella fallbacks</strong>
          <span>${umbrellaCount} broader tendencies (such as Marxism-Leninism and Anarchism without Adjectives) share option deltas with their sub-currents. Split answers across sibling variants push those umbrella labels ahead of any single faction.</span>
        </div>
      </div>

      <div class="group-preview-section">
        <p class="eyebrow muted">Included tendency groups</p>
        <div class="group-preview-grid">
          ${TENDENCY_GROUPS.map((g) => {
            const count = (TENDENCIES_BY_GROUP[g.id] || []).length;
            const qCount = (GROUP_QUESTIONS[g.id] || []).length;
            return `
              <button
                type="button"
                class="group-chip-card"
                style="--chip-color: ${g.color}"
                data-open-guide="${g.id}"
              >
                <span class="group-chip-head">
                  <span class="group-chip-swatch" aria-hidden="true"></span>
                  <span class="group-chip-name">${escapeHtml(g.name)}</span>
                </span>
                <span class="group-chip-count">${count} tendencies · ${qCount} group Qs</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;

  document.getElementById('startQuizBtn').addEventListener('click', () => startQuiz());
  document.getElementById('resumeQuizBtn')?.addEventListener('click', resumeSession);
  appEl.querySelectorAll('[data-open-guide]').forEach((btn) => {
    btn.addEventListener('click', () => openGuide(btn.dataset.openGuide));
  });
}

function getLastAnsweredDeltas() {
  let targetId = state.lastAnsweredId;
  if (!targetId) {
    // Fall back to the most recently answered question in queue order if resuming
    const answeredIds = Object.keys(state.answers);
    if (answeredIds.length > 0) {
      targetId = answeredIds[answeredIds.length - 1];
    }
  }
  if (!targetId) return { question: null, skipped: false, deltas: {}, sorted: [] };

  const q = ALL_QUESTIONS.find((item) => item.id === targetId);
  if (!q) return { question: null, skipped: false, deltas: {}, sorted: [] };

  const answer = state.answers[q.id];
  if (answer === 'skip') {
    return { question: q, skipped: true, deltas: {}, sorted: [] };
  }
  if (typeof answer !== 'number' || !q.options[answer]) {
    return { question: null, skipped: false, deltas: {}, sorted: [] };
  }

  const opt = q.options[answer];
  const deltas = {};
  const sorted = [];

  for (const [tid, val] of Object.entries(opt.effects || {})) {
    if (val <= 0) continue;
    deltas[tid] = val;
    const t = TENDENCIES.find((item) => item.id === tid);
    if (t) {
      sorted.push({ id: tid, shortName: t.shortName, color: t.color, delta: val });
    }
  }

  sorted.sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta) || b.delta - a.delta);
  return { question: q, skipped: false, deltas, sorted };
}

function renderDebugSidebar() {
  const results = calculateScores(
    state.answers,
    ALL_QUESTIONS,
    state.completedGroups
  );
  const last = getLastAnsweredDeltas();
  const generalResults = calculateScores(
    state.answers,
    [...GENERAL_QUESTIONS, ...PRE_GROUP_QUESTIONS],
    []
  );
  const projectedGroups = new Set(determineNextGroups(generalResults));

  const affectedCount = last.sorted.length;
  const tendenciesToShow = state.debugShowAffectedOnly
    ? results.tendencies.filter((t) => last.deltas[t.id] !== undefined)
    : results.tendencies;

  if (state.debugCollapsed) {
    return `
      <aside class="debug-panel is-collapsed" aria-label="Debug running score counter">
        <button type="button" class="debug-expand-btn" id="toggleDebugBtn" aria-expanded="false">
          <span>Debug scores</span>
          <span class="mono debug-mini-count">${results.summary.answeredCount} ans</span>
        </button>
      </aside>
    `;
  }

  return `
    <aside class="debug-panel" aria-label="Debug running score counter">
      <div class="debug-header">
        <div>
          <p class="debug-eyebrow">Debug scores</p>
          <p class="debug-stats">
            ${results.summary.answeredCount} ans · ${results.summary.skippedCount} skip${SCORING_STAGES.filter((s) => !s.isBase)
              .map((s) => {
                const w = results.summary.stageWeights?.[s.id] ?? 0;
                return w > 0 ? ` · ${s.label} ${(w * 100).toFixed(1)}%` : '';
              })
              .join('')}
          </p>
        </div>
        <button type="button" class="btn-ghost btn-sm debug-collapse-btn" id="toggleDebugBtn" aria-expanded="true" title="Collapse debug panel">
          Hide
        </button>
      </div>

      <div class="debug-section">
        <div class="debug-section-head">
          <span>Last answer impact</span>
        </div>
        ${
          !last.question
            ? `<p class="debug-empty">Answer a question to see affected scores.</p>`
            : last.skipped
              ? `<p class="debug-empty">Skipped: <strong>${escapeHtml(last.question.topic)}</strong> (no deltas)</p>`
              : last.sorted.length === 0
                ? `<p class="debug-empty"><strong>${escapeHtml(last.question.topic)}</strong> (no score changes)</p>`
                : `
                  <p class="debug-last-topic">${escapeHtml(last.question.topic)}</p>
                  <div class="debug-delta-chips">
                    ${last.sorted
                      .map(
                        (d) => `
                          <span class="debug-delta-chip ${d.delta > 0 ? 'pos' : 'neg'}" title="${escapeHtml(d.shortName)}">
                            <span class="debug-chip-val">${d.delta > 0 ? '+' : ''}${d.delta}</span>
                            <span class="debug-chip-name">${escapeHtml(d.shortName)}</span>
                          </span>
                        `
                      )
                      .join('')}
                  </div>
                `
        }
      </div>

      <div class="debug-section">
        <div class="debug-section-head">
          <span>Groups</span>
          <span class="debug-hint-text">${state.phase === 'general' && projectedGroups.size > 0 ? '● next' : ''}</span>
        </div>
        <div class="debug-groups-list">
          ${results.groups
            .map((g) => {
              const isProjected = state.phase === 'general' && projectedGroups.has(g.id);
              return `
                <div class="debug-group-row ${isProjected ? 'is-projected' : ''}">
                  <span class="debug-color-dot" style="background:${g.color}"></span>
                  <span class="debug-group-name">${escapeHtml(g.shortName)}</span>
                  <span class="debug-mini-bar" aria-hidden="true">
                    <span class="debug-mini-fill" style="width:${g.score}%; background:${g.color};"></span>
                  </span>
                  <span class="debug-score-num">${g.score.toFixed(1)}%</span>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>

      <div class="debug-section debug-tendencies-section">
        <div class="debug-section-head">
          <span>Tendencies (${tendenciesToShow.length})</span>
          <button type="button" class="debug-filter-toggle ${state.debugShowAffectedOnly ? 'active' : ''}" id="toggleDebugAffectedBtn">
            ${state.debugShowAffectedOnly ? 'Affected only' : `All (${affectedCount} Δ)`}
          </button>
        </div>
        <div class="debug-tendency-list">
          ${
            tendenciesToShow.length === 0
              ? `<p class="debug-empty">No tendencies changed by the last answer.</p>`
              : tendenciesToShow
                  .map((t) => {
                    const globalRank = results.tendencies.findIndex((x) => x.id === t.id) + 1;
                    const delta = last.deltas[t.id];
                    return `
                      <div class="debug-tendency-row ${delta !== undefined ? 'is-affected' : ''}">
                        <span class="debug-rank">#${globalRank}</span>
                        <span class="debug-color-dot" style="background:${t.color}"></span>
                        <span class="debug-tendency-name" title="${escapeHtml(t.name)}">${escapeHtml(t.shortName)}</span>
                        ${
                          delta !== undefined
                            ? `<span class="debug-row-delta ${delta > 0 ? 'pos' : 'neg'}">${delta > 0 ? '+' : ''}${delta}</span>`
                            : ''
                        }
                        <span class="debug-raw" title="Raw score (${t.touchCount} Qs touched)">${t.raw > 0 ? '+' : ''}${t.raw}</span>
                        <span class="debug-score-num">${t.score.toFixed(1)}%</span>
                      </div>
                    `;
                  })
                  .join('')
          }
        </div>
      </div>
    </aside>
  `;
}

function bindDebugSidebarEvents() {
  document.getElementById('toggleDebugBtn')?.addEventListener('click', () => {
    state.debugCollapsed = !state.debugCollapsed;
    try {
      localStorage.setItem(DEBUG_COLLAPSED_KEY, String(state.debugCollapsed));
    } catch {
      // ignore
    }
    render();
  });

  document.getElementById('toggleDebugAffectedBtn')?.addEventListener('click', () => {
    state.debugShowAffectedOnly = !state.debugShowAffectedOnly;
    render();
  });
}

function renderQuiz() {
  const q = getCurrentQuestion();
  if (!q) {
    state.view = 'results';
    render();
    return;
  }

  const isGeneral = state.phase === 'general';
  const isPreGroup = state.phase === 'pre-group';
  const hasPreGroup = isPreGroup || (Array.isArray(state.preGroupQueue) && state.preGroupQueue.length > 0);
  const preGroupMeta = isPreGroup && state.preGroupPair ? PRE_GROUP_BY_PAIR[state.preGroupPair] : null;
  const groupMeta = isGeneral || isPreGroup ? null : GROUP_MAP[q.group];
  const selected = state.answers[q.id];

  const generalProgress = isGeneral
    ? ((state.cursor + 1) / state.queue.length) * 100
    : 100;
  const preGroupProgress = isPreGroup
    ? ((state.cursor + 1) / state.queue.length) * 100
    : hasPreGroup
      ? 100
      : 0;
  const groupProgress = isGeneral || isPreGroup ? 0 : ((state.cursor + 1) / state.queue.length) * 100;

  const badgeStyle = groupMeta ? `style="--phase-color: ${groupMeta.color}"` : '';
  const badgeClass = isGeneral || isPreGroup ? 'general' : 'group';
  const badgeText = isGeneral
    ? 'General'
    : isPreGroup
      ? `Tiebreaker · ${escapeHtml(preGroupMeta?.label || 'Close pair')}`
      : `Group · ${escapeHtml(groupMeta?.shortName || q.group)}`;
  const counterText = isGeneral
    ? `General question ${state.cursor + 1} of ${state.queue.length}`
    : isPreGroup
      ? `Tiebreaker question ${state.cursor + 1} of ${state.queue.length}`
      : `Group question ${state.cursor + 1} of ${state.queue.length}`;

  appEl.innerHTML = `
    <div class="quiz-layout ${state.debugCollapsed ? 'debug-is-collapsed' : ''}">
      <section class="quiz-shell">
        <div class="quiz-meta">
          <span class="phase-badge ${badgeClass}" ${badgeStyle}>
            <span class="phase-dot" aria-hidden="true"></span>
            ${badgeText}
          </span>
          <span class="progress-counter">
            ${counterText}
          </span>
        </div>

        <div class="progress-track" aria-hidden="true">
          <div class="progress-segment" style="flex: 1.4;">
            <div class="progress-fill" style="width: ${generalProgress}%;"></div>
          </div>
          ${
            hasPreGroup
              ? `<div class="progress-segment" style="flex: 0.45;">
                   <div class="progress-fill" style="width: ${preGroupProgress}%; opacity: 0.78;"></div>
                 </div>`
              : ''
          }
          <div class="progress-segment" style="flex: 1;">
            <div class="progress-fill group" style="width: ${groupProgress}%; ${groupMeta ? `--phase-color: ${groupMeta.color};` : ''}"></div>
          </div>
        </div>

        <article class="question-card">
          <div class="question-header">
            <p class="eyebrow muted" style="margin:0;">${escapeHtml(q.topic)}</p>
          </div>

          <h1 class="question-prompt">${escapeHtml(q.prompt)}</h1>

          <div class="options-list" role="radiogroup" aria-label="${escapeHtml(q.prompt)}">
            ${q.options
              .map((opt, idx) => {
                const isSelected = selected === idx;
                return `
                  <button
                    type="button"
                    class="option-btn ${isSelected ? 'selected' : ''}"
                    data-option="${idx}"
                    role="radio"
                    aria-checked="${isSelected}"
                  >
                    <span class="option-key">${idx + 1}</span>
                    <span class="option-label">${escapeHtml(opt.label)}</span>
                  </button>
                `;
              })
              .join('')}
          </div>

          <div class="quiz-controls">
            <div>
              <button
                type="button"
                class="btn-ghost btn-sm"
                id="backBtn"
                ${state.cursor === 0 && state.phase === 'general' ? 'disabled style="opacity:0.4;cursor:default;"' : ''}
              >
                ← Back
              </button>
            </div>

            <div class="quiz-controls-right">
              <button
                type="button"
                class="btn-skip btn-sm ${selected === 'skip' ? 'active' : ''}"
                id="skipBtn"
              >
                Skip
              </button>
            </div>
          </div>
        </article>

        <div class="kbd-hint">
          <span><span class="kbd">1–${q.options.length}</span>Answer</span>
          <span><span class="kbd">S</span>Skip</span>
          <span><span class="kbd">←</span>Back</span>
          ${
            !isGeneral
              ? `<button type="button" class="btn-ghost btn-sm" id="finishEarlyBtn" style="padding:0 0.4rem;">Skip to results →</button>`
              : ''
          }
        </div>
      </section>

      ${renderDebugSidebar()}
    </div>
  `;

  appEl.querySelectorAll('[data-option]').forEach((btn) => {
    btn.addEventListener('click', () => selectOption(Number(btn.dataset.option)));
  });

  document.getElementById('skipBtn').addEventListener('click', skipQuestion);
  document.getElementById('backBtn').addEventListener('click', goBack);
  document.getElementById('finishEarlyBtn')?.addEventListener('click', () => {
    state.view = 'results';
    saveSession();
    render();
  });
  bindDebugSidebarEvents();
}

function renderTransition() {
  const groupObjs = state.queuedGroups.map((id) => GROUP_MAP[id]).filter(Boolean);
  const questionCount = groupObjs.reduce(
    (sum, g) => sum + (GROUP_QUESTIONS[g.id]?.length || 0),
    0
  );

  appEl.innerHTML = `
    <div class="quiz-layout ${state.debugCollapsed ? 'debug-is-collapsed' : ''}">
      <section class="transition-card">
        <p class="eyebrow">General round complete</p>
        <h2>
          Follow-up questions for your closest group${groupObjs.length > 1 ? 's' : ''}
        </h2>
        <p>
          ${
            groupObjs.length > 1
              ? `Your general answers were close between two groups. Answer ${questionCount} targeted questions to separate the tendencies inside both.`
              : `Your general answers pointed to this group. Answer ${questionCount} targeted questions to separate its specific traditions.`
          }
        </p>

        <div class="queued-groups">
          ${groupObjs
            .map((g) => {
              const qLen = (GROUP_QUESTIONS[g.id] || []).length;
              const memberNames = (TENDENCIES_BY_GROUP[g.id] || [])
                .map((t) => t.shortName)
                .join(' · ');
              return `
                <div class="queued-group-item" style="--chip-color: ${g.color}">
                  <strong><span class="group-chip-swatch" aria-hidden="true"></span>${escapeHtml(g.name)} <span class="mono" style="color:var(--ink-faint);font-weight:400;font-size:0.78rem;">(${qLen} Qs)</span></strong>
                  <small>${escapeHtml(memberNames)}</small>
                </div>
              `;
            })
            .join('')}
        </div>

        <div class="start-actions">
          <button type="button" class="btn-primary btn-lg" id="beginGroupRoundBtn">
            Continue to group questions →
          </button>
          <button type="button" class="btn-secondary btn-lg" id="viewResultsNowBtn">
            See results now
          </button>
          <button type="button" class="btn-ghost btn-lg" id="backToGeneralBtn">
            ← Back to last question
          </button>
        </div>
      </section>

      ${renderDebugSidebar()}
    </div>
  `;

  document.getElementById('beginGroupRoundBtn').addEventListener('click', () => {
    startGroupRound(state.queuedGroups);
  });

  document.getElementById('viewResultsNowBtn').addEventListener('click', () => {
    state.view = 'results';
    saveSession();
    render();
  });

  document.getElementById('backToGeneralBtn').addEventListener('click', () => {
    state.view = 'quiz';
    if (Array.isArray(state.preGroupQueue) && state.preGroupQueue.length > 0) {
      state.phase = 'pre-group';
      state.queue = [...state.preGroupQueue];
    } else {
      state.phase = 'general';
      state.queue = getGeneralQueueIds();
    }
    state.cursor = Math.max(0, state.queue.length - 1);
    saveSession();
    render();
  });
  bindDebugSidebarEvents();
}

function buildSummaryText(results) {
  const top5 = results.tendencies
    .slice(0, 5)
    .map((t, i) => `${i + 1}. ${t.name} — ${t.score.toFixed(1)}%`)
    .join('\n');
  return [
    'TrueSocialist Quiz Results',
    `Top match: ${results.tendencies[0].name} (${results.tendencies[0].score.toFixed(1)}%)`,
    '',
    'Top 5:',
    top5,
    '',
    `Answered: ${results.summary.answeredCount} | Skipped: ${results.summary.skippedCount}`,
  ].join('\n');
}

function renderResults() {
  const results = calculateScores(
    state.answers,
    ALL_QUESTIONS,
    state.completedGroups
  );

  const top = results.tendencies[0];
  const topGroup = GROUP_MAP[top.group];
  const runnersUp = results.tendencies.slice(1, 3);

  let displayList = [...results.tendencies];
  if (state.activeFilter !== 'all') {
    displayList = displayList.filter(
      (t) =>
        t.group === state.activeFilter ||
        (Array.isArray(t.groups) && t.groups.includes(state.activeFilter))
    );
  }
  if (state.sortBy === 'group') {
    displayList.sort((a, b) => {
      if (a.group !== b.group) return a.group.localeCompare(b.group);
      return b.score - a.score;
    });
  }

  appEl.innerHTML = `
    <section class="results-hero" style="--match-color: ${top.color}">
      <div class="results-hero-top">
        <div>
          <p class="eyebrow">
            ${state.fromShareHash ? 'Shared Result · ' : ''}${escapeHtml(topGroup?.name || top.group)}
          </p>
          <h1 class="results-match-title">${escapeHtml(top.name)}</h1>
        </div>
        <div class="results-score-box">
          <div class="results-score-num">${top.score.toFixed(1)}%</div>
          <div class="results-score-label">Compatibility</div>
          <div class="results-score-note">Normalized (top = 100%)</div>
        </div>
      </div>

      <p class="results-summary">${escapeHtml(top.summary)}</p>

      <div class="theorists-row">
        <strong>Associated thinkers / currents:</strong> ${escapeHtml((top.theorists || []).join(', '))}
      </div>

      <div class="results-stats">
        <span class="stat-pill">${results.summary.answeredCount} answered</span>
        <span class="stat-pill">${results.summary.skippedCount} skipped</span>
        <span class="stat-pill">${state.completedGroups.length}/${TENDENCY_GROUPS.length} groups differentiated</span>
      </div>

      <div class="results-actions">
        <button type="button" class="btn-primary btn-sm" id="copySummaryBtn">Copy summary</button>
        <button type="button" class="btn-secondary btn-sm" id="copyShareLinkBtn">Copy share link</button>
        <button type="button" class="btn-secondary btn-sm" id="retakeQuizBtn">Retake quiz</button>
      </div>
    </section>

    <div class="podium-grid">
      ${runnersUp
        .map(
          (t, i) => `
          <div class="podium-card" style="--match-color: ${t.color}">
            <div class="podium-top">
              <div>
                <span class="podium-rank"><span class="podium-swatch" aria-hidden="true"></span>#${i + 2} · ${escapeHtml(GROUP_MAP[t.group]?.shortName || t.group)}</span>
                <h3 class="podium-name">${escapeHtml(t.name)}</h3>
              </div>
              <span class="podium-score" style="color:${t.color}">${t.score.toFixed(1)}%</span>
            </div>
            <p class="podium-desc">${escapeHtml(t.summary)}</p>
          </div>
        `
        )
        .join('')}
    </div>

    <section class="section-card">
      <div class="section-head">
        <div>
          <p class="eyebrow muted" style="margin-bottom:0.2rem;">Group rounds</p>
          <h2>Tendency group breakdown</h2>
        </div>
      </div>

      <div class="group-bars">
        ${results.groups
          .map(
            (g) => `
            <div class="group-bar-row">
              <div class="group-bar-label">
                <strong>${escapeHtml(g.name)}</strong>
                <small>Top: ${escapeHtml(g.topTendency?.shortName || '—')} (${g.answeredGroupQuestions}/${g.groupQuestionCount} Qs)</small>
              </div>
              <div class="bar-track" aria-hidden="true">
                <div class="bar-fill" style="width:${g.score}%; background:${g.color};"></div>
              </div>
              <div class="group-bar-right">
                <span class="bar-value">${g.score.toFixed(1)}%</span>
              </div>
            </div>
          `
          )
          .join('')}
      </div>
    </section>

    <section class="section-card">
      <div class="section-head">
        <div>
          <p class="eyebrow muted" style="margin-bottom:0.2rem;">All ${TENDENCIES.length} tendencies</p>
          <h2>Full compatibility ranking</h2>
        </div>
        <button type="button" class="btn-ghost btn-sm" id="toggleSortBtn">
          Sort: ${state.sortBy === 'score' ? 'Score' : 'Group'}
        </button>
      </div>

      <div class="filter-pills" role="group" aria-label="Filter by group">
        <button type="button" class="pill-btn ${state.activeFilter === 'all' ? 'active' : ''}" data-filter="all">
          All (${TENDENCIES.length})
        </button>
        ${TENDENCY_GROUPS.map(
          (g) => `
            <button
              type="button"
              class="pill-btn ${state.activeFilter === g.id ? 'active' : ''}"
              data-filter="${g.id}"
            >
              ${escapeHtml(g.shortName)}
            </button>
          `
        ).join('')}
      </div>

      <div class="ranking-list">
        ${displayList
          .map((t) => {
            const globalRank = results.tendencies.findIndex((x) => x.id === t.id) + 1;
            const isExpanded = state.expandedTendency === t.id;
            const breakdown = isExpanded
              ? getTendencyBreakdown(t.id, state.answers, ALL_QUESTIONS)
              : [];

            return `
              <div class="ranking-item">
                <button
                  type="button"
                  class="ranking-summary"
                  data-expand="${t.id}"
                  aria-expanded="${isExpanded}"
                >
                  <span class="rank-num">#${globalRank}</span>
                  <span class="rank-info">
                    <strong>
                      ${escapeHtml(t.name)}
                      ${t.differentiated ? `<span class="diff-badge">Refined</span>` : ''}
                    </strong>
                    <small>${escapeHtml(
                      Array.isArray(t.groups) && t.groups.length > 1
                        ? t.groups.map((gid) => GROUP_MAP[gid]?.shortName || gid).join(' · ')
                        : GROUP_MAP[t.group]?.shortName || t.group
                    )}</small>
                  </span>
                  <span class="bar-track" aria-hidden="true">
                    <span class="bar-fill" style="display:block; width:${t.score}%; background:${t.color};"></span>
                  </span>
                  <span class="bar-value">${t.score.toFixed(1)}%</span>
                  <span class="rank-caret" aria-hidden="true">${isExpanded ? '−' : '+'}</span>
                </button>

                ${
                  isExpanded
                    ? `
                    <div class="ranking-details">
                      <p class="ranking-details-summary">${escapeHtml(t.summary)}</p>
                      <div class="theorists-row" style="margin-bottom:0.5rem;">
                        <strong>Thinkers / references:</strong> ${escapeHtml((t.theorists || []).join(', '))}
                      </div>
                      <p class="eyebrow muted" style="margin-top:0.85rem;">Strongest effects on this score</p>
                      <div class="breakdown-list">
                        ${
                          breakdown.length === 0
                            ? `<p style="font-size:0.84rem;color:var(--ink-faint);margin:0;">No answered questions directly affected this tendency.</p>`
                            : breakdown
                                .slice(0, 8)
                                .map(
                                  (b) => `
                                  <div class="breakdown-row">
                                    <span class="delta-badge ${b.effect > 0 ? 'pos' : 'neg'}">
                                      ${b.effect > 0 ? '+' : ''}${b.effect}
                                    </span>
                                    <div>
                                      <div class="breakdown-topic">
                                        <span>${escapeHtml(b.topic)}</span>
                                      </div>
                                      <div class="breakdown-choice">${escapeHtml(b.chosenLabel)}</div>
                                    </div>
                                  </div>
                                `
                                )
                                .join('')
                        }
                      </div>
                    </div>
                  `
                    : ''
                }
              </div>
            `;
          })
          .join('')}
      </div>
    </section>
  `;

  document.getElementById('copySummaryBtn').addEventListener('click', async () => {
    const text = buildSummaryText(results);
    try {
      await navigator.clipboard.writeText(text);
      showToast('Results summary copied to clipboard');
    } catch {
      showToast('Could not copy automatically');
    }
  });

  document.getElementById('copyShareLinkBtn').addEventListener('click', async () => {
    const hash = encodeStateToHash({
      answers: state.answers,
      completedGroups: state.completedGroups,
      mode: state.mode,
    });
    const url = `${window.location.origin}${window.location.pathname}${hash}`;
    history.replaceState(null, '', hash);
    try {
      await navigator.clipboard.writeText(url);
      showToast('Shareable link copied to clipboard');
    } catch {
      showToast('URL updated in address bar');
    }
  });

  document.getElementById('retakeQuizBtn').addEventListener('click', () => {
    startQuiz();
  });

  document.getElementById('toggleSortBtn').addEventListener('click', () => {
    state.sortBy = state.sortBy === 'score' ? 'group' : 'score';
    renderResults();
  });

  appEl.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeFilter = btn.dataset.filter;
      renderResults();
    });
  });

  appEl.querySelectorAll('[data-expand]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.expand;
      state.expandedTendency = state.expandedTendency === id ? null : id;
      renderResults();
    });
  });
}

function openGuide(focusGroupId = null) {
  const umbrellaSvg = `<svg class="guide-umbrella-icon" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v1"/><path d="M2.5 8a5.5 5.5 0 0 1 11 0H2.5Z"/><path d="M8 8v4.2a1.3 1.3 0 0 0 2.6 0"/></svg>`;

  guideModalBody.innerHTML = TENDENCY_GROUPS.map((g) => {
    const members = TENDENCIES_BY_GROUP[g.id] || [];
    return `
      <div class="guide-group" id="guide-${g.id}" style="--chip-color: ${g.color}">
        <h3>${escapeHtml(g.name)}</h3>
        <p class="guide-group-desc">${escapeHtml(g.description)}</p>
        <div class="guide-tendency-grid">
          ${members
            .map((t) => {
              const coveredNames = Array.isArray(t.fallbackFor) && t.fallbackFor.length > 0
                ? t.fallbackFor.map((cid) => TENDENCY_MAP[cid]?.name || cid)
                : [];
              const umbrellaBadge =
                coveredNames.length > 0
                  ? `<button type="button" class="guide-umbrella" data-tooltip="${escapeHtml(`Covers: ${coveredNames.join(', ')}`)}" aria-label="${escapeHtml(`Umbrella covering: ${coveredNames.join(', ')}`)}" aria-expanded="false">${umbrellaSvg}</button>`
                  : '';
              return `
              <div class="guide-tendency-card">
                <strong class="guide-tendency-name">${escapeHtml(t.name)}${umbrellaBadge}</strong>
                <p>${escapeHtml(t.summary)}</p>
                ${
                  t.theorists?.length
                    ? `<p class="guide-theorists"><span>Thinkers:</span> ${escapeHtml(t.theorists.join(', '))}</p>`
                    : ''
                }
                ${
                  t.extensionHint
                    ? `<p class="guide-extension">${escapeHtml(t.extensionHint)}</p>`
                    : ''
                }
              </div>
            `;
            })
            .join('')}
        </div>
      </div>
    `;
  }).join('');

  guideModal.classList.remove('hidden');
  hideTooltip();

  guideModalBody.querySelectorAll('.guide-umbrella').forEach((btn) => {
    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') showTooltip(btn);
    });
    btn.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse' && activeTooltipTrigger === btn) hideTooltip();
    });
    btn.addEventListener('focus', () => showTooltip(btn));
    btn.addEventListener('blur', () => {
      if (activeTooltipTrigger === btn) hideTooltip();
    });
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (activeTooltipTrigger === btn) {
        hideTooltip();
      } else {
        showTooltip(btn);
      }
    });
  });

  if (focusGroupId) {
    setTimeout(() => {
      document.getElementById(`guide-${focusGroupId}`)?.scrollIntoView({ behavior: 'smooth' });
    }, 30);
  }
}

function closeGuide() {
  hideTooltip();
  guideModal.classList.add('hidden');
}

function render() {
  headerRestartBtn.classList.toggle('hidden', state.view === 'start');
  appEl.classList.toggle('with-debug', state.view === 'quiz' || state.view === 'transition');

  if (state.view === 'start') {
    renderStart();
  } else if (state.view === 'quiz') {
    renderQuiz();
  } else if (state.view === 'transition') {
    renderTransition();
  } else if (state.view === 'results') {
    renderResults();
  }
}

// Global events
brandHomeBtn.addEventListener('click', () => {
  state.view = 'start';
  render();
});

openGuideBtn.addEventListener('click', () => openGuide(null));
closeGuideBtn.addEventListener('click', closeGuide);
guideModal.addEventListener('click', (e) => {
  if (e.target === guideModal) {
    closeGuide();
  } else if (!e.target.closest('.guide-umbrella') && !e.target.closest('.floating-tooltip')) {
    hideTooltip();
  }
});
guideModalBody.addEventListener('scroll', hideTooltip, { passive: true });
window.addEventListener('resize', hideTooltip);

themeToggleBtn.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

headerRestartBtn.addEventListener('click', () => {
  clearSavedSession();
  history.replaceState(null, '', window.location.pathname + window.location.search);
  state.view = 'start';
  state.fromShareHash = false;
  render();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && activeTooltipTrigger) {
    hideTooltip();
    return;
  }
  if (e.key === 'Escape' && !guideModal.classList.contains('hidden')) {
    closeGuide();
    return;
  }

  if (state.view !== 'quiz' || !guideModal.classList.contains('hidden')) return;

  const q = getCurrentQuestion();
  if (!q) return;

  if (e.key >= '1' && e.key <= String(q.options.length)) {
    selectOption(Number(e.key) - 1);
  } else if (e.key.toLowerCase() === 's') {
    skipQuestion();
  } else if (e.key === 'ArrowLeft') {
    goBack();
  }
});

// Boot
if (brandTag) brandTag.textContent = `${TENDENCIES.length} tendencies`;
initTheme();
initDebugPanelState();
const shared = decodeStateFromHash(window.location.hash);
if (shared) {
  state = {
    ...state,
    view: 'results',
    mode: shared.mode,
    answers: shared.answers,
    completedGroups: shared.completedGroups,
    fromShareHash: true,
  };
}
render();
