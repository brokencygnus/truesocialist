/**
 * Tendency Group Questions: Post-Left & Insurrectionary Anarchism
 */
export const POST_LEFT_ANARCHISM_QUESTIONS = [
  {
    id: 'pl-horizon',
    group: 'post-left-anarchism',
    topic: 'Victory & Teleology',
    prompt: 'Do you expect rebellion to culminate in a victorious, stable free society?',
    options: [
      {
        label:
          'Yes. Decentralized attacks and informal affinity groups can trigger a generalized insurrection that breaks the state and capitalism open.',
        effects: {
          'insurrectionary-anarchism': 4,
          'post-left-anarchism': 1,
          'anarcho-nihilism': -3,
        },
      },
      {
        label:
          'No. Promises of historical progress, utopia, or guaranteed victory are myths; we confront the existing order here and now without redemptive blueprints.',
        effects: {
          'anarcho-nihilism': 4,
          'post-left-anarchism': 2,
          egoism: 1,
          'insurrectionary-anarchism': -2,
        },
      },
      {
        label:
          'I reject the question of "building the Left’s utopia." What matters is immediate, self-directed desire and breaking with political mediation today.',
        effects: {
          'post-left-anarchism': 4,
          egoism: 2,
          'anarcho-nihilism': 1,
        },
      },
      {
        label:
          'Liberation requires the collapse or abandonment of industrial civilization itself so small, egalitarian, non-domesticated bands can live again.',
        effects: {
          'anarcho-primitivism': 4,
          'anarcho-nihilism': 1,
          'insurrectionary-anarchism': -1,
        },
      },
    ],
  },
  {
    id: 'pl-core-enemy',
    group: 'post-left-anarchism',
    topic: 'Primary Target of Critique',
    prompt: 'Beyond capitalism and the state, what abstraction or structure do you attack first?',
    options: [
      {
        label:
          'Sacred moral abstractions ("duty," "society," "humanity," or even "the revolution") that subordinate living individuals to fixed ghosts in the mind.',
        effects: {
          egoism: 4,
          'post-left-anarchism': 2,
          'anarcho-nihilism': 1,
        },
      },
      {
        label:
          'Agriculture, symbolic culture, technology, and industrial civilization itself as the root of alienation and domination.',
        effects: {
          'anarcho-primitivism': 4,
          'anarcho-nihilism': 1,
          egoism: -1,
        },
      },
      {
        label:
          'The Left’s organizational machinery: workerism, ideology, activist guilt, unions, and mediation that manage dissent instead of releasing it.',
        effects: {
          'post-left-anarchism': 4,
          'anarcho-nihilism': 1,
          'insurrectionary-anarchism': 1,
        },
      },
      {
        label:
          'Physical infrastructure of control (banks, logistics, prisons, policing) hit directly by informal affinity groups without waiting for mass consensus.',
        effects: {
          'insurrectionary-anarchism': 4,
          'anarcho-nihilism': 2,
        },
      },
    ],
  },
  {
    id: 'pl-practice',
    group: 'post-left-anarchism',
    topic: 'Form of Activity',
    prompt: 'Which mode of activity best matches your politics?',
    options: [
      {
        label:
          'Temporary, voluntary associations of individuals acting solely for their own shared enjoyment, interest, and autonomy.',
        effects: {
          egoism: 4,
          'post-left-anarchism': 1,
          'anarchism-wo-adj': 1,
        },
      },
      {
        label:
          'Informal affinity groups carrying out direct attack, sabotage, and street revolt while refusing permanent federations and spokespeople.',
        effects: {
          'insurrectionary-anarchism': 4,
          'anarcho-nihilism': 2,
        },
      },
      {
        label:
          'Rewilding, abandoning industrial comforts, and unlearning domesticated social roles in favor of face-to-face subsistence.',
        effects: {
          'anarcho-primitivism': 4,
        },
      },
      {
        label:
          'No single prescription. Drop rigid ideological labels and let rebels combine anti-work refusal, informal networks, and direct action as they see fit.',
        effects: {
          'anarchism-wo-adj': 4,
          'post-left-anarchism': 3,
          egoism: 1,
        },
      },
    ],
  },
  {
    id: 'pl-hope-ethics',
    group: 'post-left-anarchism',
    topic: 'Morality & Hope',
    prompt: 'What role should morality and optimism play in anti-authoritarian struggle?',
    options: [
      {
        label:
          'Throw out universal morality completely. Act from your own will and affinity without asking permission from duty or conscience.',
        effects: {
          egoism: 4,
          'post-left-anarchism': 2,
        },
      },
      {
        label:
          'Reject both moralizing guilt and false optimism. Embrace defiance for its own dignity, even without believing a clean victory awaits.',
        effects: {
          'anarcho-nihilism': 4,
          'post-left-anarchism': 1,
          'insurrectionary-anarchism': -1,
        },
      },
      {
        label:
          'Refuse sacrificial activism, yet stay committed to concrete joy and the possibility that wildcat revolt can spread unpredictably.',
        effects: {
          'insurrectionary-anarchism': 4,
          'post-left-anarchism': 2,
          'anarcho-nihilism': -2,
        },
      },
      {
        label:
          'Stay agnostic toward strict philosophical labels. What counts is refusing hierarchy and preserving room for autonomous experimentation.',
        effects: {
          'anarchism-wo-adj': 4,
          'post-left-anarchism': 1,
        },
      },
    ],
  },
  {
    id: 'pl-civilization',
    group: 'post-left-anarchism',
    topic: 'Technology & Civilization',
    prompt: 'Can liberated individuals keep industrial technology, factories, and mass cities?',
    options: [
      {
        label:
          'No. Industrial infrastructure inherently requires hierarchy, extraction, and alienated labor regardless of who claims to manage it.',
        effects: {
          'anarcho-primitivism': 4,
          'anarcho-nihilism': 1,
          'post-left-anarchism': 1,
        },
      },
      {
        label:
          'Attack or abandon whatever cages you, and treat tools purely as disposable instruments rather than sacred progress or pure evil.',
        effects: {
          egoism: 3,
          'post-left-anarchism': 3,
          'anarchism-wo-adj': 2,
          'anarcho-primitivism': -2,
        },
      },
      {
        label:
          'Sabotage the infrastructure of policing, finance, and surveillance right now without drafting a master plan for future technology.',
        effects: {
          'insurrectionary-anarchism': 4,
          'anarcho-nihilism': 2,
        },
      },
    ],
  },
];

/* RUNNING STATS:START (auto-generated by: npm run stats:update)
 * File: Post-Left Anarchism (5 questions)
 * Peer avg: 4.5 touches | 17.3 range
 *
 * Tendency               FileQs FileAvg  File%  AllQs  AllAvg   All%  Flag
 * ------------------------------------------------------------------------------
 * anarchism-wo-adj            3   +2.92  29.2%     39  +32.20  37.5%  UNDER
 * anarcho-primitivism         4   +3.67  31.5%     25   +8.57  40.2%  OK
 * post-left-anarchism         5   +7.08  44.3%     26  +15.50  44.8%  OK
 * egoism                      5   +4.75  31.9%     26   +9.50  40.1%  OK
 * anarcho-nihilism            5   +4.00  47.4%     29   +8.07  41.9%  OK
 * insurrectionary-anarchism      5   +4.58  33.0%     30  +11.66  36.1%  OK
 * RUNNING STATS:END */
