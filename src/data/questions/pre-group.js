/**
 * Pre-Group Tiebreaker Questions — 3 targeted questions per similar group pair.
 * Shown between the general round and group round when the user's top two
 * general-round groups match a configured similar pair.
 */

export const SIMILAR_GROUP_PAIRS = [
  {
    id: 'trotskyism__left-communism',
    groups: ['trotskyism', 'left-communism'],
    label: 'Trotskyism vs. Left Communism',
  },
  {
    id: 'left-communism__ultra-left-auto',
    groups: ['left-communism', 'ultra-left-auto'],
    label: 'Left Communism vs. Communization / Ultra-Left',
  },
  {
    id: 'ultra-left-auto__anarchism',
    groups: ['ultra-left-auto', 'anarchism'],
    label: 'Communization / Ultra-Left vs. Anarchism',
  },
  {
    id: 'ml-family__maoist',
    groups: ['ml-family', 'maoist'],
    label: 'Marxism-Leninism vs. Maoism',
  },
  {
    id: 'ml-family__trotskyism',
    groups: ['ml-family', 'trotskyism'],
    label: 'Marxism-Leninism vs. Trotskyism',
  },
  {
    id: 'classical-marxism__left-communism',
    groups: ['classical-marxism', 'left-communism'],
    label: 'Classical Marxism vs. Left Communism',
  },
  {
    id: 'reform-market__anarchism',
    groups: ['reform-market', 'anarchism'],
    label: 'Dem / Market / Eco vs. Anarchism',
  },
];

