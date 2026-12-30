/**
 * Tendency Group Questions: Anarchism & Anti-Authoritarianism
 */
export const ANARCHISM_QUESTIONS = [
  {
    id: 'an-money-markets',
    group: 'anarchism',
    topic: 'Markets & Exchange',
    prompt: 'In a stateless society, should money and voluntary reciprocal markets be abolished or transformed?',
    options: [
      {
        label:
          'Abolish money, wages, and pricing entirely—distribute freely through mutual aid and federated communes.',
        effects: {
          'anarcho-communism': 4,
          'anarcho-syndicalism': 2,
          mutualism: -4,
        },
      },
      {
        label:
          'Keep voluntary exchange, mutual credit banks, and occupancy-and-use property norms so individuals receive the full value of their labor without rent or profit.',
        effects: {
          mutualism: 4,
          'anarcho-communism': -4,
          'anarcho-syndicalism': -2,
        },
      },
      {
        label:
          'Don’t prescribe one economic model—let each free community choose communism, collectivism, or mutualism.',
        effects: {
          'anarchism-wo-adj': 4,
          mutualism: 1,
          'anarcho-communism': 1,
          'libertarian-socialism': 2,
        },
      },
      {
        label:
          'Keep non-circulating labor notes inside federated collectives so workers receive the exact value of their labor without capitalist markets.',
        effects: {
          'anarcho-collectivism': 4,
          'libertarian-socialism': 2,
          mutualism: 1,
          'anarcho-communism': -2,
        },
      },
      {
        label:
          'Reject complex economic accounting and industrial money altogether—return to small-scale gift sharing and subsistence within living ecosystems.',
        effects: {
          'anarcho-primitivism': 4,
          'insurrectionary-anarchism': 2,
          'anarcho-syndicalism': -2,
        },
      },
    ],
  },
  {
    id: 'an-spanish-1936',
    group: 'anarchism',
    topic: 'Spain 1936 & Dual Power',
    prompt: 'During the 1936 Spanish Revolution, what was the decisive mistake of the anarchist movement?',
    options: [
      {
        label:
          'Failing to push the industrial syndicates’ general strike and factory expropriations all the way to replacing the state across all of Spain.',
        effects: {
          'anarcho-syndicalism': 4,
          'anarcho-communism': -1,
          egoism: -3,
        },
      },
      {
        label:
          'Treating union committees as enough while neglecting neighborhood communes, free distribution, and consistent refusal of state posts.',
        effects: {
          'anarcho-communism': 3,
          'anarchism-wo-adj': 2,
          'anarcho-syndicalism': -1,
        },
      },
      {
        label:
          'Subordinating individual revolt to mass organizational duty, discipline, and heroic sacrifice for "the Movement."',
        effects: {
          egoism: 4,
          mutualism: 1,
          'anarcho-syndicalism': -4,
        },
      },
      {
        label:
          'Lacking a tightly unified anarchist federation with collective responsibility, leaving leaders free to improvise collaboration with the Republic.',
        effects: {
          platformism: 4,
          'anarcho-collectivism': 2,
          'libertarian-socialism': 2,
          'insurrectionary-anarchism': -3,
        },
      },
      {
        label:
          'Entering formal federations and popular-front compromises instead of pushing decentralized insurrection against both fascists and republicans.',
        effects: {
          'insurrectionary-anarchism': 4,
          'anarcho-primitivism': 2,
          platformism: -3,
          'anarcho-syndicalism': -3,
        },
      },
    ],
  },
  {
    id: 'an-spooks',
    group: 'anarchism',
    topic: 'Philosophy & Morality',
    prompt: 'How do you feel about concepts like "Society," "Humanity," "Duty," and "Altruism"?',
    options: [
      {
        label:
          'They are "spooks"—fixed sacred abstractions used to guilt and govern individuals. Free cooperation must rest purely on mutual self-interest.',
        effects: {
          egoism: 4,
          'anarcho-communism': -3,
          'anarcho-syndicalism': -3,
        },
      },
      {
        label:
          'Solidarity, mutual aid, and ethical commitment to others are the very foundation of human freedom and liberation.',
        effects: {
          'anarcho-communism': 3,
          'anarcho-syndicalism': 3,
          'anarchism-wo-adj': 2,
          mutualism: 1,
          egoism: -4,
          'libertarian-socialism': 2,
          platformism: 2,
          'anarcho-collectivism': 2,
        },
      },
      {
        label:
          'Civilized morality tames our wild instincts—true freedom means shedding symbolic domestication, not bowing to either duty or abstract society.',
        effects: {
          'anarcho-primitivism': 4,
          'insurrectionary-anarchism': 2,
          platformism: -3,
          'anarcho-communism': -2,
        },
      },
    ],
  },
  {
    id: 'an-adjectives',
    group: 'anarchism',
    topic: 'Anarchist Unity',
    prompt: 'Should anarchists prioritize uniting under a single economic blueprint or minimizing doctrinal divisions?',
    options: [
      {
        label:
          'Minimize doctrinal labels—sectarian fights over future blueprints weaken the immediate fight against authority.',
        effects: {
          'anarchism-wo-adj': 4,
          mutualism: 1,
          egoism: 1,
        },
      },
      {
        label:
          'Clear economic principles matter—mixing market property norms with anti-state communism creates real contradictions.',
        effects: {
          'anarcho-communism': 3,
          'anarcho-syndicalism': 2,
          mutualism: 2,
          'anarchism-wo-adj': -2,
        },
      },
      {
        label:
          'What matters most is theoretical and tactical unity inside a disciplined anarchist federation—not vague, toothless "unity" that paralyzes action.',
        effects: {
          platformism: 4,
          'libertarian-socialism': 1,
          'insurrectionary-anarchism': -3,
          'anarcho-primitivism': -3,
        },
      },
      {
        label:
          'Forget fixed doctrinal blueprints or permanent federations—unity emerges organically through shared affinity in immediate revolt.',
        effects: {
          'insurrectionary-anarchism': 4,
          'anarcho-primitivism': 2,
          platformism: -4,
        },
      },
    ],
  },
  {
    id: 'an-property',
    group: 'anarchism',
    topic: 'Possession vs. Property',
    prompt: 'If a group of independent artisans or a small farm produces goods using its own tools, who owns the output?',
    options: [
      {
        label:
          'The producers themselves, by occupancy-and-use, free to trade their surplus reciprocally on fair terms.',
        effects: {
          mutualism: 4,
          egoism: 2,
          'anarcho-communism': -3,
        },
      },
      {
        label:
          'No one should gatekeep surplus behind exchange—productive capacity belongs in common to satisfy everyone’s needs.',
        effects: {
          'anarcho-communism': 4,
          'anarcho-syndicalism': 2,
          mutualism: -3,
          'libertarian-socialism': 2,
          platformism: 2,
        },
      },
      {
        label:
          'Tools and land belong to federated worker collectives, with output rewarded according to labor contributed.',
        effects: {
          'anarcho-collectivism': 4,
          'libertarian-socialism': 2,
          'anarcho-primitivism': -3,
        },
      },
      {
        label:
          'Even permanent agriculture and private ownership of tools trap us in civilization—foraging, commons, and rewilding dissolve property altogether.',
        effects: {
          'anarcho-primitivism': 4,
          'insurrectionary-anarchism': 1,
          'anarcho-collectivism': -2,
          mutualism: -3,
        },
      },
    ],
  },
  {
    id: 'an-expropriation-timing',
    group: 'anarchism',
    topic: 'Expropriation Timing',
    prompt: 'In the first days after a stateless insurrection, what should happen to warehouses, shops, and workplaces?',
    options: [
      {
        label:
          'Transfer workplaces immediately to federated worker collectives that track output and exchange fairly before attempting free access.',
        effects: {
          'anarcho-collectivism': 4,
          mutualism: 1,
          'anarcho-communism': -4,
        },
      },
      {
        label:
          'Throw open storehouses and housing to everyone immediately; delaying free access reintroduces rationing, accounting, and wage logic.',
        effects: {
          'anarcho-communism': 4,
          'anarcho-collectivism': -4,
          mutualism: -3,
        },
      },
      {
        label:
          'Let each insurgent region decide locally—whether collective accounting, mutual credit, or immediate open access.',
        effects: {
          'anarchism-wo-adj': 3,
          'anarcho-collectivism': 1,
          'anarcho-communism': 1,
        },
      },
    ],
  },
  {
    id: 'an-platform-insurrection',
    group: 'anarchism',
    topic: 'Anarchist Organization',
    prompt: 'How should committed anarchists organize between mass uprisings?',
    options: [
      {
        label:
          'In tightly coordinated federations with shared theory, tactical unity, and collective responsibility (Platformism / Especifismo).',
        effects: {
          platformism: 4,
          'anarcho-communism': 1,
          'insurrectionary-anarchism': -4,
          egoism: -4,
        },
      },
      {
        label:
          'In small, informal affinity groups focused on immediate direct attack, sabotage, and spontaneous insurrection—avoiding rigid permanent structures.',
        effects: {
          'insurrectionary-anarchism': 4,
          egoism: 2,
          platformism: -4,
          'anarcho-syndicalism': -3,
        },
      },
      {
        label:
          'In open, mass revolutionary unions built across entire industries to prepare a general strike.',
        effects: {
          'anarcho-syndicalism': 4,
          'anarcho-collectivism': 1,
          'insurrectionary-anarchism': -3,
        },
      },
    ],
  },
  {
    id: 'an-rewilding-agriculture',
    group: 'anarchism',
    topic: 'Agriculture & Sedentary Scale',
    prompt: 'Was the historical shift from foraging bands to settled agriculture and cities a step forward or the original root of domination?',
    options: [
      {
        label:
          'The original root of domination: settled agriculture created surplus, hierarchy, division of labor, and domestication that must be undone through rewilding.',
        effects: {
          'anarcho-primitivism': 4,
          'insurrectionary-anarchism': 1,
          'anarcho-syndicalism': -4,
          'anarcho-collectivism': -3,
          platformism: -3,
        },
      },
      {
        label:
          'Domination comes from property and the state, not farming or cities. Federated agriculture and urban infrastructure can support free egalitarian communities.',
        effects: {
          'anarcho-communism': 2,
          'anarcho-syndicalism': 3,
          'anarcho-collectivism': 2,
          platformism: 2,
          'anarcho-primitivism': -4,
        },
      },
    ],
  },
  {
    id: 'an-libsoc-broad',
    group: 'anarchism',
    topic: 'Libertarian Socialism',
    prompt: 'Do you identify broadly with libertarian socialism across anarchist, councilist, and municipalist lines?',
    options: [
      {
        label:
          'Yes—decentralized self-management, direct democracy, and rejecting both capitalism and state bureaucracy unite my views more than any single sect label.',
        effects: {
          'libertarian-socialism': 4,
          'anarcho-communism': 1,
          'anarcho-syndicalism': 1,
          'anarchism-wo-adj': 1,
          mutualism: 1,
          egoism: -2,
          'insurrectionary-anarchism': -1,
        },
      },
      {
        label:
          'No—I strongly prefer a specific anarchist or anti-authoritarian tradition (e.g., egoism, insurrection, primitivism, or a specific economic model).',
        effects: {
          egoism: 2,
          'insurrectionary-anarchism': 2,
          'anarcho-primitivism': 2,
          platformism: 2,
          'anarcho-collectivism': 2,
          'libertarian-socialism': -2,
        },
      },
    ],
  },
];

