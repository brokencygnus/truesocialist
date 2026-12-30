import assert from 'node:assert/strict';
import { TENDENCY_GROUPS, TENDENCIES, GROUP_MAP, TENDENCY_MAP } from '../src/data/tendencies.js';
import {
  GENERAL_QUESTIONS,
  PRE_GROUP_QUESTIONS,
  SIMILAR_GROUP_PAIRS,
  PRE_GROUP_BY_PAIR,
  GROUP_QUESTIONS,
  ALL_QUESTIONS,
} from '../src/data/questions/index.js';
import {
  calculateScores,
  determineNextGroups,
  determinePreGroupTiebreaker,
  getTendencyBreakdown,
  encodeStateToHash,
  decodeStateFromHash,
  orderGeneralQuestions,
  GENERAL_ROUND_WEIGHT,
  GROUP_ROUND_WEIGHT,
} from '../src/engine/scoring.js';

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`  PASS  ${name}`);
}

console.log('Running TrueSocialist validation suite...\n');

test('all 63 tendencies belong to a valid group with unique IDs', () => {
  assert.equal(TENDENCIES.length, 63);
  const seen = new Set();
  for (const t of TENDENCIES) {
    assert.ok(!seen.has(t.id), `Duplicate tendency id: ${t.id}`);
    seen.add(t.id);
    assert.ok(GROUP_MAP[t.group], `Invalid group "${t.group}" for tendency "${t.id}"`);
    if (t.groups) {
      assert.ok(Array.isArray(t.groups) && t.groups.length >= 2, `Invalid groups array on ${t.id}`);
      for (const gid of t.groups) {
        assert.ok(GROUP_MAP[gid], `Invalid group "${gid}" in groups[] for "${t.id}"`);
      }
    }
    assert.ok(t.name && t.summary && t.theorists?.length > 0, `Incomplete metadata for ${t.id}`);
    if (t.fallbackFor) {
      assert.ok(Array.isArray(t.fallbackFor) && t.fallbackFor.length >= 2, `Invalid fallbackFor on ${t.id}`);
      for (const cid of t.fallbackFor) {
        assert.ok(TENDENCY_MAP[cid], `Unknown fallbackFor child "${cid}" on "${t.id}"`);
      }
    }
  }
});

test('all tendency groups have differentiation questions', () => {
  for (const g of TENDENCY_GROUPS) {
    const qs = GROUP_QUESTIONS[g.id];
    assert.ok(Array.isArray(qs) && qs.length >= 4, `Group ${g.id} needs >= 4 questions`);
  }
});

test('every question has unique ID, >= 2 options, and only references valid tendency IDs', () => {
  const seenQ = new Set();
  for (const q of ALL_QUESTIONS) {
    assert.ok(!seenQ.has(q.id), `Duplicate question id: ${q.id}`);
    seenQ.add(q.id);
    assert.ok(q.prompt && q.topic, `Missing prompt/topic on ${q.id}`);
    assert.ok(Array.isArray(q.options) && q.options.length >= 2, `Too few options on ${q.id}`);
    for (const [idx, opt] of q.options.entries()) {
      assert.ok(opt.label && opt.label.length > 5, `Empty label on ${q.id}[${idx}]`);
      const keys = Object.keys(opt.effects || {});
      assert.ok(keys.length > 0, `No effects on ${q.id}[${idx}]`);
      for (const tid of keys) {
        assert.ok(TENDENCY_MAP[tid], `Unknown tendency "${tid}" referenced in ${q.id}[${idx}]`);
        assert.equal(typeof opt.effects[tid], 'number', `Non-numeric delta for ${tid} in ${q.id}[${idx}]`);
      }
    }
  }
});

test('every single tendency is #1 when choosing its highest-delta option on all questions', () => {
  for (const target of TENDENCIES) {
    const answers = {};
    for (const q of ALL_QUESTIONS) {
      let bestIdx = 0;
      let bestVal = -Infinity;
      for (let i = 0; i < q.options.length; i++) {
        const val = q.options[i].effects?.[target.id] ?? 0;
        if (val > bestVal) {
          bestVal = val;
          bestIdx = i;
        }
      }
      answers[q.id] = bestIdx;
    }

    const generalRes = calculateScores(answers, GENERAL_QUESTIONS, []);
    const nextGroups = determineNextGroups(generalRes);
    const targetGroups = Array.isArray(target.groups) && target.groups.length > 0 ? target.groups : [target.group];
    assert.ok(
      nextGroups.some((gid) => targetGroups.includes(gid)),
      `Adaptive routing missed group "${targetGroups.join('/')}" for ideal persona "${target.id}" (got: ${nextGroups.join(', ')})`
    );

    const fullRes = calculateScores(answers, ALL_QUESTIONS, nextGroups);
    assert.equal(
      fullRes.tendencies[0].id,
      target.id,
      `Expected "${target.id}" to win #1, got "${fullRes.tendencies[0].id}" (${fullRes.tendencies[0].score}% vs ${fullRes.tendencies.find((x) => x.id === target.id).score}%)`
    );
  }
});

