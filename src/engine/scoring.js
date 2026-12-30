import { TENDENCIES, TENDENCY_GROUPS, TENDENCIES_BY_GROUP } from '../data/tendencies.js';
import { ALL_QUESTIONS, GROUP_QUESTIONS, PRE_GROUP_BY_PAIR } from '../data/questions/index.js';

export const GENERAL_ROUND_WEIGHT = 0.75; // Legacy 2-stage ratio (general vs group)
export const GROUP_ROUND_WEIGHT = 0.25;   // Legacy 2-stage ratio (general vs group)

/**
 * Return all group IDs a tendency belongs to (supporting optional `groups` array
 * for cross-group umbrella tendencies like Anarchism without Adjectives).
 */
export function getTendencyGroups(t) {
  if (Array.isArray(t?.groups) && t.groups.length > 0) return t.groups;
  return t?.group ? [t.group] : [];
}

/**
 * Declarative multi-stage scoring configuration.
 *
 * Each refinement stage adds weighted bonus points on top of the base stage
 * rather than diluting the base denominator. Untested or losing tendencies in a
 * refinement stage receive 0 for that stage, so losing a tiebreaker or group
 * drilldown can never push a tendency below an outsider it beat in earlier stages.
 *
 * To add a future adaptive stage, append one entry here.
 */
export const SCORING_STAGES = [
  {
    id: 'general',
    label: 'gen',
    weight: 1.0,
    isBase: true,
    allowNegatives: true,
    match: (q) => q.group === 'general',
    scopeKey: () => 'general',
    appliesTo: () => true,
  },
  {
    id: 'pre-group',
    label: 'pre',
    weight: 0.2,
    isBase: false,
    allowNegatives: false,
    match: (q) => q.group === 'pre-group',
    scopeKey: (q) => (Array.isArray(q.pair) ? [...q.pair].sort().join('__') : 'pre-group'),
    appliesTo: (q, tid, groupsByTendency) =>
      !Array.isArray(q.pair) || q.pair.some((gid) => (groupsByTendency[tid] || []).includes(gid)),
  },
  {
    id: 'group',
    label: 'grp',
    weight: 1 / 3, // 1.0 : 1/3 equals the 75% : 25% general/group ratio
    isBase: false,
    allowNegatives: false,
    match: (q) => q.group !== 'general' && q.group !== 'pre-group',
    scopeKey: (q) => q.group,
    appliesTo: (q, tid, groupsByTendency) => (groupsByTendency[tid] || []).includes(q.group),
  },
];

/**
 * Return the set of valid tendency IDs touched by a question (non-zero delta).
 */
function getQuestionTouchedTendencies(q, validIds) {
  const touched = new Set();
  for (const opt of q.options || []) {
    for (const [tid, val] of Object.entries(opt.effects || {})) {
      if (val !== 0 && validIds.has(tid)) {
        touched.add(tid);
      }
    }
  }
  return touched;
}

/**
 * Order general questions so underrepresented / never-seen tendencies are
 * introduced as early as possible instead of appearing for the first time
 * near the end of the general round.
 *
 * @param {Array} questions
 * @returns {Array} New ordered array of questions
 */
export function orderGeneralQuestions(questions = []) {
  if (questions.length <= 2) return [...questions];

  const validIds = new Set(TENDENCIES.map((t) => t.id));
  const coverage = Object.fromEntries(TENDENCIES.map((t) => [t.id, 0]));
  const remaining = questions.map((q, idx) => ({
    q,
    idx,
    touched: getQuestionTouchedTendencies(q, validIds),
  }));
  const ordered = [];

  while (remaining.length > 0) {
    let bestPos = 0;
    let bestNewCount = -1;
    let bestUnderrepScore = -1;
    let bestOrigIdx = Infinity;

    for (let i = 0; i < remaining.length; i++) {
      const item = remaining[i];
      let newCount = 0;
      let underrepScore = 0;

      for (const tid of item.touched) {
        const c = coverage[tid] ?? 0;
        if (c === 0) newCount += 1;
        underrepScore += 1 / (1 + c);
      }

      const isBetter =
        newCount > bestNewCount ||
        (newCount === bestNewCount && underrepScore > bestUnderrepScore + 1e-9) ||
        (newCount === bestNewCount &&
          Math.abs(underrepScore - bestUnderrepScore) <= 1e-9 &&
          item.idx < bestOrigIdx);

      if (isBetter) {
        bestPos = i;
        bestNewCount = newCount;
        bestUnderrepScore = underrepScore;
        bestOrigIdx = item.idx;
      }
    }

    const [chosen] = remaining.splice(bestPos, 1);
    ordered.push(chosen.q);
    for (const tid of chosen.touched) {
      coverage[tid] = (coverage[tid] ?? 0) + 1;
    }
  }

  return ordered;
}

