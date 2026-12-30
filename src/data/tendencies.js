/**
 * Tendency Groups and Tendencies Catalog
 *
 * Designed to be easily extensible. To add a new tendency (for example,
 * splitting Communization Theory into Théorie Communiste, Endnotes, Troploin,
 * or Tiqqun), add an entry to TENDENCIES with its `group`, and reference its
 * `id` inside question `effects` in `src/data/questions.js`.
 */

export const TENDENCY_GROUPS = [
  {
    id: 'ml-family',
    name: 'Marxism-Leninism',
    shortName: 'ML Family',
    color: '#c93b3b',
    description:
      'Traditions rooted in the Soviet Union and 20th-century socialist states, debating anti-revisionism, self-management, Eurocommunism, and market reforms.',
  },
  {
    id: 'trotskyism',
    name: 'Trotskyism & Fourth International',
    shortName: 'Trotskyism',
    color: '#c0443e',
    description:
      'Anti-Stalinist Bolshevik-Leninist traditions centered on permanent revolution, internationalism, and competing analyses of the Soviet Union’s class nature.',
  },
  {
    id: 'maoist',
    name: 'Maoism & Protracted People’s War',
    shortName: 'Maoist',
    color: '#b83227',
    description:
      'Syntheses of Marxism-Leninism with Mao Zedong’s theory of class struggle under socialism, the Cultural Revolution, and protracted people’s war.',
  },
  {
    id: 'left-communism',
    name: 'Left Communism',
    shortName: 'Left-Comm',
    color: '#a3485a',
    description:
      'Anti-Stalinist and anti-social-democratic Marxist currents from the Italian and German-Dutch Communist Left, covering invariant party program, workers’ councils, and anti-parliamentarism.',
  },
  {
    id: 'ultra-left-auto',
    name: 'Communization, Situationism & Autonomism',
    shortName: 'Ultra-Left / Auto',
    color: '#8f4f8f',
    description:
      'Currents emphasizing immediate communization, refusal of work, critique of the spectacle, and autonomous struggles outside parties and traditional unions.',
  },
  {
    id: 'classical-marxism',
    name: 'Classical & Revolutionary Marxism',
    shortName: 'Classical',
    color: '#c46233',
    description:
      'Foundational currents of the Second and early Third Internationals debating party organization, mass strikes, revolutionary democracy, and orthodoxy.',
  },
  {
    id: 'reform-market',
    name: 'Democratic, Market & Eco-Socialism',
    shortName: 'Dem / Market / Eco',
    color: '#3f8a6e',
    description:
      'Currents focusing on democratic transitions, welfare and public ownership, market-coordinated worker cooperatives, and ecological planning.',
  },
  {
    id: 'anarchism',
    name: 'Anarchism & Anti-Authoritarianism',
    shortName: 'Anarchism',
    color: '#6b6f7a',
    description:
      'Stateless traditions rejecting centralized hierarchy in favor of voluntary federation, syndicalist unions, mutual exchange, or individualist egoism.',
  },
];

