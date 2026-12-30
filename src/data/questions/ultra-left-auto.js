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
          'communization-tc-endnotes': 4,
          communization: 2,
          'communization-dauve': -1,
          situationism: 1,
          autonomism: -1,
        },
      },
      {
        label:
          'Traditional organizations became integrated into capital, yet immediate abolition of value and wage labor has always been the real content of communism since the 19th century.',
        effects: {
          'communization-dauve': 4,
          communization: 2,
          'communization-tc-endnotes': -1,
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
          'tiqqun-ic': 2,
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
          'The crisis of the capital-labor relation itself: automation, surplus populations, and gender/reproductive divisions making traditional workerism impossible.',
        effects: {
          'communization-tc-endnotes': 4,
          communization: 2,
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
          'communization-tc-endnotes': 2,
          'communization-dauve': 2,
          'tiqqun-ic': 2,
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
          'communization-tc-endnotes': 4,
          communization: 2,
        },
      },
      {
        label:
          'The immediate abolition of money, exchange, and wage labor as an invariant thread running from the Paris Commune to future insurrections.',
        effects: {
          'communization-dauve': 4,
          communization: 2,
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
          'communization-tc-endnotes': 2,
          'communization-dauve': 2,
          'tiqqun-ic': 3,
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
  {
    id: 'ul-destituent-communes',
    group: 'ultra-left-auto',
    topic: 'Destitution & Communes',
    prompt: 'How should rebels relate to metropolitan governance, infrastructure, and everyday political life?',
    options: [
      {
        label:
          'Practice destitution: withdraw legitimacy, build dense partisan communes linked by shared forms of life, and render governing institutions irrelevant rather than seizing them.',
        effects: {
          'tiqqun-ic': 4,
          communization: 2,
          'communization-tc-endnotes': -1,
          'left-accelerationism': -3,
        },
      },
      {
        label:
          'Focus on structural limits inside the capital-labor relation (surplus populations, reproduction, crisis) rather than voluntary commune-building.',
        effects: {
          'communization-tc-endnotes': 4,
          communization: 2,
          'tiqqun-ic': -2,
        },
      },
      {
        label:
          'Treat immediate abolition of money and wage labor in mass insurrection as the decisive break, without turning affinity communes into an ethic of withdrawal.',
        effects: {
          'communization-dauve': 4,
          communization: 2,
          'tiqqun-ic': -1,
        },
      },
    ],
  },
  {
    id: 'ul-visibility-strategy',
    group: 'ultra-left-auto',
    topic: 'Opacity & Visibility',
    prompt: 'In a society saturated with digital surveillance, social media, and constant profiling, how should rebels handle public visibility?',
    options: [
      {
        label:
          'Cultivate opacity and desertion: avoid becoming legible to platforms or police, withdraw into dense local ties, and act without public spokespeople.',
        effects: {
          'tiqqun-ic': 4,
          'left-accelerationism': -3,
        },
      },
      {
        label:
          'Use mass media, open platforms, and counter-hegemonic narratives strategically to scale anti-capitalist ideas across millions of people.',
        effects: {
          'left-accelerationism': 4,
          autonomism: 1,
          'tiqqun-ic': -3,
        },
      },
      {
        label:
          'Hijack and invert dominant imagery directly—turning billboards, spectacles, and public symbols against the system that broadcasts them.',
        effects: {
          situationism: 4,
          'tiqqun-ic': 1,
          autonomism: 1,
        },
      },
      {
        label:
          'Neither hiding in subcultures nor chasing media clicks matters on its own; real force comes from material disruptions to production and circulation.',
        effects: {
          'communization-dauve': 3,
          'communization-tc-endnotes': 3,
          communization: 1,
        },
      },
    ],
  },
];

/* RUNNING STATS:START (auto-generated by: npm run stats:update)
 * File: Ultra-Left / Auto (7 questions)
 * Peer avg: 6.3 touches | 25.1 range
 *
 * Tendency               FileQs FileAvg  File%  AllQs  AllAvg   All%  Flag
 * ------------------------------------------------------------------------------
 * tiqqun-ic                   5   +2.73  38.7%     22   +4.43  41.3%  OK
 * communization-dauve         6   +4.65  28.3%     26   +9.34  38.6%  OK
 * autonomism                  6   +5.93  33.0%     28  +16.32  31.1%  OK
 * situationism                6   +4.88  36.6%     29  +20.49  33.1%  OK
 * communization-tc-endnotes      7   +5.32  29.3%     27  +10.34  38.6%  OK
 * communization               7   +2.88  51.3%     30  +10.24  47.1%  OK
 * left-accelerationism        7   +2.52  36.8%     26  +10.41  34.1%  OVER
 * RUNNING STATS:END */
