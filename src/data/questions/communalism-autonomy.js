/**
 * Tendency Group Questions: Communalism & Democratic Autonomy
 */
export const COMMUNALISM_AUTONOMY_QUESTIONS = [
  {
    id: 'ca-legitimacy-basis',
    group: 'communalism-autonomy',
    topic: 'Foundation of Autonomy',
    prompt: 'What historical and social framework best anchors self-governing communities outside the nation-state?',
    options: [
      {
        label:
          'A rationalist theory of social hierarchy and ecology rooted in Western civic democracy, city assemblies, and municipal citizenship.',
        effects: {
          'bookchin-communalism': 4,
          'democratic-confederalism': -1,
          neozapatismo: -2,
        },
      },
      {
        label:
          'A multi-ethnic, women-centered confederation built out of national liberation struggles, replacing the nation-state with pluralist democratic self-administration.',
        effects: {
          'democratic-confederalism': 4,
          'bookchin-communalism': 1,
          neozapatismo: 1,
        },
      },
      {
        label:
          'Indigenous communal memory, agrarian land defense, and rotating local governance guided by "leading by obeying" rather than abstract blueprints.',
        effects: {
          neozapatismo: 4,
          'democratic-confederalism': 1,
          'bookchin-communalism': -2,
        },
      },
    ],
  },
  {
    id: 'ca-economy-ecology',
    group: 'communalism-autonomy',
    topic: 'Economy & Regional Trade',
    prompt: 'How should an autonomous region organize production, land, and trade with the outside world?',
    options: [
      {
        label:
          'Municipalize land and productive enterprises directly under citizens’ assemblies, eliminating market profit inside a federated regional ecological economy.',
        effects: {
          'bookchin-communalism': 4,
          'democratic-confederalism': 1,
          neozapatismo: -1,
        },
      },
      {
        label:
          'Build a pluralist social economy led by women’s and agricultural cooperatives while permitting limited local trade and small family holdings where survival demands it.',
        effects: {
          'democratic-confederalism': 4,
          'bookchin-communalism': 1,
          neozapatismo: 1,
        },
      },
      {
        label:
          'Ground production in collective Indigenous land stewardship, subsistence food sovereignty, and dignified trade cooperatives outside corporate supply chains.',
        effects: {
          neozapatismo: 4,
          'democratic-confederalism': 1,
          'bookchin-communalism': -1,
        },
      },
    ],
  },
  {
    id: 'ca-self-defense',
    group: 'communalism-autonomy',
    topic: 'Armed Defense & Alliances',
    prompt: 'When surrounding states or reactionary forces threaten an autonomous region, how should defense be organized?',
    options: [
      {
        label:
          'Civic militias subordinated directly to federated neighborhood assemblies, rejecting permanent standing armies and great-power military alliances.',
        effects: {
          'bookchin-communalism': 4,
          neozapatismo: 1,
          'democratic-confederalism': -1,
        },
      },
      {
        label:
          'Disciplined, gender-autonomous self-defense forces capable of holding territory, willing to accept tactical ceasefires or outside air support if survival demands it.',
        effects: {
          'democratic-confederalism': 4,
          'bookchin-communalism': -1,
          neozapatismo: -1,
        },
      },
      {
        label:
          'A defensive community-rooted insurgent force focused on protecting Indigenous land and civilian life while prioritizing political dialogue and global civil-society solidarity.',
        effects: {
          neozapatismo: 4,
          'democratic-confederalism': 1,
        },
      },
    ],
  },
  {
    id: 'ca-gender-culture',
    group: 'communalism-autonomy',
    topic: 'Liberation & Social Structure',
    prompt: 'Which social pillar should sit at the center of daily communal institutions?',
    options: [
      {
        label:
          'Direct, face-to-face neighborhood assemblies exercising binding policy decisions, paired with regional confederal councils of recallable delegates.',
        effects: {
          'bookchin-communalism': 4,
          'democratic-confederalism': 1,
          neozapatismo: 1,
        },
      },
      {
        label:
          'Mandatory dual co-leadership by women and men at every level, autonomous women’s academies and courts, and guaranteed representation for minority communities.',
        effects: {
          'democratic-confederalism': 4,
          'bookchin-communalism': 1,
        },
      },
      {
        label:
          'Slow, consensus-oriented communal councils rotating offices across families and villages, rejecting vanguard ideology and naming no universal template for other regions.',
        effects: {
          neozapatismo: 4,
          'bookchin-communalism': -1,
        },
      },
    ],
  },
];

/* RUNNING STATS:START (auto-generated by: npm run stats:update)
 * File: Communalism & Autonomy (4 questions)
 * Peer avg: 4.0 touches | 19.7 range
 *
 * Tendency               FileQs FileAvg  File%  AllQs  AllAvg   All%  Flag
 * ------------------------------------------------------------------------------
 * democratic-confederalism      4   +6.33  46.3%     26  +19.10  33.9%  OK
 * neozapatismo                4   +5.33  46.7%     23  +16.88  37.7%  OK
 * bookchin-communalism        4   +4.67  46.0%     26  +16.44  35.8%  OK
 * RUNNING STATS:END */