/**
 * Compute compatibility scores for all tendencies and tendency groups.
 *
 * The base `general` stage applies both positive and negative deltas so the
 * general-round ranking reflects incompatibilities and stays fixed ("fossilized")
 * during refinement. Refinement stages (`pre-group`, `group`) are positive-only:
 * negative deltas are ignored (clamped to 0) and only questions with a positive
 * delta count toward their denominator, so answering targeted questions cannot
 * push a more specific tendency below outsiders from the general round.
 *
 * Stages defined in `SCORING_STAGES` (general, pre-group, group, and any future
 * adaptive stages) are scored independently on [0, 100] and combined using
 * progress-ramped stage weights normalized over active stages. Because each
 * refinement stage uses a 0 baseline for untested tendencies, losing a
 * tiebreaker or group round can never drop a tendency below an outsider it
 * beat in earlier stages.
 *
 * When at least one question is answered, final scores are normalized so the
 * top scorer equals 100%.
 *
 * @param {Record<string, number | 'skip'>} answers
 * @param {Array} [questions=ALL_QUESTIONS]
 * @param {Set<string> | string[]} [completedGroups=[]]
 */
export function calculateScores(
  answers = {},
  questions = ALL_QUESTIONS,
  completedGroups = []
) {
  const completedGroupSet = new Set(completedGroups);
  const groupsByTendency = Object.fromEntries(TENDENCIES.map((t) => [t.id, getTendencyGroups(t)]));

  const makeEntry = () => ({
    raw: 0,
    minPossible: 0,
    maxPossible: 0,
    touchCount: 0,
  });

  const stageStats = Object.fromEntries(
    SCORING_STAGES.map((stage) => [
      stage.id,
      Object.fromEntries(TENDENCIES.map((t) => [t.id, makeEntry()])),
    ])
  );
  const totalStats = Object.fromEntries(TENDENCIES.map((t) => [t.id, makeEntry()]));

  const activeScopesByStage = Object.fromEntries(
    SCORING_STAGES.map((stage) => [stage.id, new Set()])
  );
  const answeredByStageScope = Object.fromEntries(
    SCORING_STAGES.map((stage) => [stage.id, {}])
  );
  const answeredByStage = Object.fromEntries(
    SCORING_STAGES.map((stage) => [stage.id, 0])
  );

  let answeredCount = 0;
  let skippedCount = 0;

  for (const q of questions) {
    const answer = answers[q.id];
    if (answer === 'skip') {
      skippedCount += 1;
      continue;
    }
    if (typeof answer !== 'number' || !q.options[answer]) {
      continue;
    }

    const stage = SCORING_STAGES.find((s) => s.match(q));
    if (!stage) continue;

    answeredCount += 1;
    answeredByStage[stage.id] += 1;

    const scope = stage.scopeKey(q);
    activeScopesByStage[stage.id].add(scope);
    answeredByStageScope[stage.id][scope] = (answeredByStageScope[stage.id][scope] ?? 0) + 1;

    const chosenOption = q.options[answer];
    const currentStageStats = stageStats[stage.id];

    const touchedIds = new Set();
    for (const opt of q.options) {
      for (const tid of Object.keys(opt.effects || {})) {
        if (totalStats[tid]) touchedIds.add(tid);
      }
    }

    for (const tid of touchedIds) {
      let qMin = 0;
      let qMax = 0;
      for (const opt of q.options) {
        const val = opt.effects?.[tid] ?? 0;
        if (val < qMin) qMin = val;
        if (val > qMax) qMax = val;
      }

      const rawDelta = chosenOption.effects?.[tid] ?? 0;
      let delta;
      let minAdd;
      if (stage.allowNegatives) {
        if (qMin === 0 && qMax === 0) continue;
        delta = rawDelta;
        minAdd = qMin;
      } else {
        if (qMax <= 0) continue;
        delta = Math.max(0, rawDelta);
        minAdd = 0;
      }

      const totalEntry = totalStats[tid];
      totalEntry.raw += delta;
      totalEntry.minPossible += minAdd;
      totalEntry.maxPossible += qMax;
      totalEntry.touchCount += 1;

      if (stage.appliesTo(q, tid, groupsByTendency)) {
        const stEntry = currentStageStats[tid];
        stEntry.raw += delta;
        stEntry.minPossible += minAdd;
        stEntry.maxPossible += qMax;
        stEntry.touchCount += 1;
      }
    }
  }

  // Compute progress and raw effective weight for every stage
  const stageProgress = {};
  const rawStageWeights = {};
  let totalRawWeight = 0;

  for (const stage of SCORING_STAGES) {
    const activeScopes = activeScopesByStage[stage.id];
    if (activeScopes.size === 0) {
      stageProgress[stage.id] = 0;
      rawStageWeights[stage.id] = 0;
      continue;
    }

    let totalInActiveScopes = 0;
    for (const q of questions) {
      if (stage.match(q) && activeScopes.has(stage.scopeKey(q))) {
        totalInActiveScopes += 1;
      }
    }

    let answeredInActiveScopes = 0;
    for (const scope of activeScopes) {
      answeredInActiveScopes += answeredByStageScope[stage.id][scope] ?? 0;
    }

    const progress =
      totalInActiveScopes > 0 ? Math.min(1, answeredInActiveScopes / totalInActiveScopes) : 0;
    stageProgress[stage.id] = progress;

    // Base stage carries its full weight as soon as any base question is answered;
    // refinement stages ramp linearly from 0 -> stage.weight as their active scope completes.
    const effWeight = stage.isBase ? stage.weight : stage.weight * progress;
    rawStageWeights[stage.id] = effWeight;
    totalRawWeight += effWeight;
  }

  const stageWeights = Object.fromEntries(
    SCORING_STAGES.map((stage) => [
      stage.id,
      totalRawWeight > 0 ? rawStageWeights[stage.id] / totalRawWeight : 0,
    ])
  );

  const rawTendencyResults = TENDENCIES.map((t) => {
    const s = totalStats[t.id];
    const stageScores = {};
    let combined = 0;

    if (answeredCount === 0) {
      combined = 50;
      for (const stage of SCORING_STAGES) {
        stageScores[stage.id] = null;
      }
    } else {
      for (const stage of SCORING_STAGES) {
        const st = stageStats[stage.id][t.id];
        const range = st.maxPossible - st.minPossible;
        const pct = range > 0 ? ((st.raw - st.minPossible) / range) * 100 : null;
        stageScores[stage.id] =
          pct !== null ? Math.max(0, Math.min(100, Math.round(pct * 10) / 10)) : null;

        const w = stageWeights[stage.id];
        if (w > 0) {
          combined += w * (pct ?? 0);
        }
      }
    }

    return {
      ...t,
      rawScore: combined,
      stageScores,
      generalScore: stageScores.general ?? null,
      preGroupScore: stageScores['pre-group'] ?? null,
      groupRoundScore: stageScores.group ?? null,
      raw: s.raw,
      minPossible: s.minPossible,
      maxPossible: s.maxPossible,
      touchCount: s.touchCount,
      differentiated: getTendencyGroups(t).some((gid) => completedGroupSet.has(gid)),
    };
  });

  const maxRawScore = rawTendencyResults.reduce(
    (max, r) => (r.rawScore > max ? r.rawScore : max),
    0
  );

  const tendencyResults = rawTendencyResults
    .map((r) => {
      let score;
      if (answeredCount === 0) {
        score = 50;
      } else if (maxRawScore > 0) {
        score = (r.rawScore / maxRawScore) * 100;
      } else {
        score = 0;
      }
      const clamped = Math.max(0, Math.min(100, Math.round(score * 10) / 10));
      return {
        ...r,
        score: clamped,
      };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.raw - a.raw;
    });

  const byId = Object.fromEntries(tendencyResults.map((r) => [r.id, r]));

  const groupResults = TENDENCY_GROUPS.map((g) => {
    const members = (TENDENCIES_BY_GROUP[g.id] || [])
      .map((t) => byId[t.id])
      .filter(Boolean)
      .sort((a, b) => b.score - a.score);

    const top1 = members[0]?.score ?? 0;
    const top2 = members[1]?.score ?? top1;
    const avgTop2 = (top1 + top2) / 2;
    const avgAll =
      members.length > 0
        ? members.reduce((sum, m) => sum + m.score, 0) / members.length
        : 0;

    // Emphasize strongest matching tendency inside the group so niche matches
    // (like Egoism inside Anarchism) still trigger the right group drilldown.
    const score = Math.round((top1 * 0.65 + avgTop2 * 0.35) * 10) / 10;

    const groupQuestionCount = (GROUP_QUESTIONS[g.id] || []).length;
    const answeredGroupQuestions = (GROUP_QUESTIONS[g.id] || []).filter(
      (q) => typeof answers[q.id] === 'number'
    ).length;

    return {
      ...g,
      score,
      topScore: top1,
      avgScore: Math.round(avgAll * 10) / 10,
      topTendency: members[0] || null,
      members,
      groupQuestionCount,
      answeredGroupQuestions,
      completed: completedGroupSet.has(g.id),
    };
  }).sort((a, b) => b.score - a.score);

  return {
    tendencies: tendencyResults,
    groups: groupResults,
    summary: {
      answeredCount,
      skippedCount,
      stageProgress,
      stageWeights,
      groupProgress: stageProgress.group ?? 0,
      effectiveGroupWeight: stageWeights.group ?? 0,
    },
  };
}