export const TENDENCIES = [
  // --- ML Family ---
  {
    id: 'marxism-leninism',
    name: 'Marxism-Leninism',
    shortName: 'ML',
    group: 'ml-family',
    color: '#c93b3b',
    theorists: ['Joseph Stalin', 'Ho Chi Minh', 'Georgi Dimitrov'],
    fallbackFor: [
      'arml',
      'ml-pragmatic',
      'titoism',
      'guevarism',
      'eurocommunism',
      'juche',
    ],
    summary:
      'Broad 20th-century socialist state tradition uniting Leninist vanguardism, democratic centralism, socialist state construction, and anti-imperialism across post-1956, anti-revisionist, and national currents.',
  },
  {
    id: 'arml',
    name: 'ARML (General)',
    shortName: 'ARML',
    group: 'ml-family',
    color: '#b02e2e',
    theorists: ['Joseph Stalin', 'Enver Hoxha', 'Mao Zedong'],
    fallbackFor: [
      'arml-hoxhaism',
      'arml-stalinism',
      'mlm',
      'ml-mzt',
      'legacy-ml',
    ],
    summary:
      'Anti-revisionist Marxism-Leninism in general: defends central planning, Stalin-era socialist construction, and doctrinal orthodoxy against post-1956 market and peaceful-coexistence turns.',
  },
  {
    id: 'ml-pragmatic',
    name: 'ML - Post-1956 / Pragmatic',
    shortName: 'Post-1956 ML',
    group: 'ml-family',
    color: '#d46546',
    theorists: ['Nikita Khrushchev', 'Deng Xiaoping', 'Leonid Brezhnev'],
    fallbackFor: ['ml-khrushchevite', 'mlm-dengism'],
    summary:
      'Post-1956 Marxist-Leninist tradition favoring pragmatic economic modernization, peaceful coexistence with capitalist powers, and flexible use of incentives or regulated markets under Communist Party leadership.',
  },
  {
    id: 'legacy-ml',
    name: 'Legacy ML (KKE / Reconstitution)',
    shortName: 'Legacy ML',
    group: 'ml-family',
    color: '#9e2f2f',
    theorists: ['KKE', 'Reconstitution-era ML'],
    summary:
      'Post-Soviet orthodox ML (exemplified by the KKE and reconstitution currents). Rejects both Khrushchev-era accommodation and Dengist market reforms, prioritizing centralized planning and rebuilding a single Communist Party.',
  },
  {
    id: 'arml-hoxhaism',
    name: 'ARML - Hoxhaism',
    shortName: 'Hoxhaism',
    group: 'ml-family',
    color: '#a82828',
    theorists: ['Enver Hoxha', 'Ramiz Alia'],
    summary:
      'Strict anti-revisionist Marxism-Leninism rejecting Khrushchevism, Titoism, Eurocommunism, and Mao’s Three Worlds Theory. Defends Stalin-era central planning and ideological orthodoxy.',
  },
  {
    id: 'arml-stalinism',
    name: 'ARML - Stalinism',
    shortName: 'Stalinism',
    group: 'ml-family',
    color: '#c93b3b',
    theorists: ['Joseph Stalin', 'Georgi Dimitrov'],
    summary:
      'Anti-revisionist Marxism-Leninism centered on Socialism in One Country, rapid planned industrialization, democratic centralism, and defending the record of the USSR under Stalin.',
  },
  {
    id: 'ml-khrushchevite',
    name: 'ML - Khrushchevite',
    shortName: 'Khrushchevite ML',
    group: 'ml-family',
    color: '#d45a4a',
    theorists: ['Nikita Khrushchev', 'Leonid Brezhnev'],
    summary:
      'Post-1956 Soviet Marxism-Leninism advocating de-Stalinization, peaceful coexistence with capitalist powers, the "state of the whole people," and possible peaceful roads to socialism.',
  },
  {
    id: 'mlm-dengism',
    name: 'MLM - Dengism',
    shortName: 'Dengism',
    group: 'ml-family',
    color: '#d97236',
    theorists: ['Deng Xiaoping', 'Chen Yun', 'Xi Jinping'],
    summary:
      'State-led socialist modernization using regulated markets, foreign investment, and private capital under Communist Party rule to develop productive forces in the primary stage of socialism.',
  },
  {
    id: 'titoism',
    name: 'Titoism',
    shortName: 'Titoism',
    group: 'ml-family',
    color: '#b5564c',
    theorists: ['Josip Broz Tito', 'Edvard Kardelj', 'Milovan Djilas (early)'],
    summary:
      'Yugoslav socialist model combining workers’ self-management in socially owned enterprises, market socialism, decentralized federation, and non-alignment between Cold War blocs.',
  },
  {
    id: 'guevarism',
    name: 'Guevarism / Castroism',
    shortName: 'Guevarism',
    group: 'ml-family',
    color: '#c94333',
    theorists: ['Che Guevara', 'Fidel Castro', 'Régis Debray'],
    summary:
      'Anti-imperialist current emphasizing guerrilla foquismo, moral incentives, centralized planning without market concessions, and militant international solidarity.',
  },
  {
    id: 'eurocommunism',
    name: 'Eurocommunism',
    shortName: 'Eurocommunism',
    group: 'ml-family',
    color: '#c46c60',
    theorists: ['Enrico Berlinguer', 'Santiago Carrillo', 'Nicos Poulantzas'],
    summary:
      'Post-1968 Western Communist current breaking with Soviet tutelage to pursue socialism through pluralist democracy, constitutional reforms, broad social alliances, and defense of civil liberties.',
  },
  {
    id: 'juche',
    name: 'Juche',
    shortName: 'Juche',
    group: 'ml-family',
    color: '#9c2d2d',
    theorists: ['Kim Il-sung', 'Kim Jong-il'],
    summary:
      'Korean state ideology centered on political independence (chaju), economic self-reliance (charip), and self-reliant defense (chawi), elevating leader-party-masses unity as a distinct line.',
  },

  // --- Trotskyism ---
  {
    id: 'trotskyism',
    name: 'Trotskyism',
    shortName: 'Trotskyism',
    group: 'trotskyism',
    color: '#b83c3c',
    theorists: ['Leon Trotsky', 'Isaac Deutscher', 'Daniel Bensaïd'],
    fallbackFor: ['orthodox-trotskyism', 'heterodox-trotskyism'],
    summary:
      'General Bolshevik-Leninist current centered on permanent revolution, internationalism, transitional demands, and opposition to Stalinist bureaucracy. Covers both degenerated-workers’-state and state-capitalist analyses.',
  },
  {
    id: 'orthodox-trotskyism',
    name: 'Orthodox Trotskyism',
    shortName: 'Orthodox Trotskyism',
    group: 'trotskyism',
    color: '#c0443e',
    theorists: ['Leon Trotsky', 'Ernest Mandel', 'Ted Grant'],
    summary:
      'Follows Trotsky’s analysis of the USSR as a "degenerated workers’ state" requiring political (not social) revolution, permanent revolution worldwide, and defense of nationalized property forms.',
  },
  {
    id: 'heterodox-trotskyism',
    name: 'Heterodox Trotskyism',
    shortName: 'Heterodox Trotskyism',
    group: 'trotskyism',
    color: '#a33a4f',
    theorists: ['Tony Cliff', 'Max Shachtman', 'C.L.R. James'],
    summary:
      'Breaks with orthodox Trotskyism on the class nature of the USSR, viewing Stalinist regimes as state capitalism or bureaucratic collectivism rather than workers’ states.',
  },

  // --- Maoist ---
  {
    id: 'mlm',
    name: 'MLM',
    shortName: 'MLM',
    group: 'maoist',
    color: '#b83227',
    theorists: ['Mao Zedong', 'Charu Mazumdar', 'José Maria Sison (early)'],
    fallbackFor: ['mlmpm-gonzaloism', 'mlmpm-sisonite', 'maoism-third-worldism', 'prachanda-path', 'ml-mzt'],
    summary:
      'Marxism-Leninism-Maoism: treats Mao’s contributions (mass line, protracted people’s war, two-line struggle, and continuous class struggle under socialism) as a distinct third stage of Marxism.',
  },
  {
    id: 'ml-mzt',
    name: 'ML - Mao Zedong Thought',
    shortName: 'MZT',
    group: 'maoist',
    color: '#a83c2c',
    theorists: ['Mao Zedong', 'Lin Biao (early)', 'Anti-revisionist MZT'],
    summary:
      'Anti-revisionist current defending the Chinese Revolution, New Democracy, the mass line, and Mao-era socialism against Dengist market reforms, while treating Mao’s ideas as contextual applications of ML rather than a universal third stage.',
  },
  {
    id: 'mlmpm-gonzaloism',
    name: 'MLMpM - Gonzalo Thought',
    shortName: 'Gonzalo Thought',
    group: 'maoist',
    color: '#8f1d1d',
    theorists: ['Abimael Guzmán (Gonzalo)', 'Shining Path (PCP)'],
    summary:
      'Marxism-Leninism-Maoism, principally Maoism: stresses the universality of Protracted People’s War, militarization of the party, jefatura (single guiding leadership), and uncompromising armed struggle.',
  },
  {
    id: 'mlmpm-sisonite',
    name: 'MLMpM - National Democratic (CPP)',
    shortName: 'CPP / NatDem',
    group: 'maoist',
    color: '#c94c2e',
    theorists: ['José Maria Sison', 'Communist Party of the Philippines'],
    summary:
      'Applies MLM to semi-colonial, semi-feudal societies, emphasizing the National Democratic Revolution, broad united fronts, and adapting Protracted People’s War to local conditions.',
  },
  {
    id: 'maoism-third-worldism',
    name: 'Maoism-Third Worldism',
    shortName: 'MTW',
    group: 'maoist',
    color: '#9e2b1f',
    theorists: ['J. Sakai', 'MIM', 'RAIM'],
    summary:
      'Holds that First World workers are largely bought off as a labor aristocracy via imperialist super-profits, placing the principal revolutionary contradiction and vanguard role in the exploited Third World.',
  },
  {
    id: 'prachanda-path',
    name: 'Prachanda Path',
    shortName: 'Prachanda Path',
    group: 'maoist',
    color: '#b8502e',
    theorists: ['Pushpa Kamal Dahal (Prachanda)', 'CPN (Maoist)'],
    summary:
      'Nepalese synthesis combining Protracted People’s War with tactical flexibility, multi-party democratic competition during transition, and mass urban insurrection.',
  },

  // --- Left Communism ---
  {
    id: 'left-communism',
    name: 'Left Communism',
    shortName: 'Left-Comm',
    group: 'left-communism',
    color: '#9e3f5c',
    theorists: ['Amadeo Bordiga', 'Anton Pannekoek', 'Herman Gorter', 'Gilles Dauvé'],
    fallbackFor: [
      'programma-bordigism',
      'battaglia-damenism',
      'council-communism',
      'camatte-invariance',
      'communization',
      'situationism',
      'autonomism',
    ],
    summary:
      'Broad anti-Stalinist and anti-social-democratic Marxist current rooted in the early Communist Left. Rejects parliamentarism, popular fronts, and bourgeois unionism in favor of invariant program, workers’ councils, or immediate communization.',
  },
  {
    id: 'programma-bordigism',
    name: 'Italian Left (Programma / ICP)',
    shortName: 'ICP / Programma',
    group: 'left-communism',
    color: '#9e3654',
    theorists: ['Amadeo Bordiga', 'International Communist Party'],
    summary:
      'Italian Left Communism centered on the invariance of Marxist doctrine, organic centralism, strict anti-parliamentarism, and anti-frontism. Often called "Bordigism" by outsiders, though the current explicitly rejects personal labels and cult of personality.',
  },
  {
    id: 'battaglia-damenism',
    name: 'Internationalist Left (Battaglia Comunista)',
    shortName: 'Battaglia Comunista',
    group: 'left-communism',
    color: '#b8506e',
    theorists: ['Onorato Damen', 'Battaglia Comunista', 'Internationalist Communist Tendency'],
    summary:
      'Italian Left Communism rejecting Stalinism and bourgeois fronts while warning against party substitutionism, emphasizing intervention in class struggles and democratic accountability. Sometimes called "Damenism" externally, a label the current rejects.',
  },
  {
    id: 'council-communism',
    name: 'Council Communism',
    shortName: 'Council Comm.',
    group: 'left-communism',
    color: '#9a5470',
    theorists: ['Anton Pannekoek', 'Otto Rühle', 'Paul Mattick'],
    fallbackFor: ['council-unitarian', 'council-dualist'],
    summary:
      'German-Dutch Marxist current holding that workers’ councils, rather than vanguard parties or parliaments, are the decisive organ of proletarian self-emancipation and post-capitalist administration.',
  },
  {
    id: 'council-unitarian',
    name: 'Council Communism - Unitarian',
    shortName: 'Council (Unitarian)',
    group: 'left-communism',
    color: '#8f4362',
    theorists: ['Otto Rühle', 'AAUD-E'],
    summary:
      'Rejects the separation between political party and economic organization entirely. Only unified factory and workers’ councils should organize both struggle and post-capitalist production.',
  },
  {
    id: 'council-dualist',
    name: 'Council Communism - Dualist',
    shortName: 'Council (Dualist)',
    group: 'left-communism',
    color: '#a8647f',
    theorists: ['Anton Pannekoek', 'Herman Gorter', 'Paul Mattick'],
    summary:
      'Holds that workers’ councils are the sole legitimate organ of proletarian power, while still valuing small, non-vanguardist political groups for propaganda, theory, and clarifying class consciousness.',
  },
  {
    id: 'camatte-invariance',
    name: 'Invariance / Anti-Domestication',
    shortName: 'Invariance',
    group: 'left-communism',
    color: '#804166',
    theorists: ['Jacques Camatte', 'Invariance'],
    summary:
      'Evolved out of the Italian Communist Left to argue that capital has "domesticated" humanity into a totalizing material community, rendering traditional parties obsolete and pointing toward exit from industrial civilization.',
  },

  // --- Ultra-Left / Autonomism ---
  {
    id: 'communization',
    name: 'Communization Theory',
    shortName: 'Communization',
    group: 'ultra-left-auto',
    color: '#7a458c',
    theorists: ['Gilles Dauvé', 'Théorie Communiste', 'Endnotes', 'Tiqqun'],
    summary:
      'Rejects any transitional state or "affirmation of the proletariat." Revolution must immediately abolish value, money, wage labor, and class identity itself through communizing measures.',
    extensionHint:
      'Future expansion slot: Théorie Communiste, Endnotes, Troploin (Dauvé), and Tiqqun / Invisible Committee.',
  },
  {
    id: 'situationism',
    name: 'Situationism',
    shortName: 'Situationism',
    group: 'ultra-left-auto',
    color: '#9b59b6',
    theorists: ['Guy Debord', 'Raoul Vaneigem', 'Situationist International'],
    summary:
      'Council-communist critique of the "society of the spectacle," alienation, and urbanism. Emphasizes transforming everyday life, détournement, play, and spontaneous workers’ councils against boredom and mediation.',
  },
  {
    id: 'autonomism',
    name: 'Autonomism',
    shortName: 'Autonomism',
    group: 'ultra-left-auto',
    color: '#67549c',
    theorists: ['Mario Tronti', 'Antonio Negri', 'Silvia Federici', 'Harry Cleaver'],
    summary:
      'Centers working-class self-activity, the refusal of work, social reproduction, and the autonomy of struggles from parties, unions, and capital. Extends factory analysis to the "social factory."',
  },
  {
    id: 'left-accelerationism',
    name: 'Left-Accelerationism',
    shortName: 'L/Acc',
    group: 'ultra-left-auto',
    color: '#5b66b3',
    theorists: ['Mark Fisher', 'Nick Srnicek', 'Alex Williams', 'Laboria Cuboniks'],
    summary:
      'Rejects localist folk politics in favor of full automation, algorithmic planning, universal basic income, and repurposing capitalist technology toward a post-work future.',
  },

  // --- Classical & Revolutionary Marxism ---
  {
    id: 'classical-marxism',
    name: 'Classical Marxism',
    shortName: 'Classical Marxism',
    group: 'classical-marxism',
    color: '#b5562b',
    theorists: ['Karl Marx', 'Friedrich Engels'],
    fallbackFor: [
      'orthodox-marxism',
      'leninism',
      'luxemburgism',
      'de-leonism',
      'trotskyism',
      'marxism-leninism',
      'left-communism',
      'council-communism',
      'programma-bordigism',
      'battaglia-damenism',
      'democratic-socialism',
    ],
    summary:
      'Foundational historical materialism and critique of political economy rooted directly in Marx and Engels, providing the shared theoretical ground beneath diverging 20th-century Marxist currents.',
  },
  {
    id: 'orthodox-marxism',
    name: 'Orthodox Marxism',
    shortName: 'Orthodox Marxism',
    group: 'classical-marxism',
    color: '#c46233',
    theorists: ['Karl Kautsky (early)', 'Georgi Plekhanov', 'August Bebel'],
    summary:
      'Classical Second International Marxism emphasizing historical materialism, capitalist crisis tendencies, building mass independent workers’ parties, and patient political preparation before seizing power.',
  },
  {
    id: 'leninism',
    name: 'Leninism',
    shortName: 'Leninism',
    group: 'classical-marxism',
    color: '#d9534f',
    theorists: ['Vladimir Lenin', 'Nadezhda Krupskaya', 'Grigory Zinoviev'],
    fallbackFor: ['marxism-leninism', 'trotskyism', 'mlm'],
    summary:
      'Revolutionary Marxism focused on the disciplined vanguard party, democratic centralism, imperialism as the highest stage of capitalism, dual power through soviets, and international proletarian revolution.',
  },
  {
    id: 'luxemburgism',
    name: 'Luxemburgism',
    shortName: 'Luxemburgism',
    group: 'classical-marxism',
    color: '#d66d51',
    theorists: ['Rosa Luxemburg', 'Karl Liebknecht', 'Leo Jogiches'],
    summary:
      'Revolutionary Marxism linking spontaneity and organization via the mass strike, internationalism, democratic freedom within the revolution, and critique of both reformism and Bolshevik over-centralization.',
  },
  {
    id: 'de-leonism',
    name: 'De Leonism',
    shortName: 'De Leonism',
    group: 'classical-marxism',
    color: '#b5523b',
    theorists: ['Daniel De Leon', 'Socialist Labor Party'],
    summary:
      'Marxist industrial unionism pairing a disciplined political party (used to contest elections and expose capitalism) with revolutionary industrial unions built to seize production and replace the political state.',
  },

  // --- Democratic, Market & Eco-Socialism ---
  {
    id: 'democratic-socialism',
    name: 'Democratic Socialism',
    shortName: 'DemSoc',
    group: 'reform-market',
    color: '#3f8a6e',
    theorists: ['Hal Draper', 'Ralph Miliband', 'Michael Harrington'],
    fallbackFor: ['market-socialism', 'guild-socialism', 'eco-socialism'],
    summary:
      'Seeks a public, cooperative, and democratically controlled economy achieved through mass democratic politics, strong unions, and democratization of both state and workplace.',
  },
  {
    id: 'social-democracy',
    name: 'Social Democracy',
    shortName: 'SocDem',
    group: 'reform-market',
    color: '#4ea088',
    theorists: ['Eduard Bernstein', 'Olof Palme', 'Clement Attlee'],
    summary:
      'Prioritizes egalitarian reform within a mixed economy: strong welfare states, universal public services, progressive taxation, labor bargaining, and regulation of capitalist markets.',
  },
  {
    id: 'market-socialism',
    name: 'Market Socialism',
    shortName: 'Market Socialism',
    group: 'reform-market',
    color: '#3b7d8c',
    theorists: ['Oskar Lange', 'Branko Horvat', 'Richard D. Wolff'],
    summary:
      'Replaces capitalist private ownership with worker-owned cooperatives, social dividends, or public enterprises while retaining markets to coordinate consumer goods, pricing, and decentralized allocation.',
  },
  {
    id: 'guild-socialism',
    name: 'Guild Socialism',
    shortName: 'Guild Socialism',
    group: 'reform-market',
    color: '#4f8f7d',
    theorists: ['G.D.H. Cole', 'S.G. Hobson', 'Arthur Penty'],
    summary:
      'Advocates democratic worker control of industry through self-governing national guilds operating alongside a decentralized, consumer-representing democratic state.',
  },
  {
    id: 'eco-socialism',
    name: 'Eco-Socialism',
    shortName: 'Eco-Socialism',
    group: 'reform-market',
    color: '#5c9c49',
    theorists: ['John Bellamy Foster', 'Kohei Saito', 'Michael Löwy', 'Joel Kovel'],
    summary:
      'Places the metabolic rift and ecological crisis at the core of socialist strategy. Argues that endless capitalist growth must be replaced by democratic ecological planning and sustainable degrowth or steady-state socialism.',
  },
  {
    id: 'bookchin-communalism',
    name: 'Social Ecology / Communalism',
    shortName: 'Communalism',
    group: 'reform-market',
    color: '#4d9658',
    theorists: ['Murray Bookchin', 'Abdullah Öcalan', 'Janet Biehl'],
    summary:
      'Links ecological crisis directly to social hierarchy, advocating Libertarian Municipalism: face-to-face neighborhood assemblies federated regionally to replace both the nation-state and capitalist economy.',
  },
  {
    id: 'neozapatismo',
    name: 'Neozapatismo',
    shortName: 'Neozapatismo',
    group: 'reform-market',
    color: '#3a7a62',
    theorists: ['EZLN', 'Subcomandante Marcos'],
    summary:
      'Indigenous-led, anti-capitalist autonomy rejecting the seizure of state power in favor of decentralized, directly democratic communities governed by "leading by obeying" and international solidarity.',
  },

  // --- Anarchism & Anti-Authoritarianism ---
  {
    id: 'libertarian-socialism',
    name: 'Libertarian Socialism',
    shortName: 'LibSoc',
    group: 'anarchism',
    color: '#5f6f75',
    theorists: ['Noam Chomsky', 'Murray Bookchin (early)', 'Anton Pannekoek'],
    fallbackFor: [
      'anarcho-communism',
      'anarcho-collectivism',
      'anarcho-syndicalism',
      'mutualism',
      'council-unitarian',
      'bookchin-communalism',
      'neozapatismo',
    ],
    summary:
      'Cross-tradition anti-authoritarian socialism advocating decentralized workplace and community self-management, direct democracy, and rejection of both capitalist hierarchy and centralized state bureaucracy.',
  },
  {
    id: 'anarcho-communism',
    name: 'Anarcho-Communism',
    shortName: 'AnCom',
    group: 'anarchism',
    color: '#525866',
    theorists: ['Peter Kropotkin', 'Errico Malatesta', 'Emma Goldman'],
    summary:
      'Abolishes the state, capitalism, wages, and money simultaneously, replacing them with federated communes, mutual aid, free access to goods ("to each according to need"), and bottom-up direct democracy.',
  },
  {
    id: 'anarcho-collectivism',
    name: 'Anarcho-Collectivism',
    shortName: 'AnCol',
    group: 'anarchism',
    color: '#5d6575',
    theorists: ['Mikhail Bakunin', 'James Guillaume'],
    summary:
      'Abolishes the state and private ownership of productive property in favor of federated workers’ associations, compensating labor directly according to contribution (often via labor notes) rather than full free access.',
  },
  {
    id: 'anarcho-syndicalism',
    name: 'Anarcho-Syndicalism',
    shortName: 'AnSynd',
    group: 'anarchism',
    color: '#6b4c5a',
    theorists: ['Rudolf Rocker', 'Buenaventura Durruti', 'Fernand Pelloutier'],
    summary:
      'Uses revolutionary industrial unions both as the weapon of day-to-day class struggle (culminating in a general strike) and as the organizational skeleton of a stateless, worker-managed society.',
  },
  {
    id: 'platformism',
    name: 'Platformism / Especifismo',
    shortName: 'Platformism',
    group: 'anarchism',
    color: '#594c66',
    theorists: ['Nestor Makhno', 'Piotr Arshinov', 'FARJ'],
    summary:
      'Argues that anarchists must organize inside tightly coordinated, theoretically unified federations with collective responsibility and tactical unity to have real impact in mass social movements.',
  },
  {
    id: 'insurrectionary-anarchism',
    name: 'Insurrectionary Anarchism',
    shortName: 'Insurrectionary',
    group: 'anarchism',
    color: '#63434a',
    theorists: ['Alfredo M. Bonanno', 'Luigi Galleani'],
    summary:
      'Rejects formal federations, mass unions, and waiting for "objective conditions." Advocates informal affinity groups, direct attack against state and capitalist infrastructure, and immediate insurrectional rupture.',
  },
  {
    id: 'anarchism-wo-adj',
    name: 'Anarchism without Adjectives',
    shortName: 'Anarchism (w/o Adj.)',
    group: 'anarchism',
    color: '#737a87',
    theorists: ['Fernando Tarrida del Mármol', 'Voltairine de Cleyre'],
    fallbackFor: [
      'anarcho-communism',
      'anarcho-collectivism',
      'anarcho-syndicalism',
      'platformism',
      'insurrectionary-anarchism',
      'mutualism',
      'anarcho-primitivism',
      'egoism',
    ],
    summary:
      'Emphasizes solidarity across anarchist currents, arguing that once coercive state and capitalist monopolies are abolished, communities should be free to experiment with communist, collectivist, or mutualist arrangements.',
  },
  {
    id: 'mutualism',
    name: 'Mutualism',
    shortName: 'Mutualism',
    group: 'anarchism',
    color: '#7d8c68',
    theorists: ['Pierre-Joseph Proudhon', 'Kevin Carson'],
    summary:
      'Advocates a stateless society of free association, occupancy-and-use property norms, mutual credit banks, and cooperative reciprocity, eliminating rent, interest, and profit without banning voluntary markets.',
  },
  {
    id: 'anarcho-primitivism',
    name: 'Anarcho-Primitivism',
    shortName: 'AnPrim',
    group: 'anarchism',
    color: '#4e664b',
    theorists: ['John Zerzan', 'Fredy Perlman', 'Kevin Tucker'],
    summary:
      'Traces alienation and domination beyond capitalism and the state to civilization, agriculture, and industrial technology itself, advocating rewilding and small-scale non-industrial egalitarian bands.',
  },
  {
    id: 'egoism',
    name: 'Egoism',
    shortName: 'Egoism',
    group: 'anarchism',
    color: '#464952',
    theorists: ['Max Stirner', 'Renzo Novatore', 'Bob Black'],
    summary:
      'Individualist anti-authoritarian critique stripping away sacred abstractions ("spooks") such as the state, morality, duty, or the sacred proletariat in favor of self-ownership and voluntary Unions of Egoists.',
  },
];