/* RUNNING STATS:START (auto-generated by: npm run stats:update)
 * File: Anarchism (9 questions)
 * Peer avg: 7.2 touches | 29.2 range
 *
 * Tendency               FileQs FileAvg  File%  AllQs  AllAvg   All%  Flag
 * ------------------------------------------------------------------------------
 * libertarian-socialism       6   +4.12  40.8%     33  +15.38  37.5%  UNDER
 * anarchism-wo-adj            6   +3.87  32.6%     31  +16.99  32.4%  UNDER
 * egoism                      6   +0.28  47.4%     27   +2.70  44.3%  OK
 * mutualism                   7   +1.02  45.9%     26   +8.67  39.4%  OK
 * anarcho-primitivism         7   +3.53  42.3%     24   +6.61  44.6%  OK
 * platformism                 7   +0.87  48.3%     23   +9.74  40.2%  OK
 * anarcho-collectivism        8   +3.53  41.8%     23  +12.55  37.4%  OK
 * insurrectionary-anarchism      8   +1.77  41.2%     23   +2.55  44.1%  OK
 * anarcho-syndicalism         8   +0.13  43.6%     28   +6.79  38.9%  OK
 * anarcho-communism           9   +2.70  44.3%     31   +9.33  39.6%  OVER
 * RUNNING STATS:END */