test('getTendencyBreakdown returns per-question effects sorted by magnitude', () => {
  const q = GENERAL_QUESTIONS[0];
  const answers = { [q.id]: 0 };
  const breakdown = getTendencyBreakdown('arml-hoxhaism', answers, [q]);
  assert.equal(breakdown.length, 1);
  assert.equal(breakdown[0].questionId, q.id);
  assert.equal(breakdown[0].effect, q.options[0].effects['arml-hoxhaism']);
});

test('skip answers do not alter compatibility scores', () => {
  const res = calculateScores({ 'gen-state': 'skip', 'gen-party': 'skip' }, GENERAL_QUESTIONS);
  assert.equal(res.summary.answeredCount, 0);
  assert.equal(res.summary.skippedCount, 2);
  for (const t of res.tendencies) {
    assert.equal(t.score, 50);
  }
});

test('URL hash serialization round-trips cleanly', () => {
  const input = {
    mode: 'adaptive',
    completedGroups: ['left-communism'],
    answers: { 'gen-state': 1, 'gen-party': 'skip', 'lc-party-need': 2 },
  };
  const hash = encodeStateToHash(input);
  assert.ok(hash.startsWith('#r='));
  const decoded = decodeStateFromHash(hash);
  assert.deepEqual(decoded, input);
});

test('orderGeneralQuestions covers all tendencies early in the general round', () => {
  const ordered = orderGeneralQuestions(GENERAL_QUESTIONS);
  assert.equal(ordered.length, GENERAL_QUESTIONS.length);
  const seenIds = new Set(ordered.map((q) => q.id));
  assert.equal(seenIds.size, GENERAL_QUESTIONS.length);

  // Every tendency touched in general questions should appear well before Q19
  const firstSeen = new Map();
  ordered.forEach((q, idx) => {
    for (const opt of q.options) {
      for (const [tid, val] of Object.entries(opt.effects || {})) {
        if (val !== 0 && !firstSeen.has(tid)) firstSeen.set(tid, idx + 1);
      }
    }
  });
  const latestFirstSeen = Math.max(...firstSeen.values());
  assert.ok(
    latestFirstSeen <= 12,
    `Expected all general-touched tendencies to appear by Q12, latest was Q${latestFirstSeen}`
  );
});

test('group round ramps linearly from 0% to 25% with zero baseline and normalizes top scorer to 100%', () => {
  assert.equal(GENERAL_ROUND_WEIGHT, 0.75);
  assert.equal(GROUP_ROUND_WEIGHT, 0.25);

  const lcQuestions = GROUP_QUESTIONS['left-communism'];
  const answers = {};
  for (const q of GENERAL_QUESTIONS) answers[q.id] = 0;

  const generalOnly = calculateScores(answers, GENERAL_QUESTIONS, []);
  assert.equal(generalOnly.summary.effectiveGroupWeight, 0);
  assert.equal(generalOnly.tendencies[0].score, 100);

  // Mid-round ramp: answer half the left-communism group questions
  const halfCount = Math.floor(lcQuestions.length / 2);
  for (let i = 0; i < halfCount; i++) answers[lcQuestions[i].id] = 0;
  const midRound = calculateScores(answers, [...GENERAL_QUESTIONS, ...lcQuestions], []);
  assert.ok(
    midRound.summary.effectiveGroupWeight > 0 &&
      midRound.summary.effectiveGroupWeight < GROUP_ROUND_WEIGHT,
    `Expected partial group weight mid-round, got ${midRound.summary.effectiveGroupWeight}`
  );
  assert.equal(midRound.tendencies[0].score, 100);

  // Answer all left-communism group questions
  for (const q of lcQuestions) answers[q.id] = 0;
  const withLcGroup = calculateScores(answers, [...GENERAL_QUESTIONS, ...lcQuestions], ['left-communism']);
  assert.equal(withLcGroup.summary.effectiveGroupWeight, GROUP_ROUND_WEIGHT);
  assert.equal(withLcGroup.tendencies[0].score, 100);

  // Untested group tendency uses 0 for the 25% group component
  const anarcho = withLcGroup.tendencies.find((t) => t.id === 'anarcho-communism');
  assert.equal(anarcho.groupRoundScore, null);
  assert.ok(Math.abs(anarcho.rawScore - 0.75 * anarcho.generalScore) <= 0.11);

  // Tendency inside the answered group blends 75% general + 25% own group round
  const bordiga = withLcGroup.tendencies.find((t) => t.id === 'programma-bordigism');
  assert.ok(bordiga.generalScore !== null && bordiga.groupRoundScore !== null);
  const expectedRaw = 0.75 * bordiga.generalScore + 0.25 * bordiga.groupRoundScore;
  assert.ok(Math.abs(bordiga.rawScore - expectedRaw) <= 0.11, `Expected rawScore ~${expectedRaw}, got ${bordiga.rawScore}`);
});