/**
 * Ideosorter-inspired adaptive group selector.
 * Picks the strongest matching tendency group, and if the runner-up is very
 * close (within `closeMargin` points), queues both so the quiz can cleanly
 * differentiate borderline matches.
 */
export function determineNextGroups(generalResults, options = {}) {
  const { closeMargin = 7.5, maxGroups = 2 } = options;
  const { groups, summary } = generalResults;

  if (summary.answeredCount < 3 || groups.length === 0) {
    return [];
  }

  const chosen = [groups[0].id];

  for (let i = 1; i < groups.length && chosen.length < maxGroups; i++) {
    const gap = groups[0].score - groups[i].score;
    if (gap <= closeMargin) {
      chosen.push(groups[i].id);
    }
  }

  return chosen;
}

/**
 * Check if the top two close groups from the general round match a configured
 * similar pair that has 3 pre-group tiebreaker questions.
 *
 * @param {ReturnType<typeof calculateScores>} generalResults
 * @param {{ closeMargin?: number, maxGroups?: number }} [options]
 * @returns {{ id: string, groups: string[], label: string, questions: Array } | null}
 */
export function determinePreGroupTiebreaker(generalResults, options = {}) {
  const nextGroups = determineNextGroups(generalResults, options);
  if (nextGroups.length < 2) return null;
  const pairKey = [nextGroups[0], nextGroups[1]].sort().join('__');
  const entry = PRE_GROUP_BY_PAIR[pairKey];
  if (!entry || !Array.isArray(entry.questions) || entry.questions.length === 0) {
    return null;
  }
  return entry;
}

