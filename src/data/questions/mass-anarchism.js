/**
 * Tendency Group Questions: Mass & Social Anarchism
 */
export const MASS_ANARCHISM_QUESTIONS = [
  {
    id: 'ma-money-markets',
    group: 'mass-anarchism',
    topic: 'Markets & Exchange',
    prompt: 'In a stateless society, should money and voluntary reciprocal markets be abolished or transformed?',
    options: [
      {
        label:
          'Abolish money, wages, and pricing entirely. Distribute freely through mutual aid and federated communes.',
        effects: {
          'anarcho-communism': 4,
          'anarcho-syndicalism': 2,
          platformism: 2,
          mutualism: -4,
        },
      },
      {
        label:
          'Keep voluntary exchange, mutual credit banks, and occupancy-and-use property norms so workers receive the full value of their labor without rent or profit.',
        effects: {
          mutualism: 4,
          'anarcho-communism': -4,
          'anarcho-syndicalism': -2,
        },
      },
      {
        label:
          'Keep non-circulating labor notes inside federated collectives so compensation tracks labor contribution without capitalist markets.',
        effects: {
          'anarcho-collectivism': 4,
          'libertarian-socialism': 2,
          mutualism: 1,
          'anarcho-communism': -2,
        },
      },
      {
        label:
          'Do not prescribe one economic model. Once coercive monopolies fall, let each free community experiment with communism, collectivism, or mutualism.',
        effects: {
          'anarchism-wo-adj': 4,
          synthesism: 2,
          'libertarian-socialism': 2,
          mutualism: 1,
          'anarcho-communism': 1,
        },
      },
    ],
  },
  {
    id: 'ma-org-model',
    group: 'mass-anarchism',
    topic: 'Federation Model',
    prompt: 'How should committed anti-authoritarian revolutionaries organize inside mass struggles?',
    options: [
      {
        label:
          'In tightly coordinated federations with theoretical unity, tactical unity, and collective responsibility so militants act coherently inside mass movements.',
        effects: {
          platformism: 4,
          'anarcho-collectivism': 1,
          synthesism: -3,
        },
      },
      {
        label:
          'In broad, pluralist federations uniting communist, syndicalist, and individualist participants around shared anti-state practice without mandatory ideological uniformity.',
        effects: {
          synthesism: 4,
          'anarchism-wo-adj': 2,
          'libertarian-socialism': 1,
          platformism: -3,
        },
      },
      {
        label:
          'Through mass revolutionary industrial unions that serve both as the weapon of daily class struggle and as the skeleton of future production.',
        effects: {
          'anarcho-syndicalism': 4,
          'libertarian-socialism': 1,
        },
      },
      {
        label:
          'Skip strict labels and permanent doctrinal blocs. Coordinate loosely across anti-authoritarian tendencies whenever concrete goals overlap.',
        effects: {
          'anarchism-wo-adj': 4,
          synthesism: 2,
          platformism: -2,
        },
      },
    ],
  },
  {
    id: 'ma-spanish-1936',
    group: 'mass-anarchism',
    topic: 'Spain 1936 & Dual Power',
    prompt: 'During the 1936 Spanish Revolution, what was the decisive mistake of the anarchist movement?',
    options: [
      {
        label:
          'Failing to push the industrial syndicates’ general strike and factory expropriations all the way to replacing the state across all of Spain.',
        effects: {
          'anarcho-syndicalism': 4,
          'anarcho-communism': -1,
        },
      },
      {
        label:
          'Treating union committees as sufficient while neglecting neighborhood communes, free distribution, and consistent refusal of ministerial posts.',
        effects: {
          'anarcho-communism': 3,
          'anarchism-wo-adj': 2,
          'anarcho-syndicalism': -1,
        },
      },
      {
        label:
          'Lacking a unified specific organization with collective responsibility, leaving delegates free to improvise collaboration with the Republic.',
        effects: {
          platformism: 4,
          'anarcho-collectivism': 2,
          'libertarian-socialism': 1,
          synthesism: -2,
        },
      },
      {
        label:
          'Sectarian splits among different anti-authoritarian currents weakened unity against fascism when they needed a broad, non-dogmatic federation.',
        effects: {
          synthesism: 4,
          'anarchism-wo-adj': 3,
          platformism: -1,
        },
      },
    ],
  },
  {
    id: 'ma-workplace-lever',
    group: 'mass-anarchism',
    topic: 'Strategic Lever',
    prompt: 'What is the strongest lever for replacing capitalism and the state?',
    options: [
      {
        label:
          'Industrial union federations coordinating sabotage, strikes, and a revolutionary general strike to seize the workplaces directly.',
        effects: {
          'anarcho-syndicalism': 4,
          'anarcho-collectivism': 2,
          mutualism: -1,
        },
      },
      {
        label:
          'Territorial neighborhood and village communes linked together for direct democracy and distribution according to need.',
        effects: {
          'anarcho-communism': 4,
          'libertarian-socialism': 2,
          'anarcho-syndicalism': -1,
        },
      },
      {
        label:
          'Building cooperative enterprises, mutual credit networks, and low-cost peer production that erode capitalist monopolies from the bottom up.',
        effects: {
          mutualism: 4,
          'libertarian-socialism': 1,
          platformism: -2,
        },
      },
      {
        label:
          'Workers’ associations owning production collectively and coordinating remuneration by labor time or contribution through regional federations.',
        effects: {
          'anarcho-collectivism': 4,
          'libertarian-socialism': 1,
          'anarcho-communism': -1,
        },
      },
    ],
  },
  {
    id: 'ma-reform-tactics',
    group: 'mass-anarchism',
    topic: 'Reforms & Daily Struggles',
    prompt: 'How should anti-authoritarians engage with immediate struggles for higher wages, tenant protections, or lower costs?',
    options: [
      {
        label:
          'Build alternative credit unions, housing co-ops, and cheap peer-to-peer services right now so workers rely less on landlords and banks.',
        effects: {
          mutualism: 4,
          'libertarian-socialism': 2,
          platformism: -2,
        },
      },
      {
        label:
          'Organize militant workplace committees and direct-action strikes to force concessions from employers directly without relying on labor boards or arbitration.',
        effects: {
          'anarcho-syndicalism': 4,
          'anarcho-collectivism': 1,
          mutualism: -1,
        },
      },
      {
        label:
          'Participate actively inside existing unions and tenant fights to push a clear anti-state, direct-action line alongside other workers.',
        effects: {
          platformism: 4,
          'anarcho-communism': 2,
          synthesism: -1,
        },
      },
      {
        label:
          'Back any grassroots fight that builds solidarity and autonomy—from rent strikes to mutual-aid clinics—without requiring a single shared tactical playbook.',
        effects: {
          synthesism: 3,
          'anarchism-wo-adj': 4,
          'anarcho-communism': 1,
        },
      },
    ],
  },
  {
    id: 'ma-property-norms',
    group: 'mass-anarchism',
    topic: 'Property, Land & Ownership',
    prompt: 'How should land, housing, and tools be held once absentee landlords and corporate titles are abolished?',
    options: [
      {
        label:
          'Occupancy and use: whoever actively lives in a home, farms a plot, or uses a workshop holds possession of it, with no absentee rent or speculative resale.',
        effects: {
          mutualism: 4,
          'anarcho-collectivism': 1,
          'anarcho-communism': -3,
        },
      },
      {
        label:
          'Hold all land, housing, and productive resources in common by the whole community; no individual or group keeps exclusive possession titles.',
        effects: {
          'anarcho-communism': 4,
          platformism: 2,
          mutualism: -3,
        },
      },
      {
        label:
          'Place land and workshops in the collective stewardship of the local workers’ associations that operate them, federated across regions.',
        effects: {
          'anarcho-collectivism': 4,
          'anarcho-syndicalism': 2,
          'anarcho-communism': -1,
        },
      },
      {
        label:
          'Guarantee universal access to housing and commons while letting different towns choose shared tenancy, cooperatives, or full commoning locally.',
        effects: {
          'libertarian-socialism': 3,
          'anarchism-wo-adj': 3,
          synthesism: 2,
        },
      },
    ],
  },
];

/* RUNNING STATS:START (auto-generated by: npm run stats:update)
 * File: Mass Anarchism (6 questions)
 * Peer avg: 5.4 touches | 20.6 range
 *
 * Tendency               FileQs FileAvg  File%  AllQs  AllAvg   All%  Flag
 * ------------------------------------------------------------------------------
 * mutualism                   4   +2.25  45.0%     26  +13.90  39.2%  OK
 * anarchism-wo-adj            5   +5.50  30.6%     39  +32.20  37.5%  OK
 * synthesism                  5   +2.75  41.7%     34  +20.75  33.8%  OK
 * anarcho-communism           5   +1.75  41.3%     30   +9.31  37.8%  OK
 * libertarian-socialism       6   +4.00  36.4%     36  +19.59  39.1%  UNDER
 * anarcho-collectivism        6   +4.75  29.7%     35  +22.17  28.7%  OK
 * anarcho-syndicalism         6   +4.00  33.3%     29  +12.99  37.4%  OK
 * platformism                 6   +1.50  39.6%     35  +16.08  34.0%  OK
 * RUNNING STATS:END */
