/**
 * Tendency Group Questions: Maoism & Protracted People’s War
 */
export const MAOIST_QUESTIONS = [
  {
    id: 'mao-ppw-universality',
    group: 'maoist',
    topic: 'Protracted People’s War',
    prompt: 'Is Protracted People’s War (PPW) universally applicable, including in industrialized imperialist countries?',
    options: [
      {
        label:
          'Yes—PPW is a universal military-political law of MLM applicable in every country, modified only in form, not essence.',
        effects: {
          'mlmpm-gonzaloism': 4,
          mlm: 2,
          'mlmpm-sisonite': -3,
        },
      },
      {
        label:
          'No—PPW belongs primarily to semi-colonial, semi-feudal countries. Imperialist cores require urban mass organizing and insurrection.',
        effects: {
          'mlmpm-sisonite': 4,
          mlm: 1,
          'mlmpm-gonzaloism': -3,
        },
      },
      {
        label:
          'Partially—the strategic logic of building base areas matters everywhere, though concrete application must remain flexible.',
        effects: {
          mlm: 3,
          'mlmpm-sisonite': 1,
          'mlmpm-gonzaloism': -1,
        },
      },
      {
        label:
          'PPW must be fused with urban insurrection, tactical flexibility, and mass political competition depending on local balance of forces.',
        effects: {
          'prachanda-path': 4,
          'ml-mzt': 2,
          'mlmpm-gonzaloism': -3,
          'maoism-third-worldism': -2,
        },
      },
      {
        label:
          'PPW is decisive in the exploited Third World—imperialist cores lack a revolutionary proletariat and cannot simply copy rural guerrilla war.',
        effects: {
          'maoism-third-worldism': 4,
          'ml-mzt': 1,
          'mlmpm-gonzaloism': -2,
        },
      },
    ],
  },
  {
    id: 'mao-jefatura',
    group: 'maoist',
    topic: 'Leadership & Militarization',
    prompt: 'How do you view the concepts of "jefatura" (a single supreme guiding leadership) and total militarization of the party?',
    options: [
      {
        label:
          'Essential—a single recognized leader embodying the ideology and a fully militarized party steel the revolution against revisionism.',
        effects: {
          'mlmpm-gonzaloism': 4,
          mlm: -1,
          'mlmpm-sisonite': -3,
        },
      },
      {
        label:
          'Dangerous—they encourage ultra-leftism, personality cults, and isolation from the masses. Collective leadership and mass work come first.',
        effects: {
          'mlmpm-sisonite': 4,
          mlm: 2,
          'mlmpm-gonzaloism': -4,
        },
      },
      {
        label:
          'Mao’s core framework of collective democratic centralism and concrete mass leadership is enough—reject both jefatura dogma and excessive militarization.',
        effects: {
          'ml-mzt': 4,
          'prachanda-path': 3,
          'maoism-third-worldism': 1,
          'mlmpm-gonzaloism': -4,
        },
      },
    ],
  },
  {
    id: 'mao-united-front',
    group: 'maoist',
    topic: 'National Democratic Front',
    prompt: 'What role should broad legal mass organizations and cross-class united fronts play alongside armed struggle?',
    options: [
      {
        label:
          'Central—a broad National Democratic Front unites workers, peasants, petty bourgeoisie, and patriotic forces around concrete demands.',
        effects: {
          'mlmpm-sisonite': 4,
          mlm: 1,
          'mlmpm-gonzaloism': -3,
        },
      },
      {
        label:
          'Very limited—excessive legalism breeds reformism and exposes cadres. The armed struggle must dominate every other task.',
        effects: {
          'mlmpm-gonzaloism': 4,
          'mlmpm-sisonite': -3,
        },
      },
      {
        label:
          'Balance both dynamically according to the stage of the mass line and two-line struggle.',
        effects: {
          mlm: 3,
          'mlmpm-sisonite': 1,
          'ml-mzt': 2,
          'prachanda-path': 2,
        },
      },
      {
        label:
          'Build anti-imperialist united fronts primarily among Third World peoples and oppressed nations, rather than relying on imperialist-core labor unions.',
        effects: {
          'maoism-third-worldism': 4,
          'ml-mzt': 1,
          'mlmpm-gonzaloism': -2,
        },
      },
    ],
  },
  {
    id: 'mao-pcp-legacy',
    group: 'maoist',
    topic: 'Synthesizing MLM',
    prompt: 'How do you regard Abimael Guzmán’s (Chairman Gonzalo) synthesis of MLM as a third stage of Marxism?',
    options: [
      {
        label:
          'Principally Maoism—Gonzalo gave the definitive formulation of MLM and its universally valid guiding thought.',
        effects: {
          'mlmpm-gonzaloism': 4,
          mlm: 1,
          'mlmpm-sisonite': -3,
        },
      },
      {
        label:
          'Respect Mao’s contributions deeply, but reject Gonzalo’s dogmatic "principally Maoism" and his destructive tactics against other leftists.',
        effects: {
          'mlmpm-sisonite': 4,
          mlm: 2,
          'mlmpm-gonzaloism': -4,
        },
      },
      {
        label:
          'MLM is indeed the third stage, but no single party or person outside Mao holds a monopoly on applying it.',
        effects: {
          mlm: 4,
          'mlmpm-gonzaloism': -2,
          'prachanda-path': 2,
          'maoism-third-worldism': 2,
        },
      },
      {
        label:
          'No need to adopt Gonzalo’s "MLM" synthesis at all—classical Marxism-Leninism-Mao Zedong Thought remains the clearest anti-revisionist guide.',
        effects: {
          'ml-mzt': 4,
          'maoism-third-worldism': 1,
          'mlmpm-gonzaloism': -4,
          'mlmpm-sisonite': -1,
        },
      },
    ],
  },
  {
    id: 'mao-mzt-vs-mlm',
    group: 'maoist',
    topic: 'MZT vs. Universal MLM',
    prompt: 'Is Mao’s contribution a distinct, universally applicable "third stage" of Marxism (MLM), or primarily an application of ML to specific conditions (MZT)?',
    options: [
      {
        label:
          'A distinct, higher, universal third stage (MLM) whose core breakthroughs apply across the globe.',
        effects: {
          mlm: 3,
          'mlmpm-gonzaloism': 3,
          'mlmpm-sisonite': 2,
          'ml-mzt': -4,
        },
      },
      {
        label:
          'A brilliant, anti-revisionist application of Marxism-Leninism to China and semi-feudal societies (MZT)—not a universal third stage replacing ML.',
        effects: {
          'ml-mzt': 4,
          mlm: -1,
          'mlmpm-gonzaloism': -4,
          'mlmpm-sisonite': -2,
        },
      },
    ],
  },
  {
    id: 'mao-first-world-labor',
    group: 'maoist',
    topic: 'Labor Aristocracy & Global South',
    prompt: 'Are workers in imperialist ("First World") countries a reliable revolutionary force, or largely bought off as a labor aristocracy?',
    options: [
      {
        label:
          'Primarily a labor aristocracy benefiting from imperialist super-profits; the real revolutionary vanguard and contradiction lie in the Third World.',
        effects: {
          'maoism-third-worldism': 4,
          'mlmpm-gonzaloism': -2,
          'mlmpm-sisonite': -2,
          'ml-mzt': -2,
          'prachanda-path': -2,
        },
      },
      {
        label:
          'No—workers in the imperialist core are still exploited and must be organized into revolutionary struggle alongside the Global South.',
        effects: {
          'mlmpm-sisonite': 2,
          'mlmpm-gonzaloism': 2,
          'ml-mzt': 2,
          mlm: 2,
          'prachanda-path': 1,
          'maoism-third-worldism': -4,
        },
      },
    ],
  },
  {
    id: 'mao-multiparty-transition',
    group: 'maoist',
    topic: 'Multiparty Competition & Transition',
    prompt: 'Should a Maoist movement combine armed struggle with tactical flexibility and multiparty democratic competition during the transition?',
    options: [
      {
        label:
          'Yes—combining PPW with urban insurrection and competitive multiparty democracy helps prevent bureaucratic degeneration and wins broad legitimacy.',
        effects: {
          'prachanda-path': 4,
          'ml-mzt': 1,
          'mlmpm-gonzaloism': -4,
          'maoism-third-worldism': -3,
        },
      },
      {
        label:
          'No—entering bourgeois multiparty competition inevitably leads to capitulation, disarmament, and liquidation of the revolutionary line.',
        effects: {
          'mlmpm-gonzaloism': 3,
          'mlmpm-sisonite': 2,
          'maoism-third-worldism': 2,
          mlm: 2,
          'prachanda-path': -4,
        },
      },
    ],
  },
];

/* RUNNING STATS:START (auto-generated by: npm run stats:update)
 * File: Maoist (7 questions)
 * Peer avg: 6.7 touches | 30.0 range
 *
 * Tendency               FileQs FileAvg  File%  AllQs  AllAvg   All%  Flag
 * ------------------------------------------------------------------------------
 * prachanda-path              6   +2.30  37.7%     23  +11.35  29.4%  OK
 * maoism-third-worldism       6   +1.98  42.2%     22   +8.26  33.7%  OK
 * mlm                         7   +7.28  44.2%     26  +13.57  32.7%  OK
 * ml-mzt                      7   +4.18  40.7%     24  +14.52  31.7%  OK
 * mlmpm-sisonite              7   +2.23  48.0%     24   +8.71  37.2%  OK
 * mlmpm-gonzaloism            7   -5.08  39.4%     25   -4.53  41.6%  OVER
 * RUNNING STATS:END */
