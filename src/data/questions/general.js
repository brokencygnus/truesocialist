/**
 * General Questions — shown to all users first to identify their tendency group(s).
 */
export const GENERAL_QUESTIONS = [
  {
    id: 'gen-state',
    group: 'general',
    topic: 'The State',
    prompt: 'What role should the state play in moving beyond capitalism?',
    options: [
      {
        label:
          'Smash the bourgeois state and build a centralized proletarian state—a disciplined dictatorship of the proletariat—to defend and plan the revolution.',
        effects: {
          arml: 1,
          'ml-pragmatic': 1,
          'classical-marxism': 1,
          'arml-hoxhaism': 3,
          'arml-stalinism': 3,
          'ml-khrushchevite': 2,
          'mlm-dengism': 2,
          mlm: 3,
          'mlmpm-gonzaloism': 3,
          'mlmpm-sisonite': 3,
          leninism: 3,
          'programma-bordigism': 2,
          'battaglia-damenism': 1,
          'anarcho-communism': -3,
          'anarcho-syndicalism': -3,
          'anarchism-wo-adj': -3,
          mutualism: -3,
          egoism: -3,
          'post-left-anarchism': -3,
          communization: -2,
          'tiqqun-ic': -2,
          'communization-tc-endnotes': -2,
          'communization-dauve': -2,
          'council-unitarian': -2,
          'libertarian-socialism': -2,
        },
      },
      {
        label:
          'Replace the state directly with federated workers’ councils and recallable delegates; reject both a party-state and a permanent bureaucracy.',
        effects: {
          'council-communism': 1,
          'council-unitarian': 3,
          'council-dualist': 3,
          situationism: 2,
          luxemburgism: 2,
          'battaglia-damenism': 1,
          autonomism: 1,
          'anarcho-syndicalism': 1,
          'arml-stalinism': -2,
          'arml-hoxhaism': -2,
          'mlm-dengism': -2,
          'social-democracy': -2,
        },
      },
      {
        label:
          'Capture and radically democratize the existing state through mass politics to expand public ownership, welfare, and worker rights.',
        effects: {
          'democratic-socialism': 3,
          'social-democracy': 3,
          'market-socialism': 2,
          'eco-socialism': 2,
          'orthodox-marxism': 1,
          'ml-khrushchevite': 1,
          'anarcho-communism': -3,
          'anarcho-syndicalism': -3,
          'programma-bordigism': -3,
          'mlmpm-gonzaloism': -3,
          communization: -3,
          'tiqqun-ic': -3,
          'communization-tc-endnotes': -3,
          'communization-dauve': -3,
          egoism: -3,
          'post-left-anarchism': -3,
        },
      },
      {
        label:
          'Abolish the state immediately alongside capitalism; no transitional state—proletarian or otherwise—can avoid reproducing hierarchy.',
        effects: {
          'libertarian-socialism': 1,
          'anarcho-communism': 3,
          'anarcho-syndicalism': 3,
          'anarchism-wo-adj': 3,
          mutualism: 3,
          egoism: 3,
          'post-left-anarchism': 3,
          communization: 2,
          'tiqqun-ic': 2,
          'communization-tc-endnotes': 2,
          'communization-dauve': 2,
          autonomism: 1,
          'arml-stalinism': -3,
          'arml-hoxhaism': -3,
          'mlm-dengism': -3,
          leninism: -2,
          'social-democracy': -3,
          'ml-khrushchevite': -2,
        },
      },
      {
        label:
          'Build a non-bureaucratic network of federated municipal assemblies and self-governing industry guilds that hollows out the nation-state.',
        effects: {
          'bookchin-communalism': 3,
          'democratic-confederalism': 3,
          'guild-socialism': 3,
          'de-leonism': 2,
          'classical-marxism': 1,
          'legacy-ml': -2,
          'marxism-leninism': -2,
        },
      },
      {
        label:
          'Repurpose large-scale public and technological institutions to automate scarcity and shorten labor—without clinging to either localism or Stalinist bureaucracy.',
        effects: {
          'left-accelerationism': 4,
          'marxism-leninism': -1,
          'legacy-ml': -1,
          'bookchin-communalism': -2,
          'democratic-confederalism': -2,
        },
      },
    ],
  },
  {
    id: 'gen-party',
    group: 'general',
    topic: 'Organization',
    prompt: 'How should revolutionaries organize politically before and during a crisis?',
    options: [
      {
        label:
          'A disciplined vanguard party operating under democratic centralism (or organic centralism) to unify theory, strategy, and action.',
        effects: {
          arml: 1,
          'ml-pragmatic': 1,
          'left-communism': 1,
          'classical-marxism': 1,
          'arml-stalinism': 3,
          'arml-hoxhaism': 3,
          'ml-khrushchevite': 2,
          'mlm-dengism': 2,
          mlm: 3,
          'mlmpm-gonzaloism': 3,
          'mlmpm-sisonite': 3,
          leninism: 3,
          'programma-bordigism': 3,
          'battaglia-damenism': 2,
          'council-unitarian': -3,
          'anarcho-communism': -2,
          'anarcho-syndicalism': -2,
          egoism: -3,
          'post-left-anarchism': -3,
          autonomism: -2,
          communization: -2,
          'tiqqun-ic': -2,
          'communization-tc-endnotes': -2,
          'communization-dauve': -2,
        },
      },
      {
        label:
          'A mass, open workers’ party that unites broad sections of the class around an explicit socialist program without conspiratorial vanguardism.',
        effects: {
          'classical-marxism': 1,
          'orthodox-marxism': 3,
          'democratic-socialism': 3,
          'social-democracy': 2,
          luxemburgism: 2,
          'eco-socialism': 2,
          'market-socialism': 2,
          'programma-bordigism': -2,
          'mlmpm-gonzaloism': -2,
          egoism: -3,
          'post-left-anarchism': -3,
          'anarcho-communism': -2,
        },
      },
      {
        label:
          'Self-organized workplace committees, revolutionary unions, or small propaganda circles that clarify struggle without claiming to lead it.',
        effects: {
          'left-communism': 1,
          'council-communism': 1,
          'libertarian-socialism': 1,
          'council-dualist': 3,
          'council-unitarian': 3,
          'anarcho-syndicalism': 3,
          situationism: 2,
          autonomism: 2,
          luxemburgism: 1,
          'arml-stalinism': -2,
          'arml-hoxhaism': -2,
          'mlmpm-gonzaloism': -2,
          'programma-bordigism': -2,
        },
      },
      {
        label:
          'Horizontal affinity groups, local federations, and spontaneous insurrectionary networks with zero permanent leadership or formal party structure.',
        effects: {
          'left-communism': 1,
          'libertarian-socialism': 1,
          'anarcho-communism': 3,
          'anarchism-wo-adj': 3,
          egoism: 3,
          'post-left-anarchism': 3,
          communization: 3,
          'tiqqun-ic': 3,
          'communization-tc-endnotes': 3,
          'communization-dauve': 3,
          autonomism: 2,
          mutualism: 2,
          situationism: 1,
          leninism: -3,
          'arml-stalinism': -3,
          'arml-hoxhaism': -3,
          'mlm-dengism': -3,
          'orthodox-marxism': -2,
        },
      },
      {
        label:
          'A reconstituted Marxist-Leninist party combining democratic centralism, anti-imperialist clarity, and flexible mass fronts tailored to national conditions.',
        effects: {
          'marxism-leninism': 3,
          'legacy-ml': 3,
          'ml-mzt': 3,
          'prachanda-path': 2,
          guevarism: 2,
          'maoism-third-worldism': 2,
          'left-communism': -2,
          'left-accelerationism': -1,
        },
      },
      {
        label:
          'Dual-track organization: revolutionary industrial unions or guilds paired with an electoral party, community assemblies, or modernist media strategy.',
        effects: {
          'de-leonism': 3,
          'guild-socialism': 3,
          'bookchin-communalism': 2,
          'democratic-confederalism': 2,
          'left-accelerationism': 2,
          'classical-marxism': 2,
          'legacy-ml': -2,
          'left-communism': -2,
        },
      },
    ],
  },
  {
    id: 'gen-economy',
    group: 'general',
    topic: 'Political Economy (Transition / DotP)',
    prompt: 'During the dictatorship of the proletariat (the revolutionary transition out of capitalism), what should replace capitalist ownership and coordination?',
    options: [
      {
        label:
          'Centralized state planning of major industry and resources under a socialist plan oriented toward development and human need.',
        effects: {
          arml: 1,
          'ml-pragmatic': 1,
          'classical-marxism': 1,
          'arml-stalinism': 3,
          'arml-hoxhaism': 3,
          'ml-khrushchevite': 3,
          mlm: 2,
          'mlmpm-sisonite': 2,
          'mlmpm-gonzaloism': 2,
          leninism: 2,
          trotskyism: 2,
          'orthodox-trotskyism': 2,
          'heterodox-trotskyism': 1,
          shachtmanism: 1,
          cliffism: 1,
          'orthodox-marxism': 2,
          'programma-bordigism': 2,
          'battaglia-damenism': 1,
          'market-socialism': -2,
          mutualism: -2,
          'anarcho-communism': -2,
          egoism: -2,
          'post-left-anarchism': -2,
        },
      },
      {
        label:
          'Reject a prolonged transitional phase of value or wages—immediately abolish commodity exchange, money, and wage labor through direct production for need.',
        effects: {
          'left-communism': 1,
          'council-communism': 1,
          'classical-marxism': 1,
          'libertarian-socialism': 1,
          communization: 3,
          'tiqqun-ic': 3,
          'communization-tc-endnotes': 3,
          'communization-dauve': 3,
          situationism: 3,
          'anarcho-communism': 3,
          'council-unitarian': 2,
          'council-dualist': 2,
          'programma-bordigism': 2,
          'battaglia-damenism': 2,
          autonomism: 1,
          'market-socialism': -3,
          'mlm-dengism': -3,
          'social-democracy': -3,
          mutualism: -2,
        },
      },
      {
        label:
          'Worker-owned cooperatives, public enterprises, or regulated markets using prices and competition without capitalist absentee owners.',
        effects: {
          'ml-pragmatic': 1,
          'market-socialism': 3,
          'mlm-dengism': 3,
          'social-democracy': 2,
          'democratic-socialism': 1,
          titoism: 2,
          mutualism: 2,
          communization: -3,
          'tiqqun-ic': -3,
          'communization-tc-endnotes': -3,
          'communization-dauve': -3,
          'programma-bordigism': -3,
          'arml-hoxhaism': -3,
          'anarcho-communism': -2,
        },
      },
      {
        label:
          'Decentralized democratic planning through federated communes, workers’ councils, or unions guided by ecological limits and mutual reciprocity.',
        effects: {
          'classical-marxism': 1,
          'libertarian-socialism': 1,
          'eco-socialism': 3,
          'anarcho-syndicalism': 3,
          'anarchism-wo-adj': 2,
          'council-dualist': 2,
          'council-unitarian': 2,
          'council-communism': 2,
          luxemburgism: 2,
          'democratic-socialism': 2,
          'arml-stalinism': -2,
          'mlm-dengism': -2,
        },
      },
      {
        label:
          'Combine state-directed planning with moral incentives, anti-imperialist self-reliance, and rapid development of productive forces.',
        effects: {
          'marxism-leninism': 3,
          'legacy-ml': 2,
          'ml-mzt': 2,
          guevarism: 3,
          'maoism-third-worldism': 1,
          'prachanda-path': 1,
          'left-communism': -2,
        },
      },
      {
        label:
          'Cybernetic/automated coordination aimed at a post-work economy alongside municipal commons and self-governing producer guilds.',
        effects: {
          'left-accelerationism': 4,
          'guild-socialism': 2,
          'bookchin-communalism': 2,
          'democratic-confederalism': 2,
          'de-leonism': 2,
          'legacy-ml': -2,
        },
      },
    ],
  },
  {
    id: 'gen-ussr',
    group: 'general',
    topic: '20th-Century Socialism',
    prompt: 'How do you evaluate the Soviet Union from 1917 to 1991?',
    options: [
      {
        label:
          'A genuine dictatorship of the proletariat and socialist triumph under Lenin and Stalin; capitalism was restored only after the post-1953 reforms and retreat from central orthodoxy.',
        effects: {
          arml: 1,
          leninism: 1,
          'arml-hoxhaism': 3,
          'arml-stalinism': 3,
          mlm: 2,
          'mlmpm-gonzaloism': 2,
          'mlmpm-sisonite': 2,
          'ml-khrushchevite': -2,
          'council-unitarian': -3,
          'council-dualist': -3,
          'anarcho-communism': -3,
          communization: -3,
          'tiqqun-ic': -3,
          'communization-tc-endnotes': -3,
          'communization-dauve': -3,
          'programma-bordigism': -2,
        },
      },
      {
        label:
          'A historic socialist project throughout its life—including the post-Stalin reforms—that achieved major gains despite serious mistakes and eventual collapse.',
        effects: {
          'ml-pragmatic': 1,
          'ml-khrushchevite': 3,
          'mlm-dengism': 2,
          'democratic-socialism': 1,
          'arml-hoxhaism': -2,
          'arml-stalinism': -1,
          'mlmpm-gonzaloism': -2,
          'programma-bordigism': -3,
          'anarcho-communism': -2,
        },
      },
      {
        label:
          'A genuine workers’ revolution initially, which later degenerated into a bureaucratic dictatorship isolated by the defeat of revolutions in Europe.',
        effects: {
          'classical-marxism': 1,
          trotskyism: 3,
          'orthodox-trotskyism': 3,
          'heterodox-trotskyism': 2,
          shachtmanism: 2,
          cliffism: 2,
          leninism: 3,
          luxemburgism: 2,
          'orthodox-marxism': 2,
          'battaglia-damenism': 1,
          'democratic-socialism': 1,
          'arml-stalinism': -2,
          'arml-hoxhaism': -2,
          'ml-khrushchevite': -2,
        },
      },
      {
        label:
          'Fundamentally state capitalism (or a counter-revolutionary party dictatorship) that crushed workers’ councils and suppressed free association early on.',
        effects: {
          'left-communism': 1,
          'council-communism': 1,
          'classical-marxism': 1,
          'libertarian-socialism': 1,
          'programma-bordigism': 3,
          'battaglia-damenism': 3,
          'council-unitarian': 3,
          'council-dualist': 3,
          communization: 3,
          'tiqqun-ic': 3,
          'communization-tc-endnotes': 3,
          'communization-dauve': 3,
          situationism: 3,
          autonomism: 2,
          'anarcho-communism': 3,
          'anarcho-syndicalism': 3,
          'anarchism-wo-adj': 3,
          mutualism: 2,
          egoism: 2,
          'post-left-anarchism': 2,
          'arml-stalinism': -3,
          'arml-hoxhaism': -3,
          'ml-khrushchevite': -3,
          'mlm-dengism': -2,
          mlm: -2,
        },
      },
      {
        label:
          'A historic anti-imperialist bulwark whose planned economy inspired Third World liberation—even if later splits and bureaucracy weakened it.',
        effects: {
          'marxism-leninism': 3,
          'legacy-ml': 3,
          'ml-mzt': 3,
          guevarism: 2,
          'maoism-third-worldism': 2,
          'prachanda-path': 2,
          'left-communism': -3,
          'classical-marxism': -1,
        },
      },
      {
        label:
          'An instructive warning: socialism needs industrial self-management, democratic guilds, or municipal assemblies—not one-party state command.',
        effects: {
          'bookchin-communalism': 2,
          'democratic-confederalism': 2,
          'guild-socialism': 2,
          'de-leonism': 2,
          'left-accelerationism': 2,
          'classical-marxism': 2,
          'marxism-leninism': -2,
          'legacy-ml': -2,
        },
      },
    ],
  },
  {
    id: 'gen-mao',
    group: 'general',
    topic: 'Mao & the Cultural Revolution',
    prompt: 'What is your assessment of Mao Zedong and the Chinese Cultural Revolution?',
    options: [
      {
        label:
          'A major breakthrough in Marxism: Mao correctly saw that class struggle continues under socialism and mobilized the masses against capitalist roaders.',
        effects: {
          leninism: 1,
          mlm: 3,
          'mlmpm-gonzaloism': 3,
          'mlmpm-sisonite': 3,
          'arml-hoxhaism': -2,
          'ml-khrushchevite': -3,
          'social-democracy': -3,
          'programma-bordigism': -2,
        },
      },
      {
        label:
          'Important for uniting China and starting socialism, though the Cultural Revolution was an ultra-left disaster; Deng’s reforms saved the project.',
        effects: {
          'ml-pragmatic': 1,
          'mlm-dengism': 3,
          'market-socialism': 1,
          'mlmpm-gonzaloism': -3,
          'mlmpm-sisonite': -2,
          mlm: -2,
          'arml-hoxhaism': -2,
        },
      },
      {
        label:
          'A flawed or nationalist deviation from revolutionary socialism; Mao was never a consistent anti-revisionist or proletarian internationalist.',
        effects: {
          'ml-pragmatic': 1,
          'arml-hoxhaism': 3,
          'ml-khrushchevite': 2,
          'arml-stalinism': 1,
          'programma-bordigism': 1,
          mlm: -3,
          'mlmpm-gonzaloism': -3,
          'mlmpm-sisonite': -3,
        },
      },
      {
        label:
          'Another state-capitalist mobilization where rival party factions used workers and students as pawns, not genuine self-emancipation.',
        effects: {
          'left-communism': 1,
          'council-communism': 1,
          'classical-marxism': 1,
          'libertarian-socialism': 1,
          'anarchism-wo-adj': 1,
          communization: 2,
          'tiqqun-ic': 2,
          'communization-tc-endnotes': 2,
          'communization-dauve': 2,
          situationism: 2,
          'council-unitarian': 2,
          'council-dualist': 2,
          'programma-bordigism': 2,
          'battaglia-damenism': 2,
          autonomism: 2,
          'anarcho-communism': 2,
          'anarcho-syndicalism': 2,
          egoism: 2,
          'post-left-anarchism': 2,
          mlm: -3,
          'mlmpm-gonzaloism': -3,
          'mlmpm-sisonite': -3,
          'mlm-dengism': -2,
        },
      },
      {
        label:
          'Mao rightly prioritized anti-imperialist revolution in the Global South, though his legacy must be applied flexibly rather than turned into rigid dogma.',
        effects: {
          'ml-mzt': 3,
          'prachanda-path': 3,
          'maoism-third-worldism': 3,
          guevarism: 2,
          'marxism-leninism': 1,
          'left-communism': -2,
        },
      },
      {
        label:
          'Less relevant to advanced industrial or digital societies—modern strategy should focus on automation, industrial unionism, or ecological municipalism.',
        effects: {
          'left-accelerationism': 3,
          'bookchin-communalism': 2,
          'democratic-confederalism': 2,
          'guild-socialism': 2,
          'de-leonism': 2,
          'ml-mzt': -2,
          'maoism-third-worldism': -2,
        },
      },
    ],
  },
  {
    id: 'gen-strategy',
    group: 'general',
    topic: 'Revolutionary Strategy',
    prompt: 'Which path to overturning capitalism do you consider most realistic?',
    options: [
      {
        label:
          'Protracted People’s War: building red bases and armed popular power over time to encircle and defeat the old state.',
        effects: {
          leninism: 1,
          mlm: 3,
          'mlmpm-gonzaloism': 3,
          'mlmpm-sisonite': 3,
          'social-democracy': -3,
          'democratic-socialism': -2,
          'market-socialism': -2,
          'ml-khrushchevite': -2,
        },
      },
      {
        label:
          'Organized mass strikes, insurrection, and dual-power organs built through parties, revolutionary unions, or workers’ councils to overthrow the capitalist state from the urban working class.',
        effects: {
          arml: 1,
          'left-communism': 1,
          'council-communism': 1,
          'classical-marxism': 1,
          'libertarian-socialism': 1,
          leninism: 3,
          luxemburgism: 3,
          'council-unitarian': 2,
          'council-dualist': 2,
          'programma-bordigism': 2,
          'battaglia-damenism': 2,
          'arml-stalinism': 2,
          'arml-hoxhaism': 2,
          'anarcho-syndicalism': 2,
          'social-democracy': -2,
        },
      },
      {
        label:
          'Autonomous ruptures, sabotage, wildcat strikes, and immediate communization of resources without waiting for parties or unions.',
        effects: {
          'left-communism': 1,
          communization: 3,
          'tiqqun-ic': 3,
          'communization-tc-endnotes': 3,
          'communization-dauve': 3,
          autonomism: 3,
          situationism: 2,
          egoism: 2,
          'post-left-anarchism': 2,
          'anarcho-communism': 2,
          'anarchism-wo-adj': 1,
          'orthodox-marxism': -2,
          'democratic-socialism': -2,
          'social-democracy': -3,
        },
      },
      {
        label:
          'Sustained electoral campaigns, labor power, regulatory reform, and cooperative building to shift ownership peacefully and democratically.',
        effects: {
          'ml-pragmatic': 1,
          'democratic-socialism': 3,
          'social-democracy': 3,
          'market-socialism': 3,
          'eco-socialism': 2,
          'ml-khrushchevite': 2,
          'orthodox-marxism': 1,
          'mlmpm-gonzaloism': -3,
          'programma-bordigism': -3,
          communization: -3,
          'tiqqun-ic': -3,
          'communization-tc-endnotes': -3,
          'communization-dauve': -3,
          egoism: -3,
          'post-left-anarchism': -3,
        },
      },
      {
        label:
          'Anti-imperialist guerrilla struggle, Third World liberation, or flexible combinations of armed pressure with mass politics.',
        effects: {
          'prachanda-path': 3,
          'maoism-third-worldism': 3,
          'ml-mzt': 3,
          guevarism: 3,
          'marxism-leninism': 2,
          'legacy-ml': 2,
          'left-accelerationism': -2,
          'guild-socialism': -2,
        },
      },
      {
        label:
          'Promethean left modernism—combining full automation, shorter workweeks, and hegemonic institutions to accelerate past capitalism.',
        effects: {
          'left-accelerationism': 4,
          'de-leonism': 2,
          'guild-socialism': 2,
          'bookchin-communalism': 1,
          'democratic-confederalism': 1,
          'classical-marxism': 1,
          'legacy-ml': -2,
          'left-communism': -2,
        },
      },
    ],
  },
  {
    id: 'gen-parliament',
    group: 'general',
    topic: 'Elections & Parliament',
    prompt: 'Should leftists participate in bourgeois elections and parliaments?',
    options: [
      {
        label:
          'Yes—winning office is a core arena for passing reforms, defending workers, and potentially transitioning to socialism.',
        effects: {
          'ml-pragmatic': 1,
          'classical-marxism': 1,
          'social-democracy': 3,
          'democratic-socialism': 3,
          'market-socialism': 2,
          'eco-socialism': 2,
          'ml-khrushchevite': 2,
          'orthodox-marxism': 2,
          'programma-bordigism': -3,
          'battaglia-damenism': -3,
          'council-unitarian': -3,
          'council-dualist': -3,
          'anarcho-communism': -3,
          'anarcho-syndicalism': -3,
          communization: -3,
          'tiqqun-ic': -3,
          'communization-tc-endnotes': -3,
          'communization-dauve': -3,
          egoism: -3,
          'post-left-anarchism': -3,
        },
      },
      {
        label:
          'Only tactically as a tribune to expose capitalism and reach the masses—never to build illusions that the state can be voted into socialism.',
        effects: {
          arml: 1,
          'classical-marxism': 1,
          leninism: 3,
          luxemburgism: 2,
          'arml-stalinism': 2,
          'arml-hoxhaism': 2,
          'mlmpm-sisonite': 1,
          'orthodox-marxism': 1,
          'programma-bordigism': -2,
          'council-unitarian': -2,
          'anarcho-communism': -2,
        },
      },
      {
        label:
          'Never—anti-parliamentarism is a matter of principle. Elections absorb working-class energy into the bourgeois state apparatus.',
        effects: {
          'left-communism': 1,
          'council-communism': 1,
          'classical-marxism': 1,
          'libertarian-socialism': 1,
          'programma-bordigism': 3,
          'battaglia-damenism': 3,
          'council-unitarian': 3,
          'council-dualist': 3,
          communization: 3,
          'tiqqun-ic': 3,
          'communization-tc-endnotes': 3,
          'communization-dauve': 3,
          situationism: 3,
          'anarcho-communism': 3,
          'anarcho-syndicalism': 3,
          'anarchism-wo-adj': 3,
          mutualism: 2,
          egoism: 3,
          'post-left-anarchism': 3,
          'mlmpm-gonzaloism': 2,
          'social-democracy': -3,
          'democratic-socialism': -3,
        },
      },
      {
        label:
          'Use the ballot tactically alongside revolutionary industrial unions, guilds, or mass movements—winning democratic legitimacy without trusting bourgeois state power alone.',
        effects: {
          'de-leonism': 3,
          'prachanda-path': 3,
          'guild-socialism': 2,
          'left-accelerationism': 2,
          'marxism-leninism': 1,
          'left-communism': -3,
          'maoism-third-worldism': -2,
        },
      },
    ],
  },
  {
    id: 'gen-unions',
    group: 'general',
    topic: 'Trade Unions',
    prompt: 'What is the political role of existing trade unions?',
    options: [
      {
        label:
          'Essential vehicles of class defense and bargaining; revolutionaries should work inside them to build power and militancy.',
        effects: {
          'ml-pragmatic': 1,
          'classical-marxism': 1,
          'social-democracy': 3,
          'democratic-socialism': 3,
          'orthodox-marxism': 2,
          leninism: 2,
          'arml-stalinism': 2,
          'ml-khrushchevite': 2,
          'battaglia-damenism': 1,
          'market-socialism': 2,
          'council-unitarian': -2,
          communization: -2,
          'tiqqun-ic': -2,
          'communization-tc-endnotes': -2,
          'communization-dauve': -2,
        },
      },
      {
        label:
          'Traditional unions are bureaucratic mediators of labor-capital; workers need revolutionary industrial unions built to seize production.',
        effects: {
          'anarcho-syndicalism': 3,
          'anarchism-wo-adj': 1,
          'council-dualist': 1,
          luxemburgism: 1,
          'social-democracy': -2,
        },
      },
      {
        label:
          'Trade unions are fundamentally integrated into capitalism and manage the sale of labor power; real struggle happens autonomously in wildcats and councils.',
        effects: {
          'left-communism': 1,
          'council-communism': 1,
          'council-unitarian': 3,
          'council-dualist': 3,
          communization: 3,
          'tiqqun-ic': 3,
          'communization-tc-endnotes': 3,
          'communization-dauve': 3,
          situationism: 3,
          autonomism: 3,
          egoism: 1,
          'post-left-anarchism': 1,
          'social-democracy': -3,
          'democratic-socialism': -2,
          'orthodox-marxism': -2,
        },
      },
      {
        label:
          'Unions are useful only when subordinated to a broader revolutionary party or front fighting for state power.',
        effects: {
          arml: 1,
          'ml-pragmatic': 1,
          leninism: 1,
          'programma-bordigism': 2,
          'arml-hoxhaism': 2,
          mlm: 2,
          'mlmpm-gonzaloism': 2,
          'mlmpm-sisonite': 2,
          'mlm-dengism': 2,
          'anarcho-syndicalism': -2,
          autonomism: -2,
        },
      },
      {
        label:
          'Build revolutionary industrial unions or self-governing national guilds as the actual organizational backbone of the post-capitalist economy.',
        effects: {
          'de-leonism': 4,
          'guild-socialism': 3,
          'classical-marxism': 2,
          'legacy-ml': -2,
          'marxism-leninism': -1,
        },
      },
    ],
  },
  {
    id: 'gen-ecology',
    group: 'general',
    topic: 'Ecology & Growth (Transition / DotP)',
    prompt: 'During the dictatorship of the proletariat (the transition out of capitalism), how should policy relate to industrial growth and the ecological crisis?',
    options: [
      {
        label:
          'Ecology is central: we must dismantle endless growth, confront the metabolic rift, and pursue democratic ecological planning or degrowth.',
        effects: {
          'eco-socialism': 3,
          'anarcho-communism': 2,
          'democratic-socialism': 1,
          communization: 1,
          'tiqqun-ic': 1,
          'communization-tc-endnotes': 1,
          'communization-dauve': 1,
          autonomism: 1,
          'mlm-dengism': -2,
          'arml-stalinism': -1,
        },
      },
      {
        label:
          'Rapidly developing productive forces and industrial capacity is essential to abolish scarcity, raise living standards, and survive imperialist encirclement.',
        effects: {
          arml: 1,
          'ml-pragmatic': 1,
          'mlm-dengism': 3,
          'arml-stalinism': 3,
          'arml-hoxhaism': 2,
          'ml-khrushchevite': 2,
          'orthodox-marxism': 1,
          'eco-socialism': -2,
        },
      },
      {
        label:
          'Only abolishing capitalist value-production—not tinkering with growth rates inside markets—can end ecological destruction.',
        effects: {
          'left-communism': 1,
          'classical-marxism': 1,
          communization: 2,
          'tiqqun-ic': 2,
          'communization-tc-endnotes': 2,
          'communization-dauve': 2,
          situationism: 2,
          'programma-bordigism': 2,
          'battaglia-damenism': 2,
          'council-unitarian': 1,
          'council-dualist': 1,
          'eco-socialism': 1,
          'social-democracy': -2,
          'market-socialism': -2,
        },
      },
      {
        label:
          'Green industrial policy, public clean-energy investment, and strong environmental regulation within a socialized or mixed economy can solve the crisis.',
        effects: {
          'social-democracy': 3,
          'market-socialism': 2,
          'democratic-socialism': 2,
          'eco-socialism': 1,
          communization: -2,
          'tiqqun-ic': -2,
          'communization-tc-endnotes': -2,
          'communization-dauve': -2,
          'programma-bordigism': -2,
        },
      },
      {
        label:
          'Ecomodernist automation and rapid energy abundance—scale up clean tech and productive capacity rather than pursuing austerity or degrowth.',
        effects: {
          'left-accelerationism': 4,
          'marxism-leninism': 2,
          'legacy-ml': 2,
          guevarism: 1,
          'ml-mzt': 1,
          'bookchin-communalism': -2,
          'democratic-confederalism': -2,
        },
      },
    ],
  },
  {
    id: 'gen-national',
    group: 'general',
    topic: 'National Liberation & Imperialism',
    prompt: 'Should communists support cross-class national liberation movements against imperialism?',
    options: [
      {
        label:
          'Yes—anti-imperialist national liberation and broad united fronts weaken imperialism and are indispensable stages in the global struggle.',
        effects: {
          arml: 1,
          'ml-pragmatic': 1,
          'mlmpm-sisonite': 3,
          mlm: 2,
          'mlm-dengism': 2,
          'arml-stalinism': 2,
          'ml-khrushchevite': 2,
          leninism: 1,
          'democratic-socialism': 1,
          'programma-bordigism': -3,
          'battaglia-damenism': -3,
          'council-unitarian': -2,
          communization: -2,
          'tiqqun-ic': -2,
          'communization-tc-endnotes': -2,
          'communization-dauve': -2,
        },
      },
      {
        label:
          'Only when led strictly by the proletariat and its communist party—never subordinate workers to a "progressive" national bourgeoisie.',
        effects: {
          'arml-hoxhaism': 3,
          'mlmpm-gonzaloism': 2,
          leninism: 2,
          mlm: 1,
          'mlm-dengism': -2,
        },
      },
      {
        label:
          'No—the era of progressive bourgeois nationalism is over. Workers have no country; support only independent proletarian class struggle.',
        effects: {
          'left-communism': 1,
          'council-communism': 1,
          'classical-marxism': 1,
          'programma-bordigism': 3,
          'battaglia-damenism': 3,
          'council-unitarian': 3,
          'council-dualist': 3,
          luxemburgism: 3,
          communization: 3,
          'tiqqun-ic': 3,
          'communization-tc-endnotes': 3,
          'communization-dauve': 3,
          situationism: 2,
          egoism: 1,
          'post-left-anarchism': 1,
          'mlmpm-sisonite': -2,
          'mlm-dengism': -2,
          'arml-stalinism': -2,
        },
      },
      {
        label:
          'Support stateless peoples’ self-determination and anti-colonial solidarity, but reject creating new nation-states or nationalist hierarchies.',
        effects: {
          'libertarian-socialism': 1,
          'anarcho-communism': 3,
          'anarcho-syndicalism': 2,
          'anarchism-wo-adj': 3,
          autonomism: 2,
          mutualism: 2,
          'eco-socialism': 1,
          'arml-stalinism': -1,
        },
      },
      {
        label:
          'Center the exploited Global South and anti-imperialist armed liberation—First World labor is far less revolutionary than oppressed nations.',
        effects: {
          'maoism-third-worldism': 4,
          guevarism: 3,
          'ml-mzt': 3,
          'prachanda-path': 3,
          'marxism-leninism': 3,
          'legacy-ml': 2,
          'left-communism': -3,
          'classical-marxism': -2,
        },
      },
    ],
  },
  {
    id: 'gen-internationalism',
    group: 'general',
    topic: 'Socialism in One Country',
    prompt: 'Can socialism be successfully built in a single isolated country?',
    options: [
      {
        label:
          'Yes—under encirclement, a socialist state can and must build socialism independently within its borders to serve as a base for world revolution.',
        effects: {
          arml: 1,
          'ml-pragmatic': 1,
          'arml-stalinism': 3,
          'arml-hoxhaism': 3,
          'ml-khrushchevite': 2,
          'mlm-dengism': 2,
          'mlmpm-sisonite': 1,
          'programma-bordigism': -3,
          'battaglia-damenism': -3,
          luxemburgism: -3,
          communization: -3,
          'tiqqun-ic': -3,
          'communization-tc-endnotes': -3,
          'communization-dauve': -3,
          trotskyism: -3,
        },
      },
      {
        label:
          'No—communism must be international or it degenerates into national-capitalist survival and bureaucratic compromise.',
        effects: {
          'left-communism': 1,
          'council-communism': 1,
          'classical-marxism': 1,
          'libertarian-socialism': 1,
          trotskyism: 3,
          'orthodox-trotskyism': 3,
          'heterodox-trotskyism': 2,
          shachtmanism: 2,
          cliffism: 2,
          'programma-bordigism': 3,
          'battaglia-damenism': 3,
          luxemburgism: 3,
          leninism: 2,
          'council-unitarian': 2,
          'council-dualist': 2,
          communization: 3,
          'tiqqun-ic': 3,
          'communization-tc-endnotes': 3,
          'communization-dauve': 3,
          situationism: 2,
          'anarcho-communism': 2,
          'arml-stalinism': -3,
          'arml-hoxhaism': -3,
        },
      },
      {
        label:
          'Partial reforms, worker cooperatives, and welfare states can make meaningful progress nationally even while global capitalism persists.',
        effects: {
          'social-democracy': 3,
          'democratic-socialism': 3,
          'market-socialism': 2,
          'eco-socialism': 2,
          'mlm-dengism': 1,
          communization: -3,
          'tiqqun-ic': -3,
          'communization-tc-endnotes': -3,
          'communization-dauve': -3,
          'programma-bordigism': -3,
        },
      },
      {
        label:
          'Anti-imperialist states in the periphery can break away and build socialism with self-reliance, even while global imperialism remains dominant.',
        effects: {
          'marxism-leninism': 3,
          'legacy-ml': 3,
          'ml-mzt': 3,
          'maoism-third-worldism': 2,
          'prachanda-path': 2,
          guevarism: 2,
          'left-communism': -3,
          'classical-marxism': -2,
        },
      },
      {
        label:
          'Independent national roads—combining non-alignment, self-reliance, or democratic pluralism—beat copying any foreign socialist model.',
        effects: {
          juche: 3,
          titoism: 3,
          eurocommunism: 3,
          neozapatismo: 2,
          'camatte-invariance': -2,
        },
      },
    ],
  },
  {
    id: 'gen-culture-ideology',
    group: 'general',
    topic: 'Culture & Everyday Life',
    prompt: 'How much weight should cultural critique, media demystification, and transforming everyday habits carry alongside economic organizing?',
    options: [
      {
        label:
          'Central: capitalism reproduces itself through media spectacle, social control, and routine habits as much as through the wage.',
        effects: {
          'left-communism': 1,
          situationism: 3,
          communization: 3,
          'tiqqun-ic': 3,
          'communization-tc-endnotes': 3,
          'communization-dauve': 3,
          autonomism: 3,
          egoism: 2,
          'post-left-anarchism': 2,
          'anarcho-communism': 1,
          'arml-stalinism': -2,
          'arml-hoxhaism': -2,
          'mlm-dengism': -2,
          'orthodox-marxism': -2,
        },
      },
      {
        label:
          'Important, though secondary to building democratic workplace institutions and broad class solidarity.',
        effects: {
          'council-communism': 1,
          'libertarian-socialism': 1,
          'anarcho-syndicalism': 3,
          'council-unitarian': 2,
          'council-dualist': 2,
          'democratic-socialism': 2,
          'eco-socialism': 1,
          'market-socialism': 1,
        },
      },
      {
        label:
          'Secondary to material power, wages, productive development, and defeating the class enemy; cultural critique can easily turn individualistic.',
        effects: {
          arml: 1,
          'ml-pragmatic': 1,
          'classical-marxism': 1,
          'arml-stalinism': 2,
          'arml-hoxhaism': 2,
          'ml-khrushchevite': 2,
          'mlm-dengism': 2,
          'mlmpm-gonzaloism': 2,
          'programma-bordigism': 2,
          'orthodox-marxism': 2,
          situationism: -2,
          egoism: -3,
          'post-left-anarchism': -3,
        },
      },
      {
        label:
          'Build modernist counter-media and hegemonic cultural institutions that project a confident, high-tech post-capitalist future.',
        effects: {
          'left-accelerationism': 4,
          'left-communism': 2,
          'classical-marxism': 2,
          'bookchin-communalism': -1,
          'democratic-confederalism': -1,
          'legacy-ml': -1,
        },
      },
      {
        label:
          'Root culture in civic neighborhood assemblies, cooperative craft, and ecological responsibility.',
        effects: {
          'bookchin-communalism': 3,
          'democratic-confederalism': 3,
          'guild-socialism': 3,
          'de-leonism': 2,
          'left-accelerationism': -1,
        },
      },
      {
        label:
          'Break out of consumer mass society and capital’s "domestication" into smaller, unmediated communities outside the industrial apparatus.',
        effects: {
          'camatte-invariance': 4,
          'anarcho-primitivism': 3,
          'insurrectionary-anarchism': 2,
          'anarcho-nihilism': 2,
          neozapatismo: 1,
          juche: -2,
          platformism: -1,
          synthesism: -1,
        },
      },
    ],
  },
  {
    id: 'gen-individual',
    group: 'general',
    topic: 'Individual & Collectivism',
    prompt: 'How do you view the relationship between the individual and the revolutionary collective?',
    options: [
      {
        label:
          'Individual freedom is impossible if subordinated to sacred collectives, morality, or duty; voluntary associations exist to serve unique individuals.',
        effects: {
          egoism: 3,
          'post-left-anarchism': 3,
          mutualism: 2,
          'anarchism-wo-adj': 2,
          situationism: 1,
          'arml-stalinism': -3,
          'arml-hoxhaism': -3,
          'mlmpm-gonzaloism': -3,
          'programma-bordigism': -2,
        },
      },
      {
        label:
          'True individuality blossoms only through solidarity, mutual aid, and collective self-determination free from coercive authority.',
        effects: {
          'council-communism': 1,
          'libertarian-socialism': 1,
          'anarchism-wo-adj': 1,
          'anarcho-communism': 3,
          'anarcho-syndicalism': 2,
          'council-dualist': 2,
          'council-unitarian': 2,
          autonomism: 2,
          luxemburgism: 2,
          'eco-socialism': 2,
          'democratic-socialism': 1,
        },
      },
      {
        label:
          'Collective discipline is necessary in class war; personal autonomy must sometimes yield to centralized party discipline and the unity of the movement.',
        effects: {
          arml: 1,
          'ml-pragmatic': 1,
          'classical-marxism': 1,
          'arml-stalinism': 3,
          'arml-hoxhaism': 3,
          'mlmpm-gonzaloism': 3,
          mlm: 2,
          'mlmpm-sisonite': 2,
          leninism: 2,
          'programma-bordigism': 2,
          'mlm-dengism': 2,
          trotskyism: 2,
          'orthodox-trotskyism': 2,
          egoism: -3,
          'post-left-anarchism': -3,
          'anarcho-communism': -2,
        },
      },
      {
        label:
          'Individual freedom grows through "leading by obeying" inside autonomous communities, federated collectives, or disciplined anarchist platforms.',
        effects: {
          neozapatismo: 3,
          platformism: 3,
          synthesism: 3,
          'anarcho-collectivism': 2,
          titoism: 1,
          juche: -2,
        },
      },
      {
        label:
          'The individual finds real dignity only within a unified, sovereign nation guided by self-reliance and revolutionary leadership.',
        effects: {
          juche: 4,
          'camatte-invariance': -3,
          'insurrectionary-anarchism': -3,
          'anarcho-nihilism': -3,
          'anarcho-primitivism': -3,
        },
      },
      {
        label:
          'Protect constitutional civil liberties and pluralism, rather than subordinating citizens to either party command or compulsory collectivism.',
        effects: {
          eurocommunism: 4,
          titoism: 2,
          juche: -3,
        },
      },
    ],
  },
  {
    id: 'gen-subject',
    group: 'general',
    topic: 'Revolutionary Subject',
    prompt: 'Who is the primary agent of revolutionary transformation?',
    options: [
      {
        label:
          'The organized industrial and wage-working proletariat as a unified class.',
        effects: {
          arml: 1,
          'left-communism': 1,
          'council-communism': 1,
          'classical-marxism': 1,
          'libertarian-socialism': 1,
          'orthodox-marxism': 3,
          'programma-bordigism': 3,
          'battaglia-damenism': 3,
          'council-unitarian': 3,
          'council-dualist': 3,
          leninism: 2,
          luxemburgism: 2,
          'anarcho-syndicalism': 3,
          'arml-stalinism': 2,
          'arml-hoxhaism': 2,
        },
      },
      {
        label:
          'The proletariat allied with the poor peasantry and oppressed peoples—especially in the exploited Global South.',
        effects: {
          leninism: 1,
          mlm: 3,
          'mlmpm-gonzaloism': 3,
          'mlmpm-sisonite': 3,
          'arml-stalinism': 1,
          'mlm-dengism': 1,
          'programma-bordigism': -1,
        },
      },
      {
        label:
          'A diverse multitude: waged workers, unwaged caregivers, students, migrants, precarious youth, and marginalized communities.',
        effects: {
          'left-communism': 1,
          autonomism: 3,
          'eco-socialism': 2,
          'anarcho-communism': 2,
          'anarchism-wo-adj': 2,
          situationism: 2,
          'democratic-socialism': 2,
          'social-democracy': 1,
        },
      },
      {
        label:
          'Class identity itself is a capitalist trap to be abolished, not affirmed; revolutionary action is a crisis that breaks apart worker identity.',
        effects: {
          communization: 3,
          'tiqqun-ic': 3,
          'communization-tc-endnotes': 3,
          'communization-dauve': 3,
          egoism: 2,
          'post-left-anarchism': 2,
          situationism: 1,
          'anarcho-syndicalism': -2,
          'orthodox-marxism': -2,
          'arml-stalinism': -2,
        },
      },
      {
        label:
          'Indigenous communities, marginalized rural peoples, and self-organized regional populations resisting colonial and neoliberal erasure.',
        effects: {
          neozapatismo: 4,
          'anarcho-primitivism': 1,
          eurocommunism: -2,
        },
      },
      {
        label:
          'The sovereign, self-reliant nation-people as a unified anti-imperialist political subject defending independence.',
        effects: {
          juche: 4,
          titoism: 2,
          'camatte-invariance': -3,
          'insurrectionary-anarchism': -2,
          'anarcho-nihilism': -2,
        },
      },
      {
        label:
          'Broad democratic alliances of workers, middle strata, and citizens winning hegemony through pluralist institutions.',
        effects: {
          eurocommunism: 4,
          titoism: 1,
          'insurrectionary-anarchism': -3,
          'anarcho-nihilism': -3,
          'camatte-invariance': -2,
        },
      },
      {
        label:
          'Organized rank-and-file collectives and militant affinity groups—or anyone breaking free from capitalist domestication and work.',
        effects: {
          platformism: 3,
          synthesism: 3,
          'anarcho-collectivism': 2,
          'insurrectionary-anarchism': 2,
          'anarcho-nihilism': 2,
          'camatte-invariance': 3,
          juche: -2,
        },
      },
    ],
  },
  {
    id: 'gen-violence',
    group: 'general',
    topic: 'Tactics & Coercion',
    prompt: 'What is your stance on revolutionary violence and coercion?',
    options: [
      {
        label:
          'An inescapable reality of class war; revolutionaries must build organized armed capacity and suppress counter-revolution decisively.',
        effects: {
          arml: 1,
          'left-communism': 1,
          'classical-marxism': 1,
          'mlmpm-gonzaloism': 3,
          mlm: 3,
          'mlmpm-sisonite': 3,
          'arml-hoxhaism': 3,
          'arml-stalinism': 3,
          leninism: 2,
          'programma-bordigism': 2,
          'battaglia-damenism': 2,
          'social-democracy': -3,
          'democratic-socialism': -2,
        },
      },
      {
        label:
          'Acceptable as popular self-defense or decentralized insurrection, but we must reject standing armies, secret police, and bureaucratic terror.',
        effects: {
          'left-communism': 1,
          'council-communism': 1,
          'libertarian-socialism': 1,
          'anarcho-communism': 3,
          'anarcho-syndicalism': 3,
          'anarchism-wo-adj': 2,
          'council-dualist': 2,
          'council-unitarian': 2,
          luxemburgism: 2,
          autonomism: 2,
          situationism: 2,
          egoism: 2,
          'post-left-anarchism': 2,
          'arml-stalinism': -2,
        },
      },
      {
        label:
          'We should strive for a peaceful, democratic, and constitutional transition using mass organizing, elections, and economic pressure.',
        effects: {
          'ml-pragmatic': 1,
          'social-democracy': 3,
          'democratic-socialism': 3,
          'market-socialism': 3,
          'ml-khrushchevite': 2,
          'eco-socialism': 2,
          'orthodox-marxism': 1,
          'mlmpm-gonzaloism': -3,
          'arml-hoxhaism': -2,
        },
      },
      {
        label:
          'Guerrilla struggle, protracted people’s war, or militant anti-imperialist defense are indispensable in the Global South.',
        effects: {
          guevarism: 3,
          'prachanda-path': 3,
          'maoism-third-worldism': 3,
          'ml-mzt': 2,
          'legacy-ml': 2,
          'marxism-leninism': 2,
          'left-accelerationism': -2,
          'guild-socialism': -2,
        },
      },
      {
        label:
          'Strong, independent national self-defense (including a standing people’s military) is mandatory to deter imperialist intervention.',
        effects: {
          juche: 4,
          titoism: 2,
          eurocommunism: -3,
          'camatte-invariance': -2,
        },
      },
      {
        label:
          'Keep arms strictly subordinated to accountable community assemblies and democratic norms—avoid both terror and passive reliance on the capitalist state.',
        effects: {
          neozapatismo: 3,
          platformism: 3,
          synthesism: 3,
          'anarcho-collectivism': 2,
          eurocommunism: 1,
          juche: -2,
        },
      },
      {
        label:
          'Immediate, decentralized direct attack and sabotage against industrial infrastructure—no standing armies or electoral compromises.',
        effects: {
          'insurrectionary-anarchism': 4,
          'anarcho-nihilism': 4,
          'camatte-invariance': 2,
          'anarcho-primitivism': 2,
          eurocommunism: -3,
          juche: -3,
        },
      },
    ],
  },
  {
    id: 'gen-theory-purity',
    group: 'general',
    topic: 'Theory & Pluralism',
    prompt: 'How should socialists treat revolutionary doctrine: enforce a single orthodoxy, refine theory in practice, or embrace pluralism?',
    options: [
      {
        label:
          'Enforce a single democratically centralized party line anchored in the codified lessons of 20th-century socialist revolutions, defending them against ideological revisionism.',
        effects: {
          arml: 1,
          leninism: 1,
          'marxism-leninism': 2,
          'legacy-ml': 3,
          'arml-hoxhaism': 3,
          'mlmpm-gonzaloism': 3,
          'arml-stalinism': 2,
          mlm: 2,
          'anarchism-wo-adj': -3,
          'democratic-socialism': -2,
        },
      },
      {
        label:
          'Core revolutionary principles matter, but theory must stay open to debate, revision in light of evidence, and learning from actual struggles.',
        effects: {
          'ml-pragmatic': 1,
          'left-communism': 1,
          'council-communism': 1,
          'classical-marxism': 1,
          'democratic-socialism': 1,
          'battaglia-damenism': 2,
          'council-dualist': 2,
          luxemburgism: 2,
          leninism: 2,
          autonomism: 2,
          'eco-socialism': 2,
          'mlmpm-sisonite': 2,
          communization: 1,
          'tiqqun-ic': 1,
          'communization-tc-endnotes': 1,
          'communization-dauve': 1,
          'mlm-dengism': 2,
        },
      },
      {
        label:
          'Pluralism is a strength—different communities and leftists should experiment freely without enforcing ideological orthodoxy.',
        effects: {
          'anarchism-wo-adj': 3,
          'democratic-socialism': 3,
          'social-democracy': 2,
          'market-socialism': 2,
          mutualism: 2,
          egoism: 1,
          'post-left-anarchism': 1,
          'arml-hoxhaism': -3,
          'programma-bordigism': -3,
          'mlmpm-gonzaloism': -3,
        },
      },
      {
        label:
          'Treat the foundational critique of capital as an invariant communist program, rejecting both modernist "updating" and 20th-century vanguard "new stages" or state-party orthodoxy.',
        effects: {
          'programma-bordigism': 3,
          'left-communism': 3,
          'classical-marxism': 3,
          'orthodox-marxism': 1,
          'left-accelerationism': -2,
          'arml-stalinism': -2,
          'mlmpm-gonzaloism': -2,
        },
      },
      {
        label:
          'Synthesize bold contemporary theory—technology, ecology, municipalism, or industrial unionism—rather than guarding 20th-century orthodoxy.',
        effects: {
          'left-accelerationism': 3,
          'bookchin-communalism': 2,
          'democratic-confederalism': 2,
          'guild-socialism': 2,
          'de-leonism': 2,
          'prachanda-path': 1,
          'left-communism': -2,
        },
      },
      {
        label:
          'Reject both bureaucratic centralism and endless sect splits—unite around permanent revolution, transitional demands, and international workers’ democracy.',
        effects: {
          trotskyism: 4,
          'orthodox-trotskyism': 1,
          'heterodox-trotskyism': 1,
          shachtmanism: 1,
          cliffism: 1,
          'arml-stalinism': -2,
          'arml-hoxhaism': -2,
        },
      },
      {
        label:
          'Favor broad anti-authoritarian solidarity—federated communes, self-managed workplaces, and bottom-up democracy over any centralized state.',
        effects: {
          'libertarian-socialism': 4,
          'arml-stalinism': -2,
          'arml-hoxhaism': -2,
          'marxism-leninism': -2,
        },
      },
    ],
  },
  {
    id: 'gen-ussr-verdict',
    group: 'general',
    topic: 'Legacy of the USSR',
    prompt: 'How do you broadly characterize the Soviet Union during and after Stalin?',
    options: [
      {
        label:
          'A genuine socialist state defending planned industrialization and socialist construction against imperialism and internal sabotage.',
        effects: {
          'marxism-leninism': 1,
          arml: 1,
          'ml-pragmatic': 1,
          'arml-stalinism': 3,
          'arml-hoxhaism': 3,
          'ml-khrushchevite': 2,
          'ml-mzt': 2,
          juche: 2,
          guevarism: 2,
          'orthodox-trotskyism': -3,
          'heterodox-trotskyism': -3,
          shachtmanism: -3,
          cliffism: -3,
          'anarcho-collectivism': -3,
          platformism: -3,
          synthesism: -3,
          'insurrectionary-anarchism': -3,
          'anarcho-nihilism': -3,
          'anarcho-primitivism': -3,
        },
      },
      {
        label:
          'A degenerated workers’ state—its nationalized, planned economy was worth defending, but its entrenched bureaucracy had to be overthrown politically.',
        effects: {
          trotskyism: 1,
          'orthodox-trotskyism': 4,
          'heterodox-trotskyism': 1,
          shachtmanism: 1,
          cliffism: 1,
          leninism: 1,
          'arml-stalinism': -3,
          'arml-hoxhaism': -3,
          juche: -2,
        },
      },
      {
        label:
          'State capitalism or bureaucratic collectivism—a new exploiting ruling class replaced the bourgeoisie; workers needed a full social revolution.',
        effects: {
          trotskyism: 1,
          'council-communism': 1,
          'heterodox-trotskyism': 4,
          shachtmanism: 4,
          cliffism: 4,
          'council-dualist': 2,
          'council-unitarian': 2,
          'camatte-invariance': 2,
          'de-leonism': 1,
          'arml-stalinism': -3,
          'arml-hoxhaism': -3,
          'orthodox-trotskyism': -2,
          juche: -3,
        },
      },
      {
        label:
          'A cautionary authoritarian model—socialism must be built through pluralism, self-management, local autonomy, or stateless federation instead.',
        effects: {
          'marxism-leninism': 1,
          'democratic-socialism': 1,
          'libertarian-socialism': 1,
          'anarchism-wo-adj': 1,
          titoism: 3,
          eurocommunism: 3,
          'guild-socialism': 2,
          'bookchin-communalism': 3,
          'democratic-confederalism': 3,
          neozapatismo: 3,
          'anarcho-collectivism': 3,
          platformism: 3,
          synthesism: 3,
          'insurrectionary-anarchism': 3,
          'anarcho-nihilism': 3,
          'anarcho-primitivism': 3,
          mutualism: 2,
          'arml-stalinism': -3,
          'arml-hoxhaism': -3,
          juche: -3,
        },
      },
    ],
  },
  {
    id: 'gen-vanguard-vs-autonomy',
    group: 'general',
    topic: 'Party Form vs. Autonomy',
    prompt: 'What organizational form best carries revolutionary politics?',
    options: [
      {
        label:
          'A disciplined revolutionary party (democratic centralist or organic centralist) uniting theory and action to contest and smash bourgeois power.',
        effects: {
          'marxism-leninism': 1,
          arml: 1,
          mlm: 1,
          'left-communism': 1,
          'classical-marxism': 1,
          'orthodox-trotskyism': 3,
          'heterodox-trotskyism': 3,
          shachtmanism: 3,
          cliffism: 3,
          trotskyism: 3,
          guevarism: 3,
          juche: 3,
          'ml-mzt': 3,
          'maoism-third-worldism': 2,
          'prachanda-path': 2,
          'de-leonism': 2,
          leninism: 3,
          'arml-stalinism': 2,
          'arml-hoxhaism': 2,
          'programma-bordigism': 3,
          'battaglia-damenism': 2,
          'council-unitarian': -3,
          'insurrectionary-anarchism': -3,
          'anarcho-nihilism': -3,
          'anarcho-primitivism': -3,
          neozapatismo: -2,
          'camatte-invariance': -3,
        },
      },
      {
        label:
          'Workers’ councils and self-organized factory committees as the primary organ of struggle (with or without small non-vanguardist propaganda groups).',
        effects: {
          'left-communism': 1,
          'classical-marxism': 1,
          'council-communism': 4,
          'council-unitarian': 4,
          'council-dualist': 4,
          situationism: 3,
          luxemburgism: 2,
          autonomism: 2,
          'battaglia-damenism': 2,
          'arml-stalinism': -2,
          'arml-hoxhaism': -2,
          juche: -3,
          'mlmpm-gonzaloism': -2,
          'programma-bordigism': -1,
        },
      },
      {
        label:
          'A mass, open workers’ party paired with broad unions and democratic movements to build class power and contest state institutions.',
        effects: {
          'classical-marxism': 1,
          'orthodox-marxism': 3,
          'democratic-socialism': 3,
          'social-democracy': 3,
          eurocommunism: 3,
          'market-socialism': 2,
          'eco-socialism': 2,
          'ml-khrushchevite': 1,
          'insurrectionary-anarchism': -3,
          'anarcho-nihilism': -3,
          'anarcho-primitivism': -3,
          'programma-bordigism': -2,
          'council-unitarian': -2,
        },
      },
      {
        label:
          'Tightly coordinated revolutionary industrial unions, platforms, or federated organizations acting outside the state.',
        effects: {
          'libertarian-socialism': 1,
          'anarchism-wo-adj': 1,
          platformism: 4,
          synthesism: 4,
          'anarcho-collectivism': 3,
          'anarcho-syndicalism': 3,
          'de-leonism': 1,
          'insurrectionary-anarchism': -2,
          'anarcho-nihilism': -2,
          juche: -3,
          'orthodox-trotskyism': -2,
        },
      },
      {
        label:
          'Decentralized municipal assemblies, autonomous Indigenous/community councils, or self-governing worker guilds.',
        effects: {
          'democratic-socialism': 1,
          'libertarian-socialism': 1,
          'bookchin-communalism': 4,
          'democratic-confederalism': 4,
          neozapatismo: 4,
          'guild-socialism': 3,
          titoism: 2,
          eurocommunism: 1,
          'eco-socialism': 2,
          mutualism: 2,
          juche: -3,
          'arml-hoxhaism': -3,
        },
      },
      {
        label:
          'Informal affinity groups, exit from institutional politics, and direct autonomous disruption rather than permanent mass organizations.',
        effects: {
          'left-communism': 1,
          'anarchism-wo-adj': 1,
          'insurrectionary-anarchism': 4,
          'anarcho-nihilism': 4,
          'anarcho-primitivism': 3,
          'camatte-invariance': 3,
          communization: 2,
          'tiqqun-ic': 2,
          'communization-tc-endnotes': 2,
          'communization-dauve': 2,
          egoism: 2,
          'post-left-anarchism': 2,
          platformism: -3,
          synthesism: -3,
          'guild-socialism': -3,
          eurocommunism: -3,
          'orthodox-trotskyism': -3,
        },
      },
    ],
  },
  {
    id: 'gen-global-south-core',
    group: 'general',
    topic: 'Global Revolution & Imperialism',
    prompt: 'Where is the decisive front of anti-capitalist revolution in the modern world?',
    options: [
      {
        label:
          'In the exploited Global South / Third World—First World workers benefit heavily from imperialist super-profits and are largely bought off.',
        effects: {
          mlm: 1,
          'maoism-third-worldism': 4,
          guevarism: 2,
          'ml-mzt': 2,
          'prachanda-path': 1,
          neozapatismo: 2,
          'orthodox-trotskyism': -2,
          'heterodox-trotskyism': -2,
          shachtmanism: -2,
          cliffism: -2,
          eurocommunism: -3,
          'guild-socialism': -2,
        },
      },
      {
        label:
          'Equally in the international working class—only linked proletarian revolutions across both core and periphery can defeat global capital.',
        effects: {
          trotskyism: 1,
          'anarchism-wo-adj': 1,
          'orthodox-trotskyism': 3,
          'heterodox-trotskyism': 3,
          shachtmanism: 3,
          cliffism: 3,
          'de-leonism': 2,
          'anarcho-collectivism': 2,
          platformism: 2,
          synthesism: 2,
          'maoism-third-worldism': -3,
          juche: -2,
        },
      },
      {
        label:
          'National sovereignty, self-reliance, and non-aligned development against superpower hegemony.',
        effects: {
          'marxism-leninism': 1,
          juche: 4,
          titoism: 3,
          'ml-mzt': 2,
          guevarism: 2,
          'orthodox-trotskyism': -2,
          'heterodox-trotskyism': -2,
          shachtmanism: -2,
          cliffism: -2,
          'insurrectionary-anarchism': -3,
          'anarcho-nihilism': -3,
        },
      },
      {
        label:
          'Localized democratic struggles in mature economies—building constitutional alliances, municipal assemblies, or worker guilds where we live.',
        effects: {
          'democratic-socialism': 1,
          'libertarian-socialism': 1,
          eurocommunism: 4,
          'guild-socialism': 3,
          'bookchin-communalism': 2,
          'democratic-confederalism': 2,
          mutualism: 2,
          'eco-socialism': 1,
          'maoism-third-worldism': -3,
          juche: -3,
          'insurrectionary-anarchism': -2,
          'anarcho-nihilism': -2,
        },
      },
    ],
  },
  {
    id: 'gen-industrial-civ',
    group: 'general',
    topic: 'Technology, Growth & Civilization (After Victory)',
    prompt: 'After the victory of socialism (once capitalist imperatives are overcome), how should society relate to industrial civilization and economic growth?',
    options: [
      {
        label:
          'Expand industrial production under social/worker planning to eliminate scarcity and shorten the working day.',
        effects: {
          'marxism-leninism': 1,
          trotskyism: 1,
          'democratic-socialism': 1,
          'anarchism-wo-adj': 1,
          'orthodox-trotskyism': 2,
          'heterodox-trotskyism': 2,
          shachtmanism: 2,
          cliffism: 2,
          'de-leonism': 3,
          titoism: 2,
          juche: 2,
          'guild-socialism': 2,
          'anarcho-collectivism': 2,
          platformism: 2,
          synthesism: 2,
          'anarcho-primitivism': -4,
          'camatte-invariance': -4,
        },
      },
      {
        label:
          'Radically re-orient production around ecological limits, degrowth, social ecology, and decentralized sustainable communities.',
        effects: {
          'democratic-socialism': 1,
          'libertarian-socialism': 1,
          'anarchism-wo-adj': 1,
          'bookchin-communalism': 4,
          'democratic-confederalism': 4,
          'eco-socialism': 4,
          neozapatismo: 3,
          mutualism: 2,
          'anarcho-primitivism': 2,
          'camatte-invariance': 1,
          juche: -2,
        },
      },
      {
        label:
          'Break with industrial civilization itself—large-scale technology, domestication, and complex urbanism inevitably reproduce domination.',
        effects: {
          'anarchism-wo-adj': 1,
          'anarcho-primitivism': 4,
          'camatte-invariance': 4,
          'insurrectionary-anarchism': 2,
          'anarcho-nihilism': 2,
          'de-leonism': -4,
          'guild-socialism': -3,
          titoism: -3,
          eurocommunism: -3,
          juche: -3,
          'orthodox-trotskyism': -3,
        },
      },
    ],
  },
  {
    id: 'gen-postcap-exchange',
    group: 'general',
    topic: 'Distribution: Lower vs. Higher Phase',
    prompt: 'How should everyday goods be distributed in the lower phase of communism (LPC, right after capitalism) versus the higher phase (HPC, full communism)?',
    options: [
      {
        label:
          'Use decentralized worker self-management, cooperative markets, mutual credit, or industry guilds to coordinate goods—even long term.',
        effects: {
          'democratic-socialism': 1,
          titoism: 4,
          'guild-socialism': 4,
          mutualism: 4,
          'market-socialism': 3,
          eurocommunism: 1,
          'anarcho-collectivism': 1,
          'insurrectionary-anarchism': -3,
          'anarcho-nihilism': -3,
          'anarcho-primitivism': -3,
          communization: -3,
          'tiqqun-ic': -3,
          'communization-tc-endnotes': -3,
          'communization-dauve': -3,
        },
      },
      {
        label:
          'LPC: remunerate workers directly by labor contribution (e.g., labor notes) within federated collectives rather than markets; HPC: move toward distribution by need.',
        effects: {
          'anarcho-collectivism': 4,
          'de-leonism': 3,
          'council-communism': 2,
          'council-dualist': 2,
          'classical-marxism': 2,
          'orthodox-marxism': 2,
          mutualism: 1,
          'anarcho-primitivism': -3,
        },
      },
      {
        label:
          'LPC: centralized democratic planning with rationed goods, wages or incentives, and state coordination; HPC: free access only after scarcity and encirclement end.',
        effects: {
          'marxism-leninism': 1,
          arml: 1,
          mlm: 1,
          leninism: 1,
          guevarism: 3,
          'ml-mzt': 3,
          'prachanda-path': 2,
          'maoism-third-worldism': 2,
          juche: 2,
          trotskyism: 2,
          'orthodox-trotskyism': 2,
          'heterodox-trotskyism': 1,
          shachtmanism: 1,
          cliffism: 1,
          'arml-stalinism': 2,
          'arml-hoxhaism': 2,
          mutualism: -3,
          titoism: -2,
        },
      },
      {
        label:
          'Reject any prolonged LPC/HPC split—immediately abolish money, wages, value, and labor accounting so distribution operates by free access from the start.',
        effects: {
          'left-communism': 1,
          'anarchism-wo-adj': 1,
          communization: 4,
          'tiqqun-ic': 4,
          'communization-tc-endnotes': 4,
          'communization-dauve': 4,
          'anarcho-communism': 3,
          situationism: 2,
          'insurrectionary-anarchism': 3,
          'anarcho-nihilism': 3,
          'anarcho-primitivism': 3,
          'camatte-invariance': 3,
          'anarcho-collectivism': -3,
          titoism: -3,
          'guild-socialism': -2,
          mutualism: -3,
        },
      },
      {
        label:
          'Organize everyday distribution through autonomous community commons, regional sharing, and gift economies without centralized accounting or states.',
        effects: {
          'democratic-socialism': 1,
          neozapatismo: 3,
          'bookchin-communalism': 3,
          'democratic-confederalism': 3,
          platformism: 2,
          synthesism: 2,
          'eco-socialism': 2,
          'libertarian-socialism': 2,
          'arml-stalinism': -2,
          juche: -2,
        },
      },
    ],
  },
  {
    id: 'gen-armed-electoral',
    group: 'general',
    topic: 'Elections vs. Armed Struggle',
    prompt: 'What is the proper relationship between electoral politics and direct/armed struggle?',
    options: [
      {
        label:
          'Armed struggle—guerrilla focos or Protracted People’s War—is the decisive path in semi-colonial and oppressive regimes.',
        effects: {
          mlm: 1,
          guevarism: 4,
          'ml-mzt': 3,
          'maoism-third-worldism': 3,
          'prachanda-path': 3,
          neozapatismo: 2,
          eurocommunism: -4,
          'guild-socialism': -3,
          'de-leonism': -2,
        },
      },
      {
        label:
          'Pair electoral politics as a platform with mass unions, guilds, or democratic movements to transition peacefully where possible.',
        effects: {
          'democratic-socialism': 1,
          eurocommunism: 4,
          'guild-socialism': 4,
          'de-leonism': 3,
          'prachanda-path': 2,
          'bookchin-communalism': 2,
          'democratic-confederalism': 2,
          titoism: 1,
          'insurrectionary-anarchism': -4,
          'anarcho-nihilism': -4,
          'anarcho-primitivism': -4,
          'camatte-invariance': -3,
        },
      },
      {
        label:
          'Reject bourgeois elections—build dual power through workers’ councils, revolutionary unions, platforms, or mass strikes.',
        effects: {
          trotskyism: 1,
          'anarchism-wo-adj': 1,
          platformism: 4,
          synthesism: 4,
          'anarcho-collectivism': 3,
          'heterodox-trotskyism': 2,
          shachtmanism: 2,
          cliffism: 2,
          'orthodox-trotskyism': 1,
          'bookchin-communalism': 1,
          'democratic-confederalism': 1,
          eurocommunism: -3,
          'guild-socialism': -2,
        },
      },
      {
        label:
          'Reject both elections and formal armies—pursue immediate insurrection, sabotage, and autonomous rupture.',
        effects: {
          'anarchism-wo-adj': 1,
          'insurrectionary-anarchism': 4,
          'anarcho-nihilism': 4,
          'anarcho-primitivism': 3,
          'camatte-invariance': 3,
          neozapatismo: 1,
          eurocommunism: -4,
          'guild-socialism': -3,
          'de-leonism': -3,
          juche: -3,
        },
      },
    ],
  },
  {
    id: 'gen-umbrella-tendency',
    group: 'general',
    topic: 'Core Strategic Orientation',
    prompt: 'When forced to prioritize one broad strategic framework above narrower factional debates, which comes closest to your view?',
    options: [
      {
        label:
          'A disciplined single party guiding a planned socialist state, defending past revolutionary gains while resisting opportunist compromise.',
        effects: {
          'marxism-leninism': 4,
          arml: 4,
          'legacy-ml': 3,
          'ml-pragmatic': 3,
          'arml-stalinism': 2,
          'arml-hoxhaism': 2,
          'libertarian-socialism': -3,
          'council-communism': -3,
          trotskyism: -2,
        },
      },
      {
        label:
          'Staying anchored directly in 19th-century historical materialism and the critique of political economy before later 20th-century splits.',
        effects: {
          'classical-marxism': 4,
          'orthodox-marxism': 1,
          leninism: 1,
          'legacy-ml': -2,
          'ml-pragmatic': -2,
        },
      },
      {
        label:
          'Uninterrupted international revolution, transitional demands, and uncompromising opposition to both bureaucratic regimes and reformism.',
        effects: {
          trotskyism: 4,
          'orthodox-trotskyism': 2,
          'heterodox-trotskyism': 2,
          shachtmanism: 2,
          cliffism: 2,
          'classical-marxism': 1,
          'legacy-ml': -2,
          'ml-pragmatic': -2,
        },
      },
      {
        label:
          'Decentralized workers’ assemblies and recallable delegates as the sole legitimate engine of proletarian self-emancipation—above parties or parliaments.',
        effects: {
          'council-communism': 4,
          'left-communism': 2,
          'council-unitarian': 2,
          'council-dualist': 2,
          'libertarian-socialism': 1,
          'marxism-leninism': -3,
          arml: -3,
          'legacy-ml': -3,
        },
      },
      {
        label:
          'Strict independence from parliaments, popular fronts, and state bureaucracies—holding firm to an uncompromising anti-capitalist program or immediate abolition of value.',
        effects: {
          'left-communism': 4,
          'programma-bordigism': 2,
          'battaglia-damenism': 2,
          'council-communism': 1,
          communization: 1,
          'tiqqun-ic': 1,
          'communization-tc-endnotes': 1,
          'communization-dauve': 1,
          'marxism-leninism': -3,
          'ml-pragmatic': -3,
        },
      },
      {
        label:
          'Decentralized workplace and community self-management, direct democracy, and rejecting centralized authority of both capital and the state.',
        effects: {
          'libertarian-socialism': 4,
          'anarcho-communism': 2,
          'bookchin-communalism': 2,
          'democratic-confederalism': 2,
          neozapatismo: 2,
          'council-unitarian': 1,
          'marxism-leninism': -3,
          arml: -3,
          'legacy-ml': -3,
        },
      },
      {
        label:
          'Modernist post-work strategy using automation, tech, and planetary-scale coordination rather than retreating into localism or nostalgia.',
        effects: {
          'left-accelerationism': 4,
          autonomism: 1,
          'ml-pragmatic': 1,
          'anarcho-primitivism': -4,
          'camatte-invariance': -3,
          'legacy-ml': -1,
        },
      },
    ],
  },
  {
    id: 'gen-automation-folk-politics',
    group: 'general',
    topic: 'Automation & Planetary Scale (After Victory)',
    prompt: 'After the victory of socialism (or during the transition beyond capitalism), how should society handle rapid automation, AI, and planetary-scale complexity?',
    options: [
      {
        label:
          'Embrace and repurpose them—demand full automation, reduced working hours, universal basic income, and algorithmic planning to build a post-work society.',
        effects: {
          'left-accelerationism': 4,
          'ml-pragmatic': 2,
          'classical-marxism': 1,
          'anarcho-primitivism': -4,
          'camatte-invariance': -4,
          neozapatismo: -2,
        },
      },
      {
        label:
          'Put automation under democratic workers’ councils and decentralized self-management so producers control how technology is deployed.',
        effects: {
          leninism: 1,
          'council-communism': 3,
          'libertarian-socialism': 3,
          trotskyism: 2,
          'classical-marxism': 2,
          'left-accelerationism': 1,
          'anarcho-primitivism': -3,
        },
      },
      {
        label:
          'Subordinate technology to central socialist planning and party-led development serving working-class living standards.',
        effects: {
          leninism: 1,
          'marxism-leninism': 3,
          arml: 3,
          'legacy-ml': 3,
          'ml-pragmatic': 2,
          'libertarian-socialism': -2,
          'left-accelerationism': -1,
        },
      },
      {
        label:
          'Treat high-tech capitalist infrastructure skeptically—prioritize human-scale communities, refusal of work, or breaking with industrial civilization.',
        effects: {
          'anarcho-primitivism': 4,
          'camatte-invariance': 3,
          neozapatismo: 2,
          'left-accelerationism': -4,
          'ml-pragmatic': -3,
        },
      },
    ],
  },
];

