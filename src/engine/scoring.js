import { TENDENCIES, TENDENCY_GROUPS, TENDENCIES_BY_GROUP } from '../data/tendencies.js';
import { ALL_QUESTIONS, GROUP_QUESTIONS } from '../data/questions/index.js';

export const GENERAL_ROUND_WEIGHT = 0.75; // 90 of 120 points
export const GROUP_ROUND_WEIGHT = 0.25;   // 30 of 120 points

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
 * Scoring is positive-only: negative option deltas are ignored (clamped to 0)
 * and only questions that offer a positive delta for a tendency count toward
 * its denominator.
 *
 * General-round questions and tendency-group round questions are blended with
 * a ramped group weight `w` that scales linearly from 0 to GROUP_ROUND_WEIGHT
 * (0.25) as the user answers questions in the active group round(s). Once any
 * group question is answered, untested tendencies use 0 for their group score
 * so answering anti-faction questions cannot push an in-group tendency below
 * an untouched outside tendency it beat in the general round.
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
  const groupByTendency = Object.fromEntries(TENDENCIES.map((t) => [t.id, t.group]));

  const makeEntry = () => ({
    raw: 0,
    minPossible: 0,
    maxPossible: 0,
    touchCount: 0,
  });

  const generalStats = Object.fromEntries(TENDENCIES.map((t) => [t.id, makeEntry()]));
  const groupRoundStats = Object.fromEntries(TENDENCIES.map((t) => [t.id, makeEntry()]));
  const totalStats = Object.fromEntries(TENDENCIES.map((t) => [t.id, makeEntry()]));

  let answeredCount = 0;
  let skippedCount = 0;
  const activeGroups = new Set();
  const answeredByGroup = {};

  for (const q of questions) {
    const answer = answers[q.id];
    if (answer === 'skip') {
      skippedCount += 1;
      continue;
    }
    if (typeof answer !== 'number' || !q.options[answer]) {
      continue;
    }

    answeredCount += 1;

    const chosenOption = q.options[answer];
    const isGeneralQ = q.group === 'general';
    if (!isGeneralQ) {
      activeGroups.add(q.group);
      answeredByGroup[q.group] = (answeredByGroup[q.group] ?? 0) + 1;
    }

    // Pre-compute min/max effect across options for every tendency touched by this question
    const touchedIds = new Set();
    for (const opt of q.options) {
      for (const tid of Object.keys(opt.effects || {})) {
        if (totalStats[tid]) touchedIds.add(tid);
      }
    }

    for (const tid of touchedIds) {
      let qMax = 0;
      for (const opt of q.options) {
        const val = opt.effects?.[tid] ?? 0;
        if (val > qMax) qMax = val;
      }

      if (qMax <= 0) continue;

      const delta = Math.max(0, chosenOption.effects?.[tid] ?? 0);

      const totalEntry = totalStats[tid];
      totalEntry.raw += delta;
      totalEntry.maxPossible += qMax;
      totalEntry.touchCount += 1;

      if (isGeneralQ) {
        const genEntry = generalStats[tid];
        genEntry.raw += delta;
        genEntry.maxPossible += qMax;
        genEntry.touchCount += 1;
      } else if (groupByTendency[tid] === q.group) {
        // Only apply in-depth group round deltas to tendencies in that group
        const grpEntry = groupRoundStats[tid];
        grpEntry.raw += delta;
        grpEntry.maxPossible += qMax;
        grpEntry.touchCount += 1;
      }
    }
  }

  // Ramp group weight linearly from 0 -> GROUP_ROUND_WEIGHT as active group questions are answered
  let activeGroupTotal = 0;
  let answeredGroupTotal = 0;
  if (activeGroups.size > 0) {
    for (const q of questions) {
      if (activeGroups.has(q.group)) {
        activeGroupTotal += 1;
      }
    }
    for (const gid of activeGroups) {
      answeredGroupTotal += answeredByGroup[gid] ?? 0;
    }
  }
  const groupProgress =
    activeGroupTotal > 0 ? Math.min(1, answeredGroupTotal / activeGroupTotal) : 0;
  const effectiveGroupWeight = GROUP_ROUND_WEIGHT * groupProgress;
  const effectiveGeneralWeight = 1 - effectiveGroupWeight;

  const rawTendencyResults = TENDENCIES.map((t) => {
    const g = generalStats[t.id];
    const gr = groupRoundStats[t.id];
    const s = totalStats[t.id];

    const gRange = g.maxPossible - g.minPossible;
    const grRange = gr.maxPossible - gr.minPossible;

    const generalPct = gRange > 0 ? ((g.raw - g.minPossible) / gRange) * 100 : null;
    const groupPct = grRange > 0 ? ((gr.raw - gr.minPossible) / grRange) * 100 : null;

    let combined;
    if (answeredCount === 0) {
      combined = 50;
    } else if (generalPct !== null && effectiveGroupWeight > 0) {
      combined = effectiveGeneralWeight * generalPct + effectiveGroupWeight * (groupPct ?? 0);
    } else if (generalPct !== null) {
      combined = generalPct;
    } else if (groupPct !== null) {
      combined = groupPct;
    } else {
      combined = 0;
    }

    const roundedGeneral =
      generalPct !== null ? Math.max(0, Math.min(100, Math.round(generalPct * 10) / 10)) : null;
    const roundedGroup =
      groupPct !== null ? Math.max(0, Math.min(100, Math.round(groupPct * 10) / 10)) : null;

    return {
      ...t,
      rawScore: combined,
      generalScore: roundedGeneral,
      groupRoundScore: roundedGroup,
      raw: s.raw,
      minPossible: s.minPossible,
      maxPossible: s.maxPossible,
      touchCount: s.touchCount,
      differentiated: completedGroupSet.has(t.group),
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
      groupProgress,
      effectiveGroupWeight,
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
