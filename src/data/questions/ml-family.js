/**
 * Tendency Group Questions: Marxism-Leninism
 */
export const ML_FAMILY_QUESTIONS = [
  {
    id: 'ml-de-stalin',
    group: 'ml-family',
    topic: '20th Congress & De-Stalinization',
    prompt: 'How do you judge Khrushchev’s 1956 Secret Speech and the post-Stalin Soviet shift?',
    options: [
      {
        label:
          'A necessary correction of personality-cult abuses and excessive repression, keeping the USSR on a socialist path.',
        effects: {
          'ml-khrushchevite': 4,
          'mlm-dengism': 2,
          'arml-hoxhaism': -4,
          'arml-stalinism': -3,
        },
      },
      {
        label:
          'A catastrophic revisionist coup that betrayed Marxism-Leninism and paved the way for capitalist restoration.',
        effects: {
          'arml-hoxhaism': 4,
          'arml-stalinism': 3,
          'ml-khrushchevite': -4,
        },
      },
      {
        label:
          'Partly destabilizing, yet China’s later focus on economic modernization mattered more than the USSR’s internal ideological feud.',
        effects: {
          'mlm-dengism': 4,
          'ml-khrushchevite': 1,
          'arml-hoxhaism': -2,
          'ml-pragmatic': 2,
          'marxism-leninism': 1,
        },
      },
      {
        label:
          'Reject both Khrushchev’s opportunistic thaw and the chaos of endless splits—reconstitute an orthodox Marxist-Leninist party focused on strict class politics.',
        effects: {
          'legacy-ml': 4,
          arml: 2,
          'marxism-leninism': 2,
          'ml-pragmatic': -3,
          'ml-khrushchevite': -2,
        },
      },
      {
        label:
          'It confirmed that rigid Soviet orthodoxy failed—socialist countries needed independent national roads like self-management or democratic pluralism.',
        effects: {
          titoism: 3,
          eurocommunism: 3,
          'marxism-leninism': 1,
          'arml-hoxhaism': -3,
          'arml-stalinism': -2,
        },
      },
    ],
  },
  {
    id: 'ml-peaceful-coexistence',
    group: 'ml-family',
    topic: 'Foreign Policy',
    prompt: 'Should socialist states pursue "peaceful coexistence" and economic integration with capitalist powers?',
    options: [
      {
        label:
          'Yes—avoiding nuclear catastrophe and allowing peaceful competition lets socialism prove its superiority.',
        effects: {
          'ml-khrushchevite': 4,
          'mlm-dengism': 2,
          'arml-hoxhaism': -4,
        },
      },
      {
        label:
          'Yes, strategically—trade, investment, and diplomatic pragmatism help build productive forces and insulate the socialist state.',
        effects: {
          'mlm-dengism': 4,
          'ml-khrushchevite': 2,
          'arml-hoxhaism': -3,
        },
      },
      {
        label:
          'No—appeasing imperialism or relying on foreign capital compromises sovereignty; strict anti-imperialist self-reliance is required.',
        effects: {
          'arml-hoxhaism': 4,
          'arml-stalinism': 2,
          'ml-khrushchevite': -3,
          'mlm-dengism': -3,
          arml: 2,
          juche: 3,
          'legacy-ml': 2,
          'ml-pragmatic': -2,
        },
      },
      {
        label:
          'Reject both superpower blocs through Non-Alignment and independent sovereignty, while keeping militant solidarity with anti-imperialist struggles.',
        effects: {
          titoism: 4,
          guevarism: 3,
          'marxism-leninism': 2,
          eurocommunism: 1,
          'arml-hoxhaism': -2,
          'ml-pragmatic': 1,
        },
      },
    ],
  },
  {
    id: 'ml-markets',
    group: 'ml-family',
    topic: 'Socialist Markets',
    prompt: 'Is it legitimate for a ruling Communist Party to reintroduce private firms and market mechanisms to develop productive forces?',
    options: [
      {
        label:
          'Yes—during the primary stage of socialism, using regulated capital under Party command lifts billions out of poverty.',
        effects: {
          'mlm-dengism': 4,
          'ml-khrushchevite': 1,
          'arml-hoxhaism': -4,
          'arml-stalinism': -3,
        },
      },
      {
        label:
          'No—central command planning and state ownership are the defining foundation of socialism; private capital erodes working-class rule.',
        effects: {
          'arml-hoxhaism': 3,
          'arml-stalinism': 3,
          'ml-khrushchevite': 1,
          'mlm-dengism': -4,
        },
      },
      {
        label:
          'Only minor consumer-sector flexibility or temporary NEP-style measures—never allowing a powerful domestic capitalist class.',
        effects: {
          'arml-stalinism': 2,
          'ml-khrushchevite': 2,
          'mlm-dengism': -1,
          'arml-hoxhaism': -1,
          'legacy-ml': 3,
          arml: 2,
          'marxism-leninism': 2,
          'ml-pragmatic': -1,
        },
      },
      {
        label:
          'Social ownership and decentralized workers’ self-management with market coordination—avoiding both private capitalism and rigid central command.',
        effects: {
          titoism: 4,
          eurocommunism: 2,
          'ml-pragmatic': 2,
          'legacy-ml': -3,
          arml: -2,
          juche: -2,
          guevarism: -2,
        },
      },
    ],
  },
  {
    id: 'ml-mao-three-worlds',
    group: 'ml-family',
    topic: 'Sino-Albanian Split',
    prompt: 'What is your verdict on Mao’s "Three Worlds Theory" and Albania’s break with China?',
    options: [
      {
        label:
          'Hoxha was completely right: Three Worlds Theory abandoned proletarian class analysis and allied China with US imperialism.',
        effects: {
          'arml-hoxhaism': 4,
          'arml-stalinism': 1,
          'mlm-dengism': -3,
        },
      },
      {
        label:
          'China’s strategic opening to the West was a brilliant realpolitik move that safeguarded Chinese sovereignty and modernization.',
        effects: {
          'mlm-dengism': 4,
          'arml-hoxhaism': -3,
        },
      },
      {
        label:
          'Both China and Albania fractured the socialist camp; the priority was preserving Soviet-led international unity.',
        effects: {
          'ml-khrushchevite': 3,
          'arml-stalinism': 1,
          'arml-hoxhaism': -2,
          'ml-pragmatic': 2,
          'marxism-leninism': 2,
        },
      },
      {
        label:
          'Neither Peking’s realpolitik nor dogmatic bloc loyalty serves liberation—prioritize independent anti-imperialism, self-reliance, and solidarity with the Global South.',
        effects: {
          guevarism: 3,
          juche: 3,
          titoism: 3,
          'legacy-ml': 2,
          arml: 1,
          'ml-pragmatic': -2,
        },
      },
    ],
  },
  {
    id: 'ml-state-character',
    group: 'ml-family',
    topic: 'State Theory',
    prompt: 'Once exploiting classes are expropriated, does the state remain a dictatorship of the proletariat or become a "state of the whole people"?',
    options: [
      {
        label:
          'A "state of the whole people"—with class antagonism gone internally, socialist democracy should represent all citizens equally.',
        effects: {
          'ml-khrushchevite': 4,
          'mlm-dengism': 1,
          'arml-hoxhaism': -4,
          'arml-stalinism': -2,
        },
      },
      {
        label:
          'It must remain a firm dictatorship of the proletariat to suppress remnants of class enemies, bureaucrats, and foreign subversion.',
        effects: {
          'arml-hoxhaism': 3,
          'arml-stalinism': 4,
          'ml-khrushchevite': -3,
        },
      },
      {
        label:
          'The Party should maintain firm political supremacy while pragmatically representing the nation’s collective development.',
        effects: {
          'mlm-dengism': 3,
          'arml-stalinism': 1,
          'ml-pragmatic': 3,
          juche: 3,
          'marxism-leninism': 2,
          eurocommunism: -3,
        },
      },
      {
        label:
          'Democratize the socialist state through constitutional pluralism, civil liberties, or decentralized self-management so bureaucracy cannot entrench itself.',
        effects: {
          eurocommunism: 4,
          titoism: 3,
          'ml-pragmatic': 1,
          arml: -3,
          'legacy-ml': -3,
          juche: -3,
        },
      },
      {
        label:
          'A strict, reconstituted dictatorship of the proletariat grounded in orthodox Marxism-Leninism—neither Khrushchev’s "whole people" nor Dengist capitalism.',
        effects: {
          'legacy-ml': 4,
          arml: 3,
          guevarism: 2,
          'marxism-leninism': 2,
          'ml-pragmatic': -3,
          eurocommunism: -3,
        },
      },
    ],
  },
  {
    id: 'ml-yugoslav-self-mgmt',
    group: 'ml-family',
    topic: 'Workers’ Self-Management & Non-Alignment',
    prompt: 'Should a socialist state decentralize enterprises to workers’ self-management and maintain non-alignment from both superpower blocs?',
    options: [
      {
        label:
          'Yes—socially owned, worker-managed enterprises operating with decentralized market coordination avoid Soviet bureaucratic stagnation.',
        effects: {
          titoism: 4,
          eurocommunism: 1,
          'arml-hoxhaism': -4,
          'arml-stalinism': -2,
          juche: -2,
        },
      },
      {
        label:
          'No—centralized state planning and unified command are essential to defend socialism; decentralized enterprise markets erode solidarity.',
        effects: {
          'arml-stalinism': 3,
          'arml-hoxhaism': 3,
          guevarism: 2,
          juche: 2,
          titoism: -4,
        },
      },
      {
        label:
          'Non-alignment and sovereignty matter, but political pluralism and democratic institutions must accompany any decentralization.',
        effects: {
          eurocommunism: 4,
          titoism: 2,
          'arml-hoxhaism': -3,
          juche: -2,
        },
      },
    ],
  },
  {
    id: 'ml-foquismo-incentives',
    group: 'ml-family',
    topic: 'Incentives & Internationalism',
    prompt: 'What should drive socialist construction and solidarity across the Global South?',
    options: [
      {
        label:
          'Moral incentives, egalitarian consciousness, and militant internationalist solidarity—even launching guerrilla focos to break imperialism.',
        effects: {
          guevarism: 4,
          'arml-hoxhaism': 1,
          'mlm-dengism': -3,
          eurocommunism: -3,
          titoism: -1,
        },
      },
      {
        label:
          'Absolute national self-reliance in politics, economy, and defense (chaju, charip, chawi) under unified leader-party-masses guidance.',
        effects: {
          juche: 4,
          'arml-hoxhaism': 1,
          eurocommunism: -4,
          titoism: -2,
        },
      },
      {
        label:
          'Material incentives, pragmatic trade, and peaceful competition that steadily raise living standards.',
        effects: {
          'mlm-dengism': 3,
          'ml-khrushchevite': 3,
          titoism: 2,
          guevarism: -3,
          juche: -2,
        },
      },
    ],
  },
  {
    id: 'ml-pluralism-parliament',
    group: 'ml-family',
    topic: 'Democracy & Pluralism',
    prompt: 'Should a Communist Party operating in an advanced capitalist country abandon one-party rule and embrace constitutional pluralism?',
    options: [
      {
        label:
          'Yes—in mature democracies, socialism must be won through broad alliances, electoral competition, and full defense of civil liberties.',
        effects: {
          eurocommunism: 4,
          'ml-khrushchevite': 1,
          'arml-hoxhaism': -4,
          'arml-stalinism': -3,
          guevarism: -3,
          juche: -4,
        },
      },
      {
        label:
          'No—the capitalist state cannot simply be voted away; revolutionary rupture and firm proletarian/party power remain necessary.',
        effects: {
          'arml-stalinism': 3,
          'arml-hoxhaism': 3,
          guevarism: 3,
          juche: 2,
          eurocommunism: -4,
        },
      },
    ],
  },
  {
    id: 'ml-umbrella-orientation',
    group: 'ml-family',
    topic: 'ML Broad Orientation',
    prompt: 'Which overarching label best describes your approach within the Marxist-Leninist tradition?',
    options: [
      {
        label:
          'General Marxism-Leninism—vanguard party, democratic centralism, anti-imperialism, and building socialism without locking into one narrow post-1956 camp.',
        effects: {
          'marxism-leninism': 4,
          arml: 1,
          'ml-pragmatic': 1,
        },
      },
      {
        label:
          'Anti-revisionist ML (ARML) in general—defending Stalin-era planning and ideological orthodoxy against market turns and peaceful coexistence.',
        effects: {
          arml: 4,
          'marxism-leninism': 2,
          'arml-stalinism': 2,
          'arml-hoxhaism': 2,
          'ml-pragmatic': -3,
        },
      },
      {
        label:
          'Post-1956 pragmatic ML—flexible economic modernization, peaceful coexistence, and using incentives or regulated markets under Party rule.',
        effects: {
          'ml-pragmatic': 4,
          'marxism-leninism': 2,
          'ml-khrushchevite': 2,
          'mlm-dengism': 2,
          arml: -3,
          'legacy-ml': -2,
        },
      },
      {
        label:
          'Legacy / post-Soviet orthodox ML (e.g., KKE / reconstitution)—rejecting both Khrushchev-era accommodation and Dengist markets, focusing on rebuilding a single centralized Communist Party.',
        effects: {
          'legacy-ml': 4,
          arml: 2,
          'marxism-leninism': 2,
          'ml-pragmatic': -3,
          'arml-hoxhaism': -1,
        },
      },
    ],
  },
];