export const GROUP_MAP = Object.fromEntries(TENDENCY_GROUPS.map((g) => [g.id, g]));
export const TENDENCY_MAP = Object.fromEntries(TENDENCIES.map((t) => [t.id, t]));
export const TENDENCIES_BY_GROUP = Object.fromEntries(
  TENDENCY_GROUPS.map((g) => [g.id, TENDENCIES.filter((t) => t.group === g.id)])
);

/* RUNNING STATS:START (auto-generated by: npm run stats:update)
 * Overall question balance across 78 questions (54 tendencies)
 * Peer avg: 21.6 Qs | 72.9 range
 *
 * Tendency                     Qs   Avg/Q  TotAvg  Range   Avg%  Flag
 * ------------------------------------------------------------------------
 * heterodox-trotskyism         16   +0.09   +6.78     63  42.5%  OK
 * anarcho-collectivism         17   +0.09   +7.22     59  37.7%  OK
 * platformism                  17   +0.06   +4.74     70  41.1%  OK
 * eurocommunism                17   -0.00   -0.30     74  38.8%  OK
 * orthodox-trotskyism          17   +0.06   +4.68     75  42.2%  OK
 * trotskyism                   18   +0.16  +12.76     54  32.9%  OK
 * neozapatismo                 18   +0.14  +11.30     61  31.6%  OK
 * titoism                      18   +0.10   +7.93     61  32.7%  OK
 * left-accelerationism         18   +0.11   +8.56     76  32.3%  OK
 * insurrectionary-anarchism    18   +0.01   +0.55     77  43.6%  OK
 * camatte-invariance           18   +0.08   +5.94     80  46.2%  OK
 * juche                        18   -0.06   -4.29     85  42.0%  OK
 * anarcho-primitivism          18   +0.02   +1.94     86  46.4%  OK
 * maoism-third-worldism        19   +0.07   +5.60     64  33.7%  OK
 * social-democracy             19   -0.03   -2.11     86  40.6%  OK
 * prachanda-path               20   +0.11   +8.69     53  27.7%  OK
 * market-socialism             20   +0.10   +7.61     58  33.8%  OK
 * luxemburgism                 20   +0.12   +9.62     60  34.4%  OK
 * mutualism                    20   +0.06   +4.67     61  37.2%  OK
 * legacy-ml                    20   +0.04   +3.49     71  38.7%  OK
 * mlm-dengism                  20   +0.05   +3.96     84  42.8%  OK
 * autonomism                   21   +0.14  +10.89     56  28.4%  OK
 * guevarism                    21   +0.12   +9.63     60  29.4%  OK
 * orthodox-marxism             21   +0.10   +7.82     61  40.7%  OK
 * ml-mzt                       21   +0.14  +11.22     63  30.5%  OK
 * bookchin-communalism         21   +0.16  +12.19     64  31.5%  OK
 * mlmpm-sisonite               21   +0.08   +6.04     76  35.6%  OK
 * egoism                       21   +0.01   +0.70     77  43.8%  OK
 * left-communism               22   +0.06   +4.81     56  51.4%  OK
 * eco-socialism                22   +0.14  +11.09     57  33.5%  OK
 * situationism                 22   +0.14  +11.28     64  28.6%  OK
 * de-leonism                   22   +0.14  +11.02     71  31.0%  OK
 * anarcho-syndicalism          22   +0.05   +4.12     87  36.9%  OK
 * communization                22   +0.04   +3.03    105  41.9%  OVER
 * mlmpm-gonzaloism             22   -0.05   -4.24    108  40.5%  OVER
 * mlm                          23   +0.15  +11.57     60  31.0%  OK
 * ml-khrushchevite             23   +0.10   +8.05     74  37.9%  OK
 * guild-socialism              23   +0.08   +6.08     81  34.7%  OK
 * battaglia-damenism           23   +0.06   +4.83     83  35.9%  OK
 * ml-pragmatic                 24   +0.04   +3.02     55  41.9%  OK
 * classical-marxism            25   +0.16  +12.60     50  39.2%  OK
 * anarchism-wo-adj             25   +0.14  +10.65     59  31.6%  OK
 * leninism                     25   +0.11   +8.87     76  32.7%  OK
 * council-unitarian            25   +0.08   +6.42     91  38.9%  OK
 * anarcho-communism            25   +0.06   +5.00     95  36.8%  OK
 * programma-bordigism          25   -0.03   -2.71    124  43.0%  OVER
 * arml                         26   +0.08   +5.86     50  33.7%  OK
 * council-communism            26   +0.11   +8.86     50  29.7%  OK
 * marxism-leninism             26   +0.13  +10.19     61  33.1%  OK
 * libertarian-socialism        27   +0.12   +9.04     52  34.7%  OK
 * democratic-socialism         27   +0.14  +11.18     73  35.9%  OK
 * council-dualist              27   +0.14  +11.05     81  32.2%  OK
 * arml-stalinism               28   +0.02   +1.90    117  42.7%  OVER
 * arml-hoxhaism                29   -0.06   -4.88    139  40.4%  OVER
 * RUNNING STATS:END */
