/**
 * Tendency Group Questions: Trotskyism & Fourth International
 */
export const TROTSKYISM_QUESTIONS = [
  {
    id: 'tr-ussr-nature',
    group: 'trotskyism',
    topic: 'Class Nature of the USSR',
    prompt: 'What was the class nature of the Soviet Union under Stalin and his successors?',
    options: [
      {
        label:
          'A degenerated workers’ state—nationalized property and planning remained socialist gains, even though a parasitic bureaucracy usurped political power.',
        effects: {
          'orthodox-trotskyism': 4,
          'heterodox-trotskyism': -4,
        },
      },
      {
        label:
          'State capitalism or bureaucratic collectivism—a new exploiting ruling class controlled the surplus, so workers had to overthrow the entire system.',
        effects: {
          'heterodox-trotskyism': 4,
          'orthodox-trotskyism': -4,
        },
      },
      {
        label:
          'Either label describes the same core problem: Stalinism betrayed October’s workers’ democracy and internationalism and had to be overturned from below.',
        effects: {
          trotskyism: 4,
          'orthodox-trotskyism': 1,
          'heterodox-trotskyism': 1,
        },
      },
    ],
  },
  {
    id: 'tr-defencism',
    group: 'trotskyism',
    topic: 'Critical Support & Defencism',
    prompt: 'During the Cold War, should revolutionaries have "critically defended" the USSR and Eastern Bloc against Western imperialism?',
    options: [
      {
        label:
          'Yes—unconditional defense of the remaining collectivized property forms against imperialist restoration, while fighting the bureaucracy inside.',
        effects: {
          'orthodox-trotskyism': 4,
          'heterodox-trotskyism': -3,
        },
      },
      {
        label:
          'No—"Neither Washington nor Moscow, but international socialism." Both blocs were imperialist ruling systems exploiting workers.',
        effects: {
          'heterodox-trotskyism': 4,
          'orthodox-trotskyism': -4,
        },
      },
      {
        label:
          'Oppose Western imperialism unconditionally while offering zero political trust to Stalinist regimes—focus on independent working-class internationalism.',
        effects: {
          trotskyism: 4,
          'orthodox-trotskyism': 1,
          'heterodox-trotskyism': 1,
        },
      },
    ],
  },
  {
    id: 'tr-political-vs-social',
    group: 'trotskyism',
    topic: 'Strategy Against Bureaucracy',
    prompt: 'What kind of revolution was required in Stalinist states like the USSR or Maoist China?',
    options: [
      {
        label:
          'A political revolution to restore workers’ democracy and soviets without touching nationalized, planned property relations.',
        effects: {
          'orthodox-trotskyism': 4,
          'heterodox-trotskyism': -3,
        },
      },
      {
        label:
          'A full social revolution because the ruling bureaucracy constituted a distinct class whose control over the state and economy had to be smashed.',
        effects: {
          'heterodox-trotskyism': 4,
          'orthodox-trotskyism': -3,
        },
      },
      {
        label:
          'An independent workers’ uprising restoring soviet democracy, free unions, and internationalism—regardless of whether one labels it "political" or "social."',
        effects: {
          trotskyism: 4,
          'orthodox-trotskyism': 1,
          'heterodox-trotskyism': 1,
        },
      },
    ],
  },
  {
    id: 'tr-deformed-states',
    group: 'trotskyism',
    topic: 'Post-War Revolutions',
    prompt: 'How do you analyze regimes like post-1949 China, Cuba, or Eastern Europe that emerged without independent working-class soviet revolutions?',
    options: [
      {
        label:
          'Deformed workers’ states—still based on non-capitalist property forms despite lacking proletarian democracy from the outset.',
        effects: {
          'orthodox-trotskyism': 4,
          'heterodox-trotskyism': -3,
        },
      },
      {
        label:
          'Deflected permanent revolution or state-capitalist nationalism—guerrilla armies and bureaucracies cannot substitute for the self-emancipation of the working class.',
        effects: {
          'heterodox-trotskyism': 4,
          'orthodox-trotskyism': -3,
        },
      },
      {
        label:
          'They struck real blows against imperialism yet lacked genuine workers’ democracy—I focus on permanent revolution today rather than debating past labels.',
        effects: {
          trotskyism: 4,
          'orthodox-trotskyism': 1,
          'heterodox-trotskyism': 1,
        },
      },
    ],
  },
  {
    id: 'tr-general-core',
    group: 'trotskyism',
    topic: 'Trotskyist Core vs. Split',
    prompt: 'What matters most to your alignment with Trotskyism?',
    options: [
      {
        label:
          'The broad core: permanent revolution, internationalism, transitional demands, and opposing Stalinist bureaucracy—I am agnostic on the exact USSR class label.',
        effects: {
          trotskyism: 4,
          'orthodox-trotskyism': 1,
          'heterodox-trotskyism': 1,
        },
      },
      {
        label:
          'Specifically defending Trotsky’s degenerated workers’ state thesis and political-revolution framework.',
        effects: {
          'orthodox-trotskyism': 4,
          trotskyism: 2,
          'heterodox-trotskyism': -2,
        },
      },
      {
        label:
          'Specifically breaking with the degenerated workers’ state thesis toward state capitalism or bureaucratic collectivism.',
        effects: {
          'heterodox-trotskyism': 4,
          trotskyism: 2,
          'orthodox-trotskyism': -2,
        },
      },
    ],
  },
];

/* RUNNING STATS:START (auto-generated by: npm run stats:update)
 * File: Trotskyism (5 questions)
 * Peer avg: 5.0 touches | 30.3 range
 *
 * Tendency               FileQs FileAvg  File%  AllQs  AllAvg   All%  Flag
 * ------------------------------------------------------------------------------
 * trotskyism                  5   +8.00  40.0%     24  +16.09  40.1%  OK
 * heterodox-trotskyism        5   +3.33  52.4%     22  +11.45  44.6%  OK
 * orthodox-trotskyism         5   +3.00  52.8%     23   +5.68  45.2%  OK
 * RUNNING STATS:END */
