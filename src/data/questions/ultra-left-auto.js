/**
 * Tendency Group Questions: Communization, Situationism & Autonomism
 */
export const ULTRA_LEFT_AUTO_QUESTIONS = [
  {
    id: 'ul-cycle-of-struggles',
    group: 'ultra-left-auto',
    topic: 'Cycles of Struggle',
    prompt: 'Why did traditional workers’ parties and unions stop functioning as revolutionary vehicles after the 1970s?',
    options: [
      {
        label:
          'Capitalist restructuring ended the historical era of "programmatism." Workers can no longer win by affirming their role inside a factory-based movement.',
        effects: {
          communization: 4,
          situationism: 1,
          autonomism: -1,
        },
      },
      {
        label:
          'The class recomposed from the factory "mass worker" into precarious, cognitive, and reproductive workers across the whole social factory.',
        effects: {
          autonomism: 4,
          communization: -1,
        },
      },
      {
        label:
          'Consumer society and media spectacle recuperated working-class revolt, turning collective dissent into passive lifestyle choices.',
        effects: {
          situationism: 4,
          communization: 1,
        },
      },
      {
        label:
          'The left retreated into defensive localism while capital modernized logistics, computing, and global institutions without opposition.',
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
    id: 'ul-crisis-reproduction',
    group: 'ultra-left-auto',
    topic: 'Crisis & Reproduction',
    prompt: 'When a capitalist crisis cuts wages and public services, where does the sharpest opening for rupture appear?',
    options: [
      {
        label:
          'In direct seizure of food, housing, and goods during riots and blockades, breaking capitalist reproduction immediately without mediating demands.',
        effects: {
          communization: 4,
          situationism: 1,
          autonomism: 1,
        },
      },
      {
        label:
          'In rent strikes, care-work refusals, and autonomous mutual-care networks that withdraw reproductive labor from capital right now.',
        effects: {
          autonomism: 4,
          situationism: 2,
          communization: -2,
        },
      },
      {
        label:
          'In wildcat occupations and playful urban takeovers that shatter the normal rhythm of commuting, shopping, and obedience.',
        effects: {
          situationism: 4,
          communization: 1,
        },
      },
      {
        label:
          'In demanding universal basic services, shorter hours, and public automation to claim the surplus created by modern productivity.',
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
    id: 'ul-infrastructure-scale',
    group: 'ultra-left-auto',
    topic: 'Logistics & Supply Chains',
    prompt: 'What should rebels do with global logistics, energy grids, and digital networks during a confrontation with capital?',
    options: [
      {
        label:
          'Capture and repurpose them to coordinate post-work abundance and planning beyond national borders.',
        effects: {
          'left-accelerationism': 4,
          autonomism: 1,
          communization: -3,
          situationism: -2,
        },
      },
      {
        label:
          'Blockade and dismantle capitalist chokepoints directly rather than treating global supply chains as neutral tools waiting for new managers.',
        effects: {
          communization: 4,
          situationism: 2,
          'left-accelerationism': -4,
        },
      },
      {
        label:
          'Subvert them from within through slowdowns, wildcats, and autonomous networks oriented around care and social reproduction.',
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
 * autonomism                  5   +5.83  34.2%     27  +17.56  31.3%  OK
 * situationism                5   +4.33  40.6%     28  +19.61  33.3%  OK
 * left-accelerationism        5   +3.67  31.9%     24  +11.56  33.2%  OK
 * communization               5   +1.33  41.7%     28   +8.03  45.2%  OK
 * RUNNING STATS:END */
