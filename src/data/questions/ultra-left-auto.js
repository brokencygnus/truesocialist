/**
 * Tendency Group Questions: Communization, Situationism & Autonomism
 */
export const ULTRA_LEFT_AUTO_QUESTIONS = [
  {
    id: 'ul-class-affirmation',
    group: 'ultra-left-auto',
    topic: 'Proletarian Identity',
    prompt: 'In a revolution, should workers affirm their identity as the proletariat or immediately abolish it?',
    options: [
      {
        label:
          'Immediately abolish it—acting as a "workers’ power" just prolongs value and labor. Revolution is the proletariat abolishing itself.',
        effects: {
          communization: 4,
          situationism: 1,
          autonomism: -1,
        },
      },
      {
        label:
          'Expand autonomous working-class self-valorization and the refusal of work across the whole "social factory" to break capital’s command.',
        effects: {
          autonomism: 4,
          communization: -1,
        },
      },
      {
        label:
          'Workers’ councils seizing society are essential, provided they simultaneously dismantle the spectacle, boredom, and alienated daily life.',
        effects: {
          situationism: 4,
          communization: 1,
        },
      },
      {
        label:
          'Redirect collective energy away from clinging to human labor altogether—demand full automation and post-work infrastructure so humanity outgrows the proletariat.',
        effects: {
          'left-accelerationism': 4,
          autonomism: 1,
          communization: -2,
        },
      },
    ],
  },
  {
    id: 'ul-spectacle',
    group: 'ultra-left-auto',
    topic: 'Culture & Everyday Life',
    prompt: 'What is the most potent critique of contemporary capitalism?',
    options: [
      {
        label:
          'The critique of the Spectacle: image, mediation, and commodified leisure turn life into passive consumption; we need détournement and revolutionary desire.',
        effects: {
          situationism: 4,
          autonomism: 1,
          communization: -1,
        },
      },
      {
        label:
          'The crisis of the capital-labor relation itself: automation, surplus populations, and structural limits making traditional workerism impossible.',
        effects: {
          communization: 4,
          situationism: -1,
        },
      },
      {
        label:
          'Class composition and social reproduction: capital constantly reacts to the creativity and resistance of waged and unwaged workers alike.',
        effects: {
          autonomism: 4,
          communization: -1,
        },
      },
      {
        label:
          'Neoliberal "folk politics" and technological stagnation: capital blocks the Promethean, automated abundance its own productive forces already make possible.',
        effects: {
          'left-accelerationism': 4,
          situationism: -2,
          communization: -2,
        },
      },
    ],
  },
  {
    id: 'ul-transition',
    group: 'ultra-left-auto',
    topic: 'Transition Period',
    prompt: 'Should revolutionaries advocate a transitional period between capitalism and communism?',
    options: [
      {
        label:
          'Never—communization must be immediate. There is no neutral socialism or worker-managed money.',
        effects: {
          communization: 4,
          situationism: 1,
          autonomism: 1,
        },
      },
      {
        label:
          'Focus less on rigid blueprints of transition and more on building living autonomy, mutual care, and counter-institutions right now.',
        effects: {
          autonomism: 4,
          situationism: 2,
          communization: -2,
        },
      },
      {
        label:
          'A brief, playful yet uncompromising seizure of the cities and workplaces through generalized self-management that destroys commodity exchange.',
        effects: {
          situationism: 4,
          communization: 1,
        },
      },
      {
        label:
          'Yes—a deliberate modernist transition building automated logistics, UBI, and shortened workweeks to scale beyond capitalism globally.',
        effects: {
          'left-accelerationism': 4,
          communization: -3,
          situationism: -1,
        },
      },
    ],
  },
  {
    id: 'ul-work',
    group: 'ultra-left-auto',
    topic: 'Refusal of Work',
    prompt: 'Which concept resonates most strongly with your view of struggle?',
    options: [
      {
        label:
          'Wages for Housework, caring strikes, and valuing invisible social reproduction alongside factory refusal.',
        effects: {
          autonomism: 4,
        },
      },
      {
        label:
          'The dérive (drifting through urban space), psycho-geography, and turning everyday life into a revolutionary festival.',
        effects: {
          situationism: 4,
        },
      },
      {
        label:
          'The "rift" inside class struggle—where riots, looting, and direct appropriation outrun every program and union demand.',
        effects: {
          communization: 4,
        },
      },
      {
        label:
          'A post-work future won by pushing automation, cybernetic planning, and shorter working hours until waged drudgery collapses.',
        effects: {
          'left-accelerationism': 4,
          communization: -2,
        },
      },
    ],
  },
  {
    id: 'ul-folk-politics-tech',
    group: 'ultra-left-auto',
    topic: 'Acceleration & Modernism',
    prompt: 'Should the left embrace large-scale technological modernization and "folk-politics-free" strategy, or focus on immediate local autonomy and rupture?',
    options: [
      {
        label:
          'Accelerate beyond capitalism: demand full automation, universal basic income, reduced workweeks, and Promethean repurposing of global tech infrastructure.',
        effects: {
          'left-accelerationism': 4,
          autonomism: 1,
          communization: -3,
          situationism: -2,
        },
      },
      {
        label:
          'Reject technocratic modernism—automation under capital just expands surveillance and alienation; revolution means immediate communization of everyday life.',
        effects: {
          communization: 4,
          situationism: 2,
          'left-accelerationism': -4,
        },
      },
      {
        label:
          'Focus on horizontal self-activity, care work, and social-factory resistance—technology is secondary to who controls social reproduction.',
        effects: {
          autonomism: 3,
          situationism: 1,
          'left-accelerationism': -1,
        },
      },
    ],
  },
];

/* RUNNING STATS:START (auto-generated by: npm run stats:update)
 * File: Ultra-Left / Auto (5 questions)
 * Peer avg: 5.0 touches | 24.8 range
 *
 * Tendency               FileQs FileAvg  File%  AllQs  AllAvg   All%  Flag
 * ------------------------------------------------------------------------------
 * autonomism                  5   +5.83  34.2%     21  +10.89  28.4%  OK
 * situationism                5   +4.33  40.6%     22  +11.28  28.6%  OK
 * left-accelerationism        5   +3.67  31.9%     18   +8.56  32.3%  OK
 * communization               5   +1.33  41.7%     22   +3.03  41.9%  OK
 * RUNNING STATS:END */