/* RUNNING STATS:START (auto-generated by: npm run stats:update)
 * File: General (24 questions)
 * Peer avg: 15.1 touches | 45.7 range
 *
 * Tendency               FileQs FileAvg  File%  AllQs  AllAvg   All%  Flag
 * ------------------------------------------------------------------------------
 * anarcho-collectivism        9   +3.69  33.4%     24  +17.44  32.5%  UNDER
 * platformism                10   +3.87  32.9%     25  +11.37  37.5%  OK
 * synthesism                 10   +3.87  32.9%     24  +16.29  37.5%  OK
 * eurocommunism              10   -0.58  38.7%     29  +12.25  39.3%  OK
 * anarcho-nihilism           10   -1.22  45.2%     21   +5.11  45.9%  OK
 * insurrectionary-anarchism     10   -1.22  45.2%     21   +8.03  40.3%  OK
 * cliffism                   11   +3.45  30.2%     23  +14.45  34.6%  UNDER
 * heterodox-trotskyism       11   +3.45  30.2%     23  +14.61  47.2%  UNDER
 * shachtmanism               11   +3.45  30.2%     23  +14.45  34.6%  UNDER
 * titoism                    11   +3.64  30.1%     31  +17.64  35.2%  OK
 * anarcho-primitivism        11   -1.59  48.9%     21   +6.74  43.0%  OK
 * juche                      11   -4.29  41.3%     22   +2.36  39.0%  OK
 * orthodox-trotskyism        12   +1.68  32.5%     23   +3.03  42.8%  OK
 * camatte-invariance         12   +0.27  50.5%     26  +11.27  44.7%  OK
 * trotskyism                 13   +4.76  28.7%     25  +15.89  39.0%  OK
 * mutualism                  13   +3.65  31.5%     26  +13.90  39.2%  OK
 * maoism-third-worldism      13   +3.61  27.9%     22   +8.26  33.7%  OK
 * neozapatismo               13   +6.21  26.9%     23  +16.88  37.7%  OK
 * mlm-dengism                13   +0.71  41.9%     29   +9.41  41.9%  OK
 * left-accelerationism       13   +4.90  32.5%     26  +10.41  34.1%  OK
 * social-democracy           13   -0.19  42.2%     28   +2.23  44.3%  OK
 * prachanda-path             14   +6.39  20.6%     23  +11.35  29.4%  OK
 * luxemburgism               14   +4.79  23.6%     23  +13.62  36.2%  OK
 * guevarism                  14   +7.23  20.7%     26  +14.43  26.8%  OK
 * market-socialism           14   +3.78  29.1%     28  +18.28  38.4%  OK
 * ml-mzt                     14   +7.04  23.8%     24  +14.55  31.8%  OK
 * mlmpm-sisonite             14   +3.81  23.2%     24   +8.71  37.2%  OK
 * legacy-ml                  14   +0.99  38.6%     28  +11.62  36.5%  OK
 * anarcho-syndicalism        14   +3.99  32.0%     29  +12.99  37.4%  OK
 * orthodox-marxism           15   +3.24  35.8%     24   +8.15  42.5%  OK
 * ml-khrushchevite           15   +3.55  33.1%     31  +11.27  40.3%  OK
 * egoism                     15   +0.41  41.7%     26   +9.50  40.1%  OK
 * post-left-anarchism        15   +0.41  41.7%     26  +15.50  44.8%  OK
 * mlmpm-gonzaloism           15   +0.56  40.9%     25   -4.53  41.6%  OK
 * autonomism                 16   +5.06  25.2%     28  +16.32  31.1%  OK
 * mlm                        16   +4.29  23.8%     26  +13.57  32.7%  OK
 * bookchin-communalism       16   +6.77  28.0%     26  +16.44  35.8%  OK
 * democratic-confederalism     16   +6.77  28.0%     26  +19.10  33.9%  OK
 * battaglia-damenism         16   +5.00  31.8%     32  +14.17  39.6%  OK
 * de-leonism                 16   +5.35  27.4%     25  +12.35  33.0%  OK
 * anarcho-communism          16   +2.30  31.5%     30   +9.38  37.8%  OK
 * eco-socialism              17   +7.17  24.8%     32  +18.75  33.0%  OK
 * situationism               17   +6.94  21.8%     29  +20.49  33.1%  OK
 * left-communism             17   +1.15  51.4%     31  +13.48  47.7%  OK
 * guild-socialism            17   +3.42  34.6%     31  +16.58  35.4%  OK
 * communization              17   +1.69  42.0%     30  +10.24  47.1%  OVER
 * communization-dauve        17   +1.69  42.0%     26   +9.34  38.6%  OVER
 * communization-tc-endnotes     17   +1.69  42.0%     27  +10.34  38.6%  OVER
 * tiqqun-ic                  17   +1.69  42.0%     22   +4.43  41.3%  OVER
 * ml-pragmatic               18   +3.27  34.3%     33   +9.57  40.0%  UNDER
 * council-unitarian          18   +4.09  35.6%     34  +11.09  41.2%  OVER
 * programma-bordigism        18   -0.05  44.2%     34   -1.38  44.6%  OVER
 * anarchism-wo-adj           19   +6.79  31.2%     39  +32.20  37.5%  OK
 * leninism                   19   +7.37  28.1%     28  +12.20  33.6%  OK
 * arml                       20   +3.71  24.0%     35  +13.94  33.2%  UNDER
 * council-communism          20   +5.28  25.1%     35  +16.86  30.9%  OK
 * classical-marxism          20   +7.52  34.8%     28  +16.60  40.0%  OK
 * marxism-leninism           20   +4.59  31.0%     35  +20.42  35.0%  OK
 * council-dualist            20   +7.80  25.6%     36  +16.72  37.0%  OK
 * arml-stalinism             20   -0.92  41.1%     34   +6.13  42.6%  OVER
 * arml-hoxhaism              20   -0.76  38.4%     36   -2.06  42.0%  OVER
 * libertarian-socialism      21   +4.93  32.2%     36  +19.59  39.1%  OVER
 * democratic-socialism       21   +6.93  33.2%     36  +17.93  38.9%  OVER
 * RUNNING STATS:END */