export const PRE_GROUP_QUESTIONS = [
  // --- Trotskyism vs. Left Communism ---
  {
    id: 'pg-trot-lc-fronts',
    group: 'pre-group',
    pair: ['trotskyism', 'left-communism'],
    topic: 'Tiebreaker · United Fronts',
    prompt: 'Should revolutionaries form united fronts with reformist workers’ parties or enter them tactically?',
    options: [
      {
        label:
          'Yes. United fronts and tactical entryism expose reformist leaders while winning rank-and-file workers toward a revolutionary program.',
        effects: {
          trotskyism: 3,
          'orthodox-trotskyism': 3,
          'heterodox-trotskyism': 2,
          'left-communism': -2,
          'programma-bordigism': -3,
          'battaglia-damenism': -2,
        },
      },
      {
        label:
          'No. Political united fronts and entryism dilute revolutionary clarity and subordinate the working class to social-democratic or Stalinist apparatus.',
        effects: {
          'left-communism': 3,
          'programma-bordigism': 3,
          'battaglia-damenism': 3,
          'council-communism': 2,
          'council-unitarian': 2,
          'council-dualist': 2,
          'camatte-invariance': 2,
          trotskyism: -2,
          'orthodox-trotskyism': -3,
        },
      },
      {
        label:
          'Coordinate with rank-and-file workers in specific strikes or defensive struggles, without entering reformist parties or forming joint political blocs.',
        effects: {
          'heterodox-trotskyism': 2,
          'battaglia-damenism': 2,
          'council-dualist': 1,
          trotskyism: 1,
        },
      },
    ],
  },
  {
    id: 'pg-trot-lc-transitional',
    group: 'pre-group',
    pair: ['trotskyism', 'left-communism'],
    topic: 'Tiebreaker · Transitional Demands',
    prompt: 'Should revolutionaries put forward "transitional demands" (such as sliding scales of wages or workers’ control) that bridge immediate needs to revolution?',
    options: [
      {
        label:
          'Yes. Transitional demands connect everyday struggles directly to the seizure of power and expose capitalism’s inability to meet basic needs.',
        effects: {
          trotskyism: 3,
          'orthodox-trotskyism': 3,
          'heterodox-trotskyism': 2,
          'programma-bordigism': -3,
          'council-unitarian': -3,
          'council-dualist': -3,
        },
      },
      {
        label:
          'No. Transitional demands blur the line between immediate economic defense and the revolutionary program, breeding illusions in managing capital.',
        effects: {
          'left-communism': 3,
          'programma-bordigism': 3,
          'battaglia-damenism': 3,
          'council-communism': 3,
          'council-unitarian': 3,
          'council-dualist': 3,
          'camatte-invariance': 2,
          trotskyism: -2,
          'orthodox-trotskyism': -3,
        },
      },
      {
        label:
          'Support immediate defensive demands in workplaces, while stating openly that they cannot gradually accumulate into revolution.',
        effects: {
          'battaglia-damenism': 2,
          'left-communism': 1,
          'heterodox-trotskyism': 1,
        },
      },
    ],
  },
  {
    id: 'pg-trot-lc-1921',
    group: 'pre-group',
    pair: ['trotskyism', 'left-communism'],
    topic: 'Tiebreaker · 1921 & Degeneration',
    prompt: 'When did the Russian Revolution lose its proletarian character?',
    options: [
      {
        label:
          'During the mid-to-late 1920s, when Stalinist bureaucracy usurped political power from the soviets under conditions of isolation and defeat abroad.',
        effects: {
          trotskyism: 3,
          'orthodox-trotskyism': 3,
          'heterodox-trotskyism': 2,
          'council-unitarian': -2,
          'council-dualist': -2,
          'programma-bordigism': -2,
        },
      },
      {
        label:
          'Earlier than Stalin’s consolidation: the crushing of Kronstadt, subordination of soviets to the party-state, or the 1921 NEP and United Front turn signaled the break.',
        effects: {
          'left-communism': 3,
          'programma-bordigism': 3,
          'battaglia-damenism': 3,
          'council-communism': 3,
          'council-unitarian': 3,
          'council-dualist': 3,
          'camatte-invariance': 2,
          'orthodox-trotskyism': -2,
        },
      },
      {
        label:
          'Civil-war emergency measures were forced on the Bolsheviks, yet party substitutionism and state-capitalist dynamics took root before Stalin won full control.',
        effects: {
          'heterodox-trotskyism': 2,
          'battaglia-damenism': 2,
          'left-communism': 1,
          trotskyism: 1,
        },
      },
    ],
  },

  // --- Left Communism vs. Communization / Ultra-Left ---
  {
    id: 'pg-lc-ul-transition',
    group: 'pre-group',
    pair: ['left-communism', 'ultra-left-auto'],
    topic: 'Tiebreaker · Transition & Value',
    prompt: 'After capital loses political control, is there a transitional phase of workers’ management or labor-time accounting?',
    options: [
      {
        label:
          'Yes. The proletariat needs a transitional phase—either a party-led dictatorship or federated workers’ councils coordinating production and distribution.',
        effects: {
          'left-communism': 3,
          'programma-bordigism': 3,
          'battaglia-damenism': 3,
          'council-communism': 3,
          'council-unitarian': 2,
          'council-dualist': 3,
          communization: -3,
        },
      },
      {
        label:
          'No. Any transitional state, labor-time voucher, or self-management of firms preserves value, wages, and capital. Revolution must immediately communize relations.',
        effects: {
          communization: 3,
          situationism: 2,
          autonomism: 2,
          'left-accelerationism': 1,
          'programma-bordigism': -2,
          'council-dualist': -2,
        },
      },
      {
        label:
          'Councils are necessary to coordinate immediate needs, yet their task is dissolving commodity exchange and wage labor right away rather than managing enterprises.',
        effects: {
          'council-unitarian': 2,
          situationism: 2,
          communization: 2,
          'left-communism': 1,
        },
      },
    ],
  },
  {
    id: 'pg-lc-ul-proletariat',
    group: 'pre-group',
    pair: ['left-communism', 'ultra-left-auto'],
    topic: 'Tiebreaker · Class Affirmation',
    prompt: 'Is revolution the political triumph of the working class as a class, or the immediate abolition of proletarian identity itself?',
    options: [
      {
        label:
          'Revolution is the affirmation and organized seizure of power by the proletariat acting as a class-for-itself through its party or councils.',
        effects: {
          'left-communism': 3,
          'programma-bordigism': 3,
          'battaglia-damenism': 3,
          'council-communism': 2,
          'council-dualist': 3,
          'council-unitarian': 2,
          communization: -2,
        },
      },
      {
        label:
          'The proletariat is a category bound up with capital. Revolution is its self-abolition alongside wage labor, work, and the separation of everyday life.',
        effects: {
          communization: 3,
          situationism: 3,
          autonomism: 3,
          'left-accelerationism': 2,
          'camatte-invariance': 2,
          'programma-bordigism': -2,
          'battaglia-damenism': -2,
        },
      },
      {
        label:
          'Struggles begin from workers defending their immediate interests, then win only by refusing work and breaking beyond workplace identity.',
        effects: {
          autonomism: 2,
          situationism: 2,
          'council-unitarian': 1,
          communization: 1,
        },
      },
    ],
  },
  {
    id: 'pg-lc-ul-org',
    group: 'pre-group',
    pair: ['left-communism', 'ultra-left-auto'],
    topic: 'Tiebreaker · Form of Organization',
    prompt: 'Which organizational form matches the present period of class struggle?',
    options: [
      {
        label:
          'An invariant revolutionary party holding programmatic continuity, or structured factory councils paired with small propaganda groups.',
        effects: {
          'left-communism': 3,
          'programma-bordigism': 3,
          'battaglia-damenism': 3,
          'council-communism': 3,
          'council-dualist': 3,
          'council-unitarian': 2,
          communization: -2,
        },
      },
      {
        label:
          'Informal autonomous networks, wildcat strikes, refusal of work, and rupture outside permanent parties or standing council organs.',
        effects: {
          communization: 3,
          autonomism: 3,
          situationism: 3,
          'left-accelerationism': 1,
          'camatte-invariance': 2,
          'programma-bordigism': -3,
          'battaglia-damenism': -2,
        },
      },
      {
        label:
          'Small theoretical circles and publishing groups that analyze the current cycle of struggles without claiming party leadership.',
        effects: {
          'council-dualist': 2,
          communization: 2,
          situationism: 1,
          'camatte-invariance': 1,
        },
      },
    ],
  },

  // --- Communization / Ultra-Left vs. Anarchism ---
  {
    id: 'pg-ul-an-value',
    group: 'pre-group',
    pair: ['ultra-left-auto', 'anarchism'],
    topic: 'Tiebreaker · Value vs. Authority',
    prompt: 'What is the primary relation that revolution must undo?',
    options: [
      {
        label:
          'The capitalist value form: wage labor, commodity exchange, and the subsumption of social life under capital. State hierarchy flows from those relations.',
        effects: {
          communization: 3,
          situationism: 3,
          autonomism: 3,
          'left-accelerationism': 2,
          'anarcho-communism': -1,
          mutualism: -2,
        },
      },
      {
        label:
          'Coercive authority and domination across every sphere—the state, bosses, patriarchy, and formal hierarchy—not only capitalist value production.',
        effects: {
          'libertarian-socialism': 3,
          'anarcho-communism': 3,
          'anarcho-collectivism': 3,
          'anarcho-syndicalism': 3,
          platformism: 3,
          'insurrectionary-anarchism': 3,
          'anarchism-wo-adj': 3,
          mutualism: 2,
          'anarcho-primitivism': 2,
          egoism: 2,
          communization: -1,
        },
      },
      {
        label:
          'Dismantle the value form and coercive authority simultaneously; neither can be abolished while the other remains intact.',
        effects: {
          'anarcho-communism': 2,
          communization: 2,
          situationism: 2,
          'libertarian-socialism': 1,
        },
      },
    ],
  },
  {
    id: 'pg-ul-an-moral',
    group: 'pre-group',
    pair: ['ultra-left-auto', 'anarchism'],
    topic: 'Tiebreaker · Prefiguration vs. Rupture',
    prompt: 'Should radicals build permanent prefigurative federations and mutual-aid institutions inside capitalism today?',
    options: [
      {
        label:
          'No. Blueprints, moral appeals, and permanent alternative islands tend to get reabsorbed by capital. Communization emerges directly from material rupture.',
        effects: {
          communization: 3,
          'left-accelerationism': 2,
          situationism: 2,
          autonomism: 1,
          'anarcho-syndicalism': -2,
          platformism: -2,
          mutualism: -2,
        },
      },
      {
        label:
          'Yes. Mutual-aid networks, affinity groups, horizontal federations, or syndicalist unions prefigure stateless society and give movements durable capacity.',
        effects: {
          'libertarian-socialism': 2,
          'anarcho-communism': 3,
          'anarcho-collectivism': 3,
          'anarcho-syndicalism': 3,
          platformism: 3,
          'anarchism-wo-adj': 3,
          mutualism: 3,
          'anarcho-primitivism': 1,
          communization: -2,
        },
      },
      {
        label:
          'Use immediate direct action and informal mutual aid in struggle, without hardening them into permanent federations or formal blueprints.',
        effects: {
          'insurrectionary-anarchism': 3,
          egoism: 2,
          autonomism: 2,
          communization: 2,
        },
      },
    ],
  },
  {
    id: 'pg-ul-an-work',
    group: 'pre-group',
    pair: ['ultra-left-auto', 'anarchism'],
    topic: 'Tiebreaker · Work & Self-Management',
    prompt: 'What happens to wage work and workplaces after capitalism?',
    options: [
      {
        label:
          'Refuse the glorification of labor and worker-managed factories. Break the boundary between production and daily life through post-work automation or communization.',
        effects: {
          communization: 3,
          'left-accelerationism': 3,
          situationism: 3,
          autonomism: 3,
          'anarcho-syndicalism': -2,
          'anarcho-collectivism': -2,
          mutualism: -2,
        },
      },
      {
        label:
          'Reclaim workplaces under voluntary, worker-controlled associations, syndicates, or federated communes organized around mutual aid and free association.',
        effects: {
          'libertarian-socialism': 2,
          'anarcho-syndicalism': 3,
          'anarcho-collectivism': 3,
          'anarcho-communism': 3,
          platformism: 2,
          'anarchism-wo-adj': 3,
          mutualism: 3,
          communization: -2,
          'left-accelerationism': -2,
        },
      },
      {
        label:
          'Eliminate wage compulsion and unnecessary toil so people keep only the cooperative activity they freely choose for shared needs.',
        effects: {
          'anarcho-communism': 2,
          egoism: 2,
          'anarcho-primitivism': 2,
          situationism: 2,
          autonomism: 1,
        },
      },
    ],
  },

  // --- Marxism-Leninism vs. Maoism ---
  {
    id: 'pg-ml-mao-two-line',
    group: 'pre-group',
    pair: ['ml-family', 'maoist'],
    topic: 'Tiebreaker · Two-Line Struggle',
    prompt: 'Inside a ruling or underground Communist Party, how should sharp ideological disagreements be handled?',
    options: [
      {
        label:
          'Settle disputes at party congresses and enforce strict democratic-centralist unity afterward; organized internal factions weaken execution.',
        effects: {
          'marxism-leninism': 3,
          arml: 3,
          'ml-pragmatic': 2,
          'legacy-ml': 3,
          'arml-hoxhaism': 3,
          'arml-stalinism': 3,
          'ml-khrushchevite': 2,
          titoism: 1,
          guevarism: 1,
          eurocommunism: 1,
          juche: 1,
          mlm: -3,
          'mlmpm-gonzaloism': -3,
          'mlmpm-sisonite': -3,
        },
      },
      {
        label:
          'Wage open "two-line struggle" and mass ideological campaigns so revisionist lines inside the party are exposed before they capture leadership.',
        effects: {
          mlm: 3,
          'mlmpm-gonzaloism': 3,
          'mlmpm-sisonite': 3,
          'maoism-third-worldism': 3,
          'prachanda-path': 2,
          'arml-hoxhaism': -3,
          'ml-khrushchevite': -3,
          'legacy-ml': -2,
        },
      },
      {
        label:
          'Combine periodic ideological rectification and mass criticism with firm party discipline once a line is adopted.',
        effects: {
          'ml-mzt': 3,
          'mlm-dengism': 2,
          arml: 1,
          'marxism-leninism': 1,
        },
      },
    ],
  },
  {
    id: 'pg-ml-mao-ppw',
    group: 'pre-group',
    pair: ['ml-family', 'maoist'],
    topic: 'Tiebreaker · Path to State Power',
    prompt: 'In industrialized, urban-majority societies, what is the primary strategic path to state power?',
    options: [
      {
        label:
          'Organize the industrial working class, mass fronts, and disciplined vanguard party toward urban insurrection and seizing centralized state power.',
        effects: {
          'marxism-leninism': 3,
          arml: 2,
          'legacy-ml': 3,
          'arml-stalinism': 3,
          'arml-hoxhaism': 3,
          'ml-khrushchevite': 2,
          'ml-pragmatic': 2,
          eurocommunism: 1,
          'mlmpm-gonzaloism': -3,
        },
      },
      {
        label:
          'Protracted People’s War: build clandestine red bases and escalating popular armed power to surround and defeat the bourgeois state.',
        effects: {
          mlm: 3,
          'mlmpm-gonzaloism': 3,
          'mlmpm-sisonite': 3,
          'maoism-third-worldism': 2,
          'prachanda-path': 2,
          'ml-khrushchevite': -3,
          'legacy-ml': -2,
        },
      },
      {
        label:
          'Apply Protracted People’s War in semi-colonial or rural conditions, while relying on urban mass struggle, anti-imperialist fronts, or flexible tactics elsewhere.',
        effects: {
          'ml-mzt': 3,
          'mlmpm-sisonite': 2,
          'prachanda-path': 2,
          guevarism: 2,
          'marxism-leninism': 1,
          'mlm-dengism': 1,
        },
      },
    ],
  },
  {
    id: 'pg-ml-mao-cultural-rev',
    group: 'pre-group',
    pair: ['ml-family', 'maoist'],
    topic: 'Tiebreaker · Class Struggle Under Socialism',
    prompt: 'After the bourgeoisie is expropriated and planning is established, how does class struggle continue?',
    options: [
      {
        label:
          'Mainly through defending the socialist state against imperialism and correcting bureaucratic errors—not permanent mass rebellions against the Communist Party.',
        effects: {
          'marxism-leninism': 3,
          arml: 2,
          'legacy-ml': 3,
          'arml-stalinism': 3,
          'arml-hoxhaism': 2,
          'ml-khrushchevite': 3,
          'mlm-dengism': 3,
          'ml-pragmatic': 2,
          juche: 2,
          'mlmpm-gonzaloism': -3,
        },
      },
      {
        label:
          'A new bourgeoisie regenerates inside the party itself. Stopping restoration requires mass ideological struggle and Cultural Revolutions against capitalist roaders.',
        effects: {
          mlm: 3,
          'mlmpm-gonzaloism': 3,
          'mlmpm-sisonite': 3,
          'maoism-third-worldism': 3,
          'ml-mzt': 2,
          'mlm-dengism': -3,
          'ml-khrushchevite': -3,
        },
      },
      {
        label:
          'Keep mass criticism and party rectification alive to check bureaucracy, while maintaining unified party discipline and production.',
        effects: {
          'ml-mzt': 2,
          'prachanda-path': 2,
          guevarism: 2,
          titoism: 1,
          arml: 1,
        },
      },
    ],
  },

  // --- Marxism-Leninism vs. Trotskyism ---
  {
    id: 'pg-ml-trot-comintern',
    group: 'pre-group',
    pair: ['ml-family', 'trotskyism'],
    topic: 'Tiebreaker · World Party',
    prompt: 'How should the international communist movement coordinate national parties across borders?',
    options: [
      {
        label:
          'Autonomous national parties tailored to domestic conditions, linked through bilateral solidarity rather than a single binding international command.',
        effects: {
          'marxism-leninism': 3,
          arml: 3,
          'ml-pragmatic': 2,
          'legacy-ml': 3,
          'arml-stalinism': 3,
          'arml-hoxhaism': 3,
          'ml-khrushchevite': 2,
          'mlm-dengism': 2,
          juche: 3,
          trotskyism: -3,
          'orthodox-trotskyism': -3,
          'heterodox-trotskyism': -3,
        },
      },
      {
        label:
          'One unified world party operating under international democratic centralism, whose global strategy overrides national party lines.',
        effects: {
          trotskyism: 3,
          'orthodox-trotskyism': 3,
          'heterodox-trotskyism': 3,
          'arml-stalinism': -3,
          'arml-hoxhaism': -3,
          juche: -3,
        },
      },
      {
        label:
          'Maintain loose international congresses and theoretical exchange while leaving tactical authority with each national organization.',
        effects: {
          guevarism: 2,
          titoism: 1,
          'orthodox-trotskyism': 1,
          trotskyism: 1,
          'marxism-leninism': 1,
        },
      },
    ],
  },
  {
    id: 'pg-ml-trot-stalin',
    group: 'pre-group',
    pair: ['ml-family', 'trotskyism'],
    topic: 'Tiebreaker · Stalin & Soviet Bureaucracy',
    prompt: 'How should revolutionaries judge the Stalin-era Soviet bureaucracy?',
    options: [
      {
        label:
          'It defended the revolution, defeated fascism, and built planned industry. Excesses were secondary errors rather than a counter-revolution against workers’ power.',
        effects: {
          'marxism-leninism': 3,
          arml: 3,
          'legacy-ml': 3,
          'arml-stalinism': 3,
          'arml-hoxhaism': 3,
          juche: 2,
          trotskyism: -3,
          'orthodox-trotskyism': -3,
          'heterodox-trotskyism': -3,
        },
      },
      {
        label:
          'It usurped political power from the soviets and crushed workers’ democracy, requiring a political revolution (or social revolution) against bureaucratic rule.',
        effects: {
          trotskyism: 3,
          'orthodox-trotskyism': 3,
          'heterodox-trotskyism': 3,
          'arml-stalinism': -3,
          'arml-hoxhaism': -3,
        },
      },
      {
        label:
          'Recognize the industrial and anti-fascist achievements of the USSR while condemning the purges and lack of democratic accountability.',
        effects: {
          'ml-khrushchevite': 3,
          'ml-pragmatic': 2,
          titoism: 2,
          eurocommunism: 2,
          'mlm-dengism': 2,
          trotskyism: 1,
        },
      },
    ],
  },
  {
    id: 'pg-ml-trot-popular-front',
    group: 'pre-group',
    pair: ['ml-family', 'trotskyism'],
    topic: 'Tiebreaker · Popular Fronts',
    prompt: 'Are broad Popular Front alliances with progressive or anti-imperialist bourgeois parties acceptable tactics?',
    options: [
      {
        label:
          'Yes. Alliances with national-bourgeois or liberal anti-fascist forces are necessary tactics against fascism and imperialism.',
        effects: {
          'marxism-leninism': 3,
          arml: 2,
          'ml-pragmatic': 3,
          'arml-stalinism': 3,
          'ml-khrushchevite': 3,
          eurocommunism: 3,
          'mlm-dengism': 2,
          titoism: 1,
          trotskyism: -3,
          'orthodox-trotskyism': -3,
        },
      },
      {
        label:
          'No. Class independence is non-negotiable. Popular Fronts subordinate the working class to capitalist parties and have historically ended in defeat.',
        effects: {
          trotskyism: 3,
          'orthodox-trotskyism': 3,
          'heterodox-trotskyism': 3,
          'arml-stalinism': -2,
          eurocommunism: -3,
          'ml-khrushchevite': -2,
        },
      },
      {
        label:
          'Allow temporary, strictly defensive agreements against an immediate threat, as long as the workers’ party keeps political independence and stays out of bourgeois cabinets.',
        effects: {
          'legacy-ml': 2,
          'arml-hoxhaism': 1,
          guevarism: 2,
          'orthodox-trotskyism': 1,
          trotskyism: 1,
        },
      },
    ],
  },

  // --- Classical Marxism vs. Left Communism ---
  {
    id: 'pg-cl-lc-social-dem',
    group: 'pre-group',
    pair: ['classical-marxism', 'left-communism'],
    topic: 'Tiebreaker · Second International',
    prompt: 'Was the pre-1914 Second International a genuine workers’ movement that later betrayed Marxism, or structurally compromised from the start?',
    options: [
      {
        label:
          'A genuine mass workers’ movement that built Marxist education and class organization before its leadership collapsed into war support in 1914.',
        effects: {
          'classical-marxism': 3,
          'orthodox-marxism': 3,
          leninism: 3,
          luxemburgism: 2,
          'de-leonism': 3,
          'left-communism': -2,
          'programma-bordigism': -3,
          'council-unitarian': -3,
          'council-dualist': -3,
        },
      },
      {
        label:
          'Structurally compromised well before 1914. Its parliamentary habits, union bureaucracy, and reformist apparatus made betrayal inevitable.',
        effects: {
          'left-communism': 3,
          'programma-bordigism': 3,
          'battaglia-damenism': 3,
          'council-communism': 3,
          'council-unitarian': 3,
          'council-dualist': 3,
          'camatte-invariance': 2,
          'orthodox-marxism': -3,
          'de-leonism': -2,
        },
      },
      {
        label:
          'It educated millions of workers early on, yet its legalist apparatus steadily corroded revolutionary militancy long before August 1914.',
        effects: {
          luxemburgism: 3,
          'classical-marxism': 1,
          'battaglia-damenism': 1,
          'council-dualist': 1,
        },
      },
    ],
  },
  {
    id: 'pg-cl-lc-1918',
    group: 'pre-group',
    pair: ['classical-marxism', 'left-communism'],
    topic: 'Tiebreaker · 1918–1919 German Revolution',
    prompt: 'In the 1918–1919 German Revolution, should revolutionaries have contested Constituent Assembly elections or broken decisively for workers’ councils?',
    options: [
      {
        label:
          'Contest the assembly to reach workers who still trusted electoral democracy, while organizing toward an independent socialist majority.',
        effects: {
          'classical-marxism': 3,
          'orthodox-marxism': 3,
          leninism: 2,
          'de-leonism': 3,
          'council-unitarian': -3,
          'council-dualist': -2,
          'programma-bordigism': -2,
        },
      },
      {
        label:
          'Boycott the Constituent Assembly outright. Electoral politics disarmed the factory councils and handed power back to the old order and the SPD.',
        effects: {
          'left-communism': 3,
          'council-communism': 3,
          'council-unitarian': 3,
          'council-dualist': 3,
          'programma-bordigism': 3,
          'camatte-invariance': 2,
          'orthodox-marxism': -3,
          'de-leonism': -2,
        },
      },
      {
        label:
          'Center power in the workers’ councils and mass strikes, treating any electoral intervention as strictly secondary to revolutionary dual power.',
        effects: {
          luxemburgism: 3,
          'battaglia-damenism': 2,
          'classical-marxism': 1,
          leninism: 1,
        },
      },
    ],
  },
  {
    id: 'pg-cl-lc-anti-fascism',
    group: 'pre-group',
    pair: ['classical-marxism', 'left-communism'],
    topic: 'Tiebreaker · Anti-Fascist Defense',
    prompt: 'When fascism threatens the workers’ movement, should Marxists join broader efforts to defend bourgeois-democratic rights?',
    options: [
      {
        label:
          'Yes. Legal organizing space, free press, and civil liberties help the working class prepare for socialism and must be defended against reaction.',
        effects: {
          'classical-marxism': 3,
          'orthodox-marxism': 3,
          leninism: 3,
          luxemburgism: 2,
          'de-leonism': 2,
          'programma-bordigism': -3,
          'camatte-invariance': -2,
        },
      },
      {
        label:
          'No. Political "anti-fascism" rallies workers behind one fraction of capital against another. Oppose both fascism and bourgeois democracy strictly on class terrain.',
        effects: {
          'left-communism': 3,
          'programma-bordigism': 3,
          'battaglia-damenism': 2,
          'camatte-invariance': 3,
          'council-communism': 2,
          'council-unitarian': 2,
          'council-dualist': 2,
          'orthodox-marxism': -2,
        },
      },
      {
        label:
          'Organize physical self-defense of workers’ halls and strikes against fascists without lending political trust to liberal or bourgeois parties.',
        effects: {
          'battaglia-damenism': 2,
          luxemburgism: 2,
          leninism: 1,
          'classical-marxism': 1,
        },
      },
    ],
  },

  // --- Democratic / Market / Eco-Socialism vs. Anarchism ---
  {
    id: 'pg-ref-an-state',
    group: 'pre-group',
    pair: ['reform-market', 'anarchism'],
    topic: 'Tiebreaker · State Power & Law',
    prompt: 'Can democratic state institutions, public regulation, or formal law be used to build socialism?',
    options: [
      {
        label:
          'Yes. Democratic public institutions, binding law, and elected bodies are necessary to regulate production, fund universal services, and enforce ecological limits.',
        effects: {
          'democratic-socialism': 3,
          'social-democracy': 3,
          'market-socialism': 3,
          'guild-socialism': 3,
          'eco-socialism': 3,
          'bookchin-communalism': 1,
          'anarcho-communism': -3,
          'anarcho-syndicalism': -3,
          'insurrectionary-anarchism': -3,
          egoism: -3,
        },
      },
      {
        label:
          'No. State power and compulsory law reproduce hierarchy regardless of who wins elections. Replace them directly with voluntary federations and free association.',
        effects: {
          'libertarian-socialism': 2,
          'anarcho-communism': 3,
          'anarcho-collectivism': 3,
          'anarcho-syndicalism': 3,
          platformism: 3,
          'insurrectionary-anarchism': 3,
          'anarchism-wo-adj': 3,
          mutualism: 3,
          'anarcho-primitivism': 3,
          egoism: 3,
          'social-democracy': -3,
          'democratic-socialism': -2,
        },
      },
      {
        label:
          'Reject the centralized nation-state, while building binding face-to-face municipal assemblies or autonomous community governance federated from below.',
        effects: {
          'bookchin-communalism': 3,
          neozapatismo: 3,
          'guild-socialism': 1,
          'libertarian-socialism': 2,
          'anarchism-wo-adj': 1,
        },
      },
    ],
  },
  {
    id: 'pg-ref-an-mandate',
    group: 'pre-group',
    pair: ['reform-market', 'anarchism'],
    topic: 'Tiebreaker · Decision-Making & Dissent',
    prompt: 'When a community or workplace assembly splits sharply on a decision, what mechanism should settle it?',
    options: [
      {
        label:
          'Majority vote with enforceable shared rules, backed by elected representatives or accountable committees for day-to-day execution.',
        effects: {
          'democratic-socialism': 3,
          'social-democracy': 3,
          'market-socialism': 3,
          'eco-socialism': 3,
          'guild-socialism': 2,
          'anarcho-communism': -3,
          'anarcho-syndicalism': -3,
          'insurrectionary-anarchism': -3,
          egoism: -3,
        },
      },
      {
        label:
          'Voluntary association and consensus (or free disassociation). No majority should force dissenting minorities to comply with binding decisions.',
        effects: {
          'libertarian-socialism': 2,
          'anarcho-communism': 3,
          'anarcho-collectivism': 3,
          'anarcho-syndicalism': 3,
          platformism: 3,
          'insurrectionary-anarchism': 3,
          'anarchism-wo-adj': 3,
          mutualism: 2,
          'anarcho-primitivism': 3,
          egoism: 3,
          'social-democracy': -3,
          'democratic-socialism': -3,
        },
      },
      {
        label:
          'Direct face-to-face votes inside small neighborhood assemblies, sending recallable delegates to regional federations with protections for minority dissent.',
        effects: {
          'bookchin-communalism': 3,
          neozapatismo: 2,
          'eco-socialism': 1,
          'libertarian-socialism': 1,
        },
      },
    ],
  },
  {
    id: 'pg-ref-an-economy',
    group: 'pre-group',
    pair: ['reform-market', 'anarchism'],
    topic: 'Tiebreaker · Economic Coordination',
    prompt: 'How should production, public services, and exchange be coordinated without capitalist owners?',
    options: [
      {
        label:
          'Public ownership, democratic ecological planning, national industry guilds, or regulated cooperative markets backed by democratic public institutions.',
        effects: {
          'democratic-socialism': 3,
          'social-democracy': 3,
          'market-socialism': 3,
          'guild-socialism': 3,
          'eco-socialism': 3,
          'bookchin-communalism': 2,
          'anarcho-communism': -2,
          'insurrectionary-anarchism': -3,
          egoism: -3,
        },
      },
      {
        label:
          'Stateless communes, syndicalist unions, or voluntary mutualist exchange operating entirely through free association without public coercion.',
        effects: {
          'libertarian-socialism': 2,
          'anarcho-communism': 3,
          'anarcho-collectivism': 3,
          'anarcho-syndicalism': 3,
          platformism: 3,
          'insurrectionary-anarchism': 3,
          'anarchism-wo-adj': 3,
          mutualism: 2,
          'anarcho-primitivism': 3,
          egoism: 3,
          'social-democracy': -3,
          'market-socialism': -2,
        },
      },
      {
        label:
          'Decentralized worker cooperatives, occupancy-and-use norms, and local community reciprocity rather than centralized state planning.',
        effects: {
          'market-socialism': 2,
          'guild-socialism': 2,
          neozapatismo: 3,
          'bookchin-communalism': 2,
          mutualism: 3,
          'libertarian-socialism': 2,
        },
      },
    ],
  },
];

/* RUNNING STATS:START (auto-generated by: npm run stats:update)
 * File: Pre-Group Tiebreakers (21 questions)
 * Peer avg: 0.0 touches | 0.0 range
 *
 * Tendency               FileQs FileAvg  File%  AllQs  AllAvg   All%  Flag
 * ------------------------------------------------------------------------------
 * RUNNING STATS:END */