test('anti-bordigist left-communism answers do not drop bordigism below lower general outsider', () => {
  const lcQuestions = GROUP_QUESTIONS['left-communism'];
  const answers = {};
  for (const q of GENERAL_QUESTIONS) {
    let bestIdx = 0;
    let bestVal = -Infinity;
    for (let i = 0; i < q.options.length; i++) {
      const val = q.options[i].effects?.['programma-bordigism'] ?? 0;
      if (val > bestVal) {
        bestVal = val;
        bestIdx = i;
      }
    }
    answers[q.id] = bestIdx;
  }

  for (const q of lcQuestions) {
    let worstIdx = 0;
    let worstVal = Infinity;
    for (let i = 0; i < q.options.length; i++) {
      const val = q.options[i].effects?.['programma-bordigism'] ?? 0;
      if (val < worstVal) {
        worstVal = val;
        worstIdx = i;
      }
    }
    answers[q.id] = worstIdx;
  }

  const res = calculateScores(answers, [...GENERAL_QUESTIONS, ...lcQuestions], ['left-communism']);
  const bordiga = res.tendencies.find((t) => t.id === 'programma-bordigism');
  const gonzalo = res.tendencies.find((t) => t.id === 'mlmpm-gonzaloism');
  assert.ok(
    bordiga.score >= gonzalo.score,
    `Expected bordigism (${bordiga.score}%) >= outsider gonzaloism (${gonzalo.score}%)`
  );
  assert.equal(res.tendencies[0].score, 100);
});

test('general stage applies negative deltas while refinement stages stay positive-only', () => {
  // General question: opt 0 gives programma-bordigism +2 and anarcho-communism -3
  const genQ = GENERAL_QUESTIONS[0];
  const genRes = calculateScores({ [genQ.id]: 0 }, [genQ], []);
  const ancom = genRes.tendencies.find((t) => t.id === 'anarcho-communism');
  const bordigaGen = genRes.tendencies.find((t) => t.id === 'programma-bordigism');
  assert.equal(ancom.raw, -3);
  assert.equal(ancom.minPossible, -3);
  assert.equal(ancom.score, 0);
  assert.equal(bordigaGen.raw, 2);
  assert.equal(bordigaGen.minPossible, -3);

  // Group question: opt 2 gives programma-bordigism -4 and council-unitarian +4
  const lcQ = GROUP_QUESTIONS['left-communism'][0];
  const grpRes = calculateScores({ [lcQ.id]: 2 }, [lcQ], ['left-communism']);
  const bordiga = grpRes.tendencies.find((t) => t.id === 'programma-bordigism');
  const unitarian = grpRes.tendencies.find((t) => t.id === 'council-unitarian');
  assert.equal(bordiga.raw, 0);
  assert.equal(bordiga.minPossible, 0);
  assert.equal(bordiga.score, 0);
  assert.equal(unitarian.raw, 4);
  assert.equal(unitarian.score, 100);

  // Pre-group tiebreaker question: negative deltas ignored too
  const pgQ = PRE_GROUP_QUESTIONS[0];
  const pgNegIdx = pgQ.options.findIndex((o) =>
    Object.values(o.effects || {}).some((v) => v < 0)
  );
  const [negTid] = Object.entries(pgQ.options[pgNegIdx].effects).find(([, v]) => v < 0);
  const pgRes = calculateScores({ [pgQ.id]: pgNegIdx }, [pgQ], []);
  const pgTendency = pgRes.tendencies.find((t) => t.id === negTid);
  assert.equal(pgTendency.raw, 0);
  assert.equal(pgTendency.minPossible, 0);
});