/* RUNNING STATS:START (auto-generated by: npm run stats:update)
 * File: ML Family (9 questions)
 * Peer avg: 7.0 touches | 30.3 range
 *
 * Tendency               FileQs FileAvg  File%  AllQs  AllAvg   All%  Flag
 * ------------------------------------------------------------------------------
 * marxism-leninism            6   +5.60  40.0%     32  +17.19  34.4%  UNDER
 * arml                        6   +2.15  46.1%     32  +11.52  34.7%  OK
 * legacy-ml                   6   +2.50  38.9%     26   +7.82  38.9%  OK
 * ml-pragmatic                6   -0.25  49.1%     30   +7.36  40.2%  OK
 * guevarism                   7   +2.40  41.6%     26  +12.63  29.9%  OK
 * eurocommunism               7   +0.28  38.9%     21   +1.04  39.3%  OK
 * titoism                     7   +4.28  35.5%     23   +9.93  32.7%  OK
 * juche                       7    0.00  43.3%     22   -2.63  42.1%  OK
 * mlm-dengism                 7   +3.25  43.9%     26   +6.96  42.4%  OK
 * ml-khrushchevite            8   +4.50  43.9%     29   +9.39  40.4%  OK
 * arml-stalinism              8   +2.53  45.7%     34   +4.95  42.6%  OK
 * arml-hoxhaism               9   -4.12  43.4%     35   -2.88  41.2%  OVER
 * RUNNING STATS:END */
