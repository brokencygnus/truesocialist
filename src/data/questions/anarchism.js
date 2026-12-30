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
    id: 'an-unions',
    group: 'anarchism',
    topic: 'Syndicalism',
    prompt: 'Should revolutionary industrial unions be the centerpiece of anarchist strategy?',
    options: [
      {
        label:
          'Yes—only organized labor unions executing a revolutionary general strike can peacefully or forcefully displace capitalism and run industry.',
        effects: {
          'anarcho-syndicalism': 4,
          'anarcho-communism': -1,
          egoism: -3,
        },
      },
      {
        label:
          'Unions are helpful, but organizing strictly around the workplace leaves out communities, ecology, and daily life.',
        effects: {
          'anarcho-communism': 3,
          'anarchism-wo-adj': 2,
          'anarcho-syndicalism': -1,
        },
      },
      {
        label:
          'No—mass unions inevitably turn into bureaucratic duties that suppress individual autonomy.',
        effects: {
          egoism: 4,
          mutualism: 1,
          'anarcho-syndicalism': -4,
        },
      },
      {
        label:
          'Unions are useful battlegrounds only when animated by a tightly coordinated anarchist federation upholding clear theory and tactical unity.',
        effects: {
          platformism: 4,
          'anarcho-collectivism': 2,
          'libertarian-socialism': 2,
          'insurrectionary-anarchism': -3,
        },
      },
      {
        label:
          'Skip bureaucratic unions altogether—rely on informal affinity groups, direct attack, and wildcat rupture outside mediated labor bargaining.',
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
    id: 'an-collectivism-vouchers',
    group: 'anarchism',
    topic: 'Labor Remuneration',
    prompt: 'In a stateless society without capitalist owners, should workers receive goods freely by need or be compensated by labor contribution?',
    options: [
      {
        label:
          'Compensate workers directly according to the labor they contribute (e.g., via non-circulating labor notes) within federated collectives.',
        effects: {
          'anarcho-collectivism': 4,
          mutualism: 1,
          'anarcho-communism': -4,
        },
      },
      {
        label:
          'Abolish even labor notes—distribute directly from common stores on the principle "to each according to need."',
        effects: {
          'anarcho-communism': 4,
          'anarcho-collectivism': -4,
          mutualism: -3,
        },
      },
      {
        label:
          'Let each community experiment freely—some with labor notes, some with free access, some with mutual credit.',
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
    id: 'an-civilization-tech',
    group: 'anarchism',
    topic: 'Civilization & Technology',
    prompt: 'Is industrial technology compatible with a free, stateless society?',
    options: [
      {
        label:
          'No—hierarchy, alienation, and ecological collapse are rooted in civilization, agriculture, and industrial technology itself. We need rewilding.',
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
          'Yes—democratized, worker-controlled technology and industry can cut drudgery and sustain thriving federated communes.',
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
 * libertarian-socialism       6   +4.12  40.8%     27   +9.04  34.7%  UNDER
 * anarchism-wo-adj            6   +3.87  32.6%     25  +10.65  31.6%  UNDER
 * egoism                      6   +0.28  47.4%     21   +0.70  43.8%  OK
 * mutualism                   7   +1.02  45.9%     20   +4.67  37.2%  OK
 * anarcho-primitivism         7   +3.53  42.3%     18   +1.94  46.4%  OK
 * platformism                 7   +0.87  48.3%     17   +4.74  41.1%  OK
 * anarcho-collectivism        8   +3.53  41.8%     17   +7.22  37.7%  OK
 * insurrectionary-anarchism      8   +1.77  41.2%     18   +0.55  43.6%  OK
 * anarcho-syndicalism         8   +0.13  43.6%     22   +4.12  36.9%  OK
 * anarcho-communism           9   +2.70  44.3%     25   +5.00  36.8%  OVER
 * RUNNING STATS:END */