test('pre-group tiebreaker pairs have 3 questions each and route cleanly', () => {
  assert.equal(SIMILAR_GROUP_PAIRS.length, 11);
  for (const pair of SIMILAR_GROUP_PAIRS) {
    assert.equal(pair.groups.length, 2);
    assert.notEqual(pair.groups[0], pair.groups[1]);
    assert.ok(GROUP_MAP[pair.groups[0]], `Unknown group ${pair.groups[0]} in ${pair.id}`);
    assert.ok(GROUP_MAP[pair.groups[1]], `Unknown group ${pair.groups[1]} in ${pair.id}`);
    const key = [...pair.groups].sort().join('__');
    const entry = PRE_GROUP_BY_PAIR[key];
    assert.ok(entry && entry.questions.length === 3, `Pair ${pair.id} needs exactly 3 questions`);
    for (const q of entry.questions) {
      assert.equal(q.group, 'pre-group');
    }
  }

  // Matches configured pair regardless of order
  const closeSimilar = {
    summary: { answeredCount: 24 },
    groups: [
      { id: 'maoist', score: 92 },
      { id: 'ml-family', score: 88 },
      { id: 'trotskyism', score: 60 },
    ],
  };
  const tie = determinePreGroupTiebreaker(closeSimilar);
  assert.ok(tie, 'Expected tiebreaker for maoist + ml-family');
  assert.equal(tie.questions.length, 3);

  // Ignores pairs not in SIMILAR_GROUP_PAIRS
  const closeUnlisted = {
    summary: { answeredCount: 24 },
    groups: [
      { id: 'ml-family', score: 90 },
      { id: 'post-left-anarchism', score: 87 },
    ],
  };
  assert.equal(determinePreGroupTiebreaker(closeUnlisted), null);

  // Ignores non-close results
  const clearWinner = {
    summary: { answeredCount: 24 },
    groups: [
      { id: 'maoist', score: 95 },
      { id: 'ml-family', score: 70 },
    ],
  };
  assert.equal(determinePreGroupTiebreaker(clearWinner), null);

  // Pre-group questions score in their own refinement stage without triggering group weight ramp
  const pgQ = PRE_GROUP_QUESTIONS[0];
  const pgRes = calculateScores({ [pgQ.id]: 0 }, [pgQ], []);
  assert.equal(pgRes.summary.effectiveGroupWeight, 0);
  assert.ok(pgRes.summary.stageWeights['pre-group'] === 1);
  assert.ok(pgRes.tendencies[0].score === 100);
});

test('losing a pre-group tiebreaker does not bury the losing group below lower general outsiders', () => {
  const mlTrotQs = PRE_GROUP_BY_PAIR['ml-family__trotskyism'].questions;
  const answers = {};

  // Build general answers aligned with marxism-leninism (high ML, lower anarchism)
  for (const q of GENERAL_QUESTIONS) {
    let bestIdx = 0;
    let bestVal = -Infinity;
    for (let i = 0; i < q.options.length; i++) {
      const val = q.options[i].effects?.['marxism-leninism'] ?? 0;
      if (val > bestVal) {
        bestVal = val;
        bestIdx = i;
      }
    }
    answers[q.id] = bestIdx;
  }

  const beforeTie = calculateScores(answers, GENERAL_QUESTIONS, []);
  const mlBefore = beforeTie.tendencies.find((t) => t.id === 'marxism-leninism');
  const ancomBefore = beforeTie.tendencies.find((t) => t.id === 'anarcho-communism');
  assert.ok(mlBefore.score > ancomBefore.score);

  // Answer 100% Trotskyism (0% ML) on all 3 ML vs. Trotskyism tiebreaker questions
  for (const q of mlTrotQs) {
    let bestIdx = 0;
    let bestVal = -Infinity;
    for (let i = 0; i < q.options.length; i++) {
      const val = q.options[i].effects?.['orthodox-trotskyism'] ?? 0;
      if (val > bestVal) {
        bestVal = val;
        bestIdx = i;
      }
    }
    answers[q.id] = bestIdx;
  }

  const afterTie = calculateScores(answers, [...GENERAL_QUESTIONS, ...mlTrotQs], []);
  const mlAfter = afterTie.tendencies.find((t) => t.id === 'marxism-leninism');
  const ancomAfter = afterTie.tendencies.find((t) => t.id === 'anarcho-communism');
  const trotAfter = afterTie.tendencies.find((t) => t.id === 'orthodox-trotskyism');

  assert.ok(
    mlAfter.score > ancomAfter.score,
    `Expected ML (${mlAfter.score}%) to remain above Anarcho-Communism (${ancomAfter.score}%) after losing tiebreaker`
  );
  assert.ok(
    afterTie.summary.stageWeights['pre-group'] > 0 && afterTie.summary.stageWeights.group === 0,
    'Expected active pre-group weight with zero group weight'
  );
  assert.ok(
    trotAfter.preGroupScore === 100 && mlAfter.preGroupScore === 0,
    `Expected trot preGroupScore 100 and ML 0, got ${trotAfter.preGroupScore} / ${mlAfter.preGroupScore}`
  );
});

console.log(`\nAll ${passed} checks passed! (${TENDENCIES.length} tendencies, ${TENDENCY_GROUPS.length} groups, ${GENERAL_QUESTIONS.length} general + ${PRE_GROUP_QUESTIONS.length} pre-group + ${ALL_QUESTIONS.length - GENERAL_QUESTIONS.length - PRE_GROUP_QUESTIONS.length} group questions)`);