/**
 * Return the per-question impact breakdown for a single tendency.
 * Powers the "Why this score?" drawer on the results screen.
 */
export function getTendencyBreakdown(
  tendencyId,
  answers = {},
  questions = ALL_QUESTIONS
) {
  const items = [];

  for (const q of questions) {
    const answer = answers[q.id];
    if (typeof answer !== 'number' || !q.options[answer]) continue;

    const chosenOption = q.options[answer];
    const effect = chosenOption.effects?.[tendencyId] ?? 0;
    if (effect === 0) continue;

    items.push({
      questionId: q.id,
      group: q.group,
      topic: q.topic,
      prompt: q.prompt,
      chosenLabel: chosenOption.label,
      effect,
    });
  }

  return items.sort((a, b) => Math.abs(b.effect) - Math.abs(a.effect));
}

/**
 * Compact URL hash encode/decode so users can share their exact quiz results.
 */
export function encodeStateToHash({ answers, completedGroups, mode }) {
  try {
    const payload = {
      v: 1,
      m: mode || 'adaptive',
      g: Array.from(completedGroups || []),
      a: answers || {},
    };
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    const base64 = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return `#r=${base64}`;
  } catch {
    return '';
  }
}

export function decodeStateFromHash(hash) {
  if (!hash || !hash.startsWith('#r=')) return null;
  try {
    let base64 = hash.slice(3).replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) base64 += '=';
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const payload = JSON.parse(new TextDecoder().decode(bytes));
    if (!payload || typeof payload !== 'object' || !payload.a) return null;

    return {
      mode: payload.m || 'adaptive',
      completedGroups: Array.isArray(payload.g) ? payload.g : [],
      answers: payload.a,
    };
  } catch {
    return null;
  }
}
