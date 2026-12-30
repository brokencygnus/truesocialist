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
          'Ending capitalist ownership through democratic public, social, and cooperative ownership of the economy.',
        effects: {
          'democratic-socialism': 4,
          eurocommunism: 2,
          'eco-socialism': 2,
          'market-socialism': 1,
          'social-democracy': -3,
        },
      },
      {
        label:
          'Replacing investor-owned corporations primarily with worker-managed enterprises competing in democratically regulated markets.',
        effects: {
          'market-socialism': 4,
          titoism: 3,
          'social-democracy': -1,
        },
      },
      {
        label:
          'Organizing production through self-governing national industry guilds partnered with a decentralized democratic state representing citizens and consumers.',
        effects: {
          'guild-socialism': 4,
          'democratic-socialism': 1,
          'social-democracy': -3,
        },
      },
    ],
  },
  {
    id: 'rm-party-tradition',
    group: 'reform-market',
    topic: 'Party & Democratic Transition',
    prompt: 'Which political vehicle and constitutional strategy best fits a democratic transition to socialism?',
    options: [
      {
        label:
          'A mass pluralist communist party rooted in working-class struggles that breaks with Moscow, defends civil liberties, and builds broad democratic alliances.',
        effects: {
          eurocommunism: 4,
          'democratic-socialism': 1,
          'social-democracy': -1,
          titoism: -1,
        },
      },
      {
        label:
          'An open democratic socialist movement combining electoral politics, strong unions, and democratization of both state and workplace.',
        effects: {
          'democratic-socialism': 4,
          eurocommunism: 2,
          'eco-socialism': 1,
          'social-democracy': 1,
        },
      },
      {
        label:
          'A disciplined ruling socialist party defending national sovereignty, non-alignment, and decentralized self-managed enterprises rather than multi-party liberalism.',
        effects: {
          titoism: 4,
          eurocommunism: -3,
          'social-democracy': -3,
        },
      },
      {
        label:
          'A center-left parliamentary party winning durable welfare reforms, progressive taxation, and labor bargaining rights inside a constitutional democracy.',
        effects: {
          'social-democracy': 4,
          'democratic-socialism': -2,
          titoism: -3,
        },
      },
    ],
  },
  {
    id: 'rm-planning-markets',
    group: 'reform-market',
    topic: 'Coordination Mechanism',
    prompt: 'In a post-capitalist economy, how should everyday consumer goods and services be allocated?',
    options: [
      {
        label:
          'Through decentralized markets among worker cooperatives and public banks, paired with universal basic services.',
        effects: {
          'market-socialism': 4,
          titoism: 2,
          'social-democracy': 1,
          'eco-socialism': -2,
        },
      },
      {
        label:
          'Through socially owned enterprises with workers’ councils operating inside a socialist market under federal coordination and non-aligned trade.',
        effects: {
          titoism: 4,
          'market-socialism': 2,
          'social-democracy': -2,
        },
      },
      {
        label:
          'Mostly through democratic planning and decommodification so essential goods never depend on market prices or endless growth.',
        effects: {
          'eco-socialism': 4,
          'democratic-socialism': 2,
          eurocommunism: 1,
          'market-socialism': -3,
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
    id: 'rm-decarbonization',
    group: 'reform-market',
    topic: 'Decarbonization Policy',
    prompt: 'Which policy tool should carry the heaviest weight in cutting emissions under a left government?',
    options: [
      {
        label:
          'Direct public ecological planning: hard production caps, phasing out fossil fuels, and rationing high-carbon luxuries where needed.',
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
          'Public ownership of energy and transit coordinated through democratic alliances spanning unions, local governments, and progressive parties.',
        effects: {
          eurocommunism: 3,
          'democratic-socialism': 3,
          'eco-socialism': 2,
          'guild-socialism': 1,
        },
      },
      {
        label:
          'Self-managed regional enterprises and federal industrial planning aimed at rapid modernization alongside worker control.',
        effects: {
          titoism: 3,
          'market-socialism': 2,
          'eco-socialism': -1,
        },
      },
    ],
  },
  {
    id: 'rm-public-services',
    group: 'reform-market',
    topic: 'Public Services & Healthcare',
    prompt: 'How should core services like healthcare, housing, and transit be run and financed?',
    options: [
      {
        label:
          'Fully decommodified and publicly funded as universal rights, managed by public agencies accountable to local riders, tenants, and patients.',
        effects: {
          'democratic-socialism': 3,
          'eco-socialism': 3,
          eurocommunism: 2,
          'market-socialism': -2,
        },
      },
      {
        label:
          'Operated as autonomous service guilds run by nurses, drivers, and builders under charters negotiated with democratic consumer councils.',
        effects: {
          'guild-socialism': 4,
          'democratic-socialism': 1,
          'social-democracy': -1,
        },
      },
      {
        label:
          'Delivered by a mix of public utilities and competing non-profit cooperatives, funded through progressive taxes and universal citizen dividends.',
        effects: {
          'market-socialism': 4,
          titoism: 2,
          'eco-socialism': -1,
        },
      },
      {
        label:
          'Guaranteed through universal public insurance, strict price controls, and strong regulatory compacts alongside private and municipal providers.',
        effects: {
          'social-democracy': 4,
          eurocommunism: 2,
          titoism: -2,
        },
      },
    ],
  },
  {
    id: 'rm-foreign-alignment',
    group: 'reform-market',
    topic: 'Internationalism & Sovereignty',
    prompt: 'How should a socialist government position itself between rival global power blocs?',
    options: [
      {
        label:
          'Non-alignment and national independence from both superpower blocs, building solidarity across newly independent and developing states.',
        effects: {
          titoism: 4,
          'eco-socialism': 1,
          eurocommunism: 1,
        },
      },
      {
        label:
          'Break with foreign bloc tutelage to pursue an independent, pluralist socialist path integrated into regional democratic institutions.',
        effects: {
          eurocommunism: 4,
          'democratic-socialism': 2,
          'social-democracy': 1,
          titoism: -1,
        },
      },
      {
        label:
          'Work inside existing democratic alliances and multilateral treaties to enforce labor, tax, and climate standards.',
        effects: {
          'social-democracy': 4,
          'market-socialism': 1,
          titoism: -2,
        },
      },
      {
        label:
          'Prioritize international climate debt, global degrowth justice, and binding ecological limits over national GDP competition.',
        effects: {
          'eco-socialism': 4,
          'democratic-socialism': 2,
          'guild-socialism': 1,
          titoism: -1,
        },
      },
    ],
  },
];

/* RUNNING STATS:START (auto-generated by: npm run stats:update)
 * File: Reform / Market / Eco (6 questions)
 * Peer avg: 5.7 touches | 23.1 range
 *
 * Tendency               FileQs FileAvg  File%  AllQs  AllAvg   All%  Flag
 * ------------------------------------------------------------------------------
 * guild-socialism             5   +3.50  25.0%     31  +16.58  35.4%  UNDER
 * market-socialism            5   +3.50  47.7%     28  +18.28  38.4%  OK
 * eurocommunism               6   +4.50  39.5%     29  +12.25  39.3%  OK
 * democratic-socialism        6   +5.00  43.5%     36  +17.93  38.9%  OK
 * eco-socialism               6   +3.25  41.0%     32  +18.75  33.0%  OK
 * titoism                     6   +3.00  37.0%     31  +17.64  35.2%  OK
 * social-democracy            6   +1.75  39.8%     28   +2.23  44.3%  OVER
 * RUNNING STATS:END */
