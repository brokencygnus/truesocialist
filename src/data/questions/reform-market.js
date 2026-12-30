/**
 * Tendency Group Questions: Democratic, Market & Eco-Socialism
 */
export const REFORM_MARKET_QUESTIONS = [
  {
    id: 'rm-capitalism-end',
    group: 'reform-market',
    topic: 'Ending Capitalism',
    prompt: 'Is your ultimate goal a strongly regulated welfare capitalism, or going beyond capitalism altogether?',
    options: [
      {
        label:
          'A generous, egalitarian mixed economy with universal healthcare, free education, strong unions, and private enterprise regulated for the public good.',
        effects: {
          'social-democracy': 4,
          'democratic-socialism': -3,
          'eco-socialism': -2,
        },
      },
      {
        label:
          'Ending capitalist ownership entirely—replacing it with democratic public, social, and cooperative ownership of the economy.',
        effects: {
          'democratic-socialism': 4,
          'eco-socialism': 2,
          'market-socialism': 2,
          'social-democracy': -3,
        },
      },
      {
        label:
          'Replacing investor-owned corporations primarily with worker cooperatives competing in transparent, democratically regulated markets.',
        effects: {
          'market-socialism': 4,
          'social-democracy': -1,
        },
      },
      {
        label:
          'Building self-governing industry guilds and autonomous community assemblies that dismantle capitalism from the workplace and neighborhood up.',
        effects: {
          'guild-socialism': 4,
          'bookchin-communalism': 3,
          neozapatismo: 3,
          'social-democracy': -3,
        },
      },
    ],
  },
  {
    id: 'rm-decarbonization',
    group: 'reform-market',
    topic: 'Decarbonization Policy',
    prompt: 'Which policy tool should carry the heaviest weight in cutting emissions under a democratic left government?',
    options: [
      {
        label:
          'Direct public planning: hard production caps, phasing out fossil fuels, and rationing high-carbon luxuries where needed.',
        effects: {
          'eco-socialism': 4,
          'social-democracy': -2,
          'market-socialism': -2,
        },
      },
      {
        label:
          'Carbon pricing, clean-energy subsidies, and green industrial investment paired with progressive tax rebates for households.',
        effects: {
          'social-democracy': 4,
          'market-socialism': 2,
          'democratic-socialism': 1,
          'eco-socialism': -2,
        },
      },
      {
        label:
          'Municipalized energy commons, local land stewardship, and community-run ecological restoration outside national market schemes.',
        effects: {
          'bookchin-communalism': 4,
          neozapatismo: 4,
          'eco-socialism': 2,
          'guild-socialism': 1,
          'social-democracy': -2,
        },
      },
    ],
  },
  {
    id: 'rm-planning-markets',
    group: 'reform-market',
    topic: 'Coordination Mechanism',
    prompt: 'In a post-capitalist democratic economy, how should everyday consumer goods and services be allocated?',
    options: [
      {
        label:
          'Mostly through decentralized markets among worker cooperatives and public banks, paired with universal basic services.',
        effects: {
          'market-socialism': 4,
          'social-democracy': 2,
          'eco-socialism': -2,
        },
      },
      {
        label:
          'Mostly through participatory democratic planning and decommodification—essential goods should never depend on market prices.',
        effects: {
          'democratic-socialism': 3,
          'eco-socialism': 3,
          'market-socialism': -3,
          'social-democracy': -2,
        },
      },
      {
        label:
          'Through federated neighborhood assemblies and autonomous community commons sharing resources directly without a bureaucratic state plan.',
        effects: {
          'bookchin-communalism': 4,
          neozapatismo: 4,
          'market-socialism': -2,
          'social-democracy': -2,
        },
      },
      {
        label:
          'Through democratic coordination between national producer guilds and citizen-consumer councils.',
        effects: {
          'guild-socialism': 4,
          'democratic-socialism': 1,
          'market-socialism': 1,
        },
      },
    ],
  },
  {
    id: 'rm-climate-strategy',
    group: 'reform-market',
    topic: 'Ecological Priority',
    prompt: 'How central should the climate crisis and biodiversity collapse be to left-wing identity?',
    options: [
      {
        label:
          'The single defining axis of 21st-century socialism; every economic policy must be judged first by planetary boundaries.',
        effects: {
          'eco-socialism': 4,
          'democratic-socialism': 1,
        },
      },
      {
        label:
          'Central, as part of a broader economic agenda covering wages, ownership, democracy, and social security.',
        effects: {
          'democratic-socialism': 2,
          'social-democracy': 2,
          'market-socialism': 2,
          'guild-socialism': 2,
        },
      },
      {
        label:
          'Ecological crisis stems directly from social hierarchy and colonial extraction; solving it requires social ecology and Indigenous-rooted community autonomy.',
        effects: {
          'bookchin-communalism': 4,
          neozapatismo: 4,
          'eco-socialism': 2,
          'social-democracy': -2,
        },
      },
    ],
  },
  {
    id: 'rm-guild-state',
    group: 'reform-market',
    topic: 'Guilds & Producer Control',
    prompt: 'How should workers exercise control inside a democratic socialist economy?',
    options: [
      {
        label:
          'Through self-governing national industry guilds partnered with a decentralized democratic state representing consumers and citizens.',
        effects: {
          'guild-socialism': 4,
          'democratic-socialism': 1,
          'market-socialism': 1,
          'social-democracy': -1,
        },
      },
      {
        label:
          'Through public ownership managed by elected government ministries, regulatory agencies, and strong collective bargaining.',
        effects: {
          'social-democracy': 3,
          'democratic-socialism': 2,
          'guild-socialism': -3,
        },
      },
      {
        label:
          'Through autonomous workplace cooperatives competing in markets without top-down national industry guilds.',
        effects: {
          'market-socialism': 3,
          'guild-socialism': -2,
        },
      },
    ],
  },
  {
    id: 'rm-municipal-autonomy',
    group: 'reform-market',
    topic: 'Municipalism & Autonomy',
    prompt: 'Should left strategy prioritize winning the nation-state, or building federated local assemblies and autonomous communities outside it?',
    options: [
      {
        label:
          'Build face-to-face neighborhood and municipal assemblies federated regionally to hollow out and replace the nation-state (Libertarian Municipalism).',
        effects: {
          'bookchin-communalism': 4,
          neozapatismo: 2,
          'eco-socialism': 1,
          'social-democracy': -3,
          'democratic-socialism': -1,
        },
      },
      {
        label:
          'Reject taking state power altogether; build autonomous, Indigenous-rooted, directly democratic communities that "lead by obeying."',
        effects: {
          neozapatismo: 4,
          'bookchin-communalism': 2,
          'social-democracy': -4,
          'guild-socialism': -2,
        },
      },
      {
        label:
          'Contest and transform the nation-state through elections, legislation, and national economic institutions.',
        effects: {
          'social-democracy': 3,
          'democratic-socialism': 3,
          'guild-socialism': 2,
          'market-socialism': 1,
          neozapatismo: -4,
          'bookchin-communalism': -3,
        },
      },
    ],
  },
];

/* RUNNING STATS:START (auto-generated by: npm run stats:update)
 * File: Reform / Market / Eco (6 questions)
 * Peer avg: 5.6 touches | 22.7 range
 *
 * Tendency               FileQs FileAvg  File%  AllQs  AllAvg   All%  Flag
 * ------------------------------------------------------------------------------
 * eco-socialism               5   +3.92  49.6%     25  +14.42  34.0%  OK
 * bookchin-communalism        5   +5.42  38.3%     24  +15.85  33.1%  OK
 * neozapatismo                5   +5.08  39.5%     21  +13.96  31.8%  OK
 * democratic-socialism        6   +4.25  43.4%     30  +12.51  37.4%  OK
 * market-socialism            6   +3.83  42.1%     23  +10.61  35.7%  OK
 * guild-socialism             6   +2.67  34.8%     26   +9.75  35.7%  OK
 * social-democracy            6   -1.92  37.8%     22   -2.11  42.2%  OVER
 * RUNNING STATS:END */
