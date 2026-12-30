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
          'State capitalism—global military and economic competition forced the USSR to exploit workers like any capitalist firm, even without private stock markets.',
        effects: {
          cliffism: 4,
          'heterodox-trotskyism': 2,
          'orthodox-trotskyism': -4,
        },
      },
      {
        label:
          'Bureaucratic collectivism—neither socialist nor capitalist, but a new exploiting class society where the state-party bureaucracy collectively owns the surplus.',
        effects: {
          shachtmanism: 4,
          'heterodox-trotskyism': 2,
          'orthodox-trotskyism': -4,
        },
      },
      {
        label:
          'A new exploiting class system that workers had to overthrow—whether best labeled state capitalism or bureaucratic collectivism.',
        effects: {
          'heterodox-trotskyism': 4,
          cliffism: 1,
          shachtmanism: 1,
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
          cliffism: 2,
          shachtmanism: 2,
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
          cliffism: 2,
          shachtmanism: 2,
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
          'Deflected permanent revolution producing state capitalism—where workers cannot lead, nationalist bureaucracies accumulate capital under state control.',
        effects: {
          cliffism: 4,
          'heterodox-trotskyism': 2,
          'orthodox-trotskyism': -3,
        },
      },
      {
        label:
          'New bureaucratic-collectivist ruling classes—anti-capitalist in form, yet exploiting workers without democratic control.',
        effects: {
          shachtmanism: 4,
          'heterodox-trotskyism': 2,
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
          cliffism: 1,
          shachtmanism: 1,
          trotskyism: 2,
          'orthodox-trotskyism': -2,
        },
      },
    ],
  },
  {
    id: 'tr-heterodox-split',
    group: 'trotskyism',
    topic: 'Cold War & Party Model',
    prompt: 'Inside the anti-Stalinist "Third Camp" tradition, which strategic conclusion do you lean toward?',
    options: [
      {
        label:
          'Build a disciplined, Leninist-style revolutionary party focused on rank-and-file workplace struggle, viewing the USSR strictly through Marx’s law of value as state capitalism.',
        effects: {
          cliffism: 4,
          'heterodox-trotskyism': 2,
          shachtmanism: -2,
        },
      },
      {
        label:
          'Treat Stalinist bureaucracy as a non-capitalist exploiting class, prioritizing democratic-socialist civil liberties and independent labor coalitions over strict vanguard rigidity.',
        effects: {
          shachtmanism: 4,
          'heterodox-trotskyism': 2,
          cliffism: -2,
        },
      },
      {
        label:
          'Keep the anti-Stalinist break without committing exclusively to either theory of the USSR or one organizational template.',
        effects: {
          'heterodox-trotskyism': 4,
          trotskyism: 2,
        },
      },
      {
        label:
          'I reject the "Third Camp" framing altogether—defending collectivized property forms against imperialism takes priority over equating the USSR with the West.',
        effects: {
          'orthodox-trotskyism': 2,
          'heterodox-trotskyism': -2,
          cliffism: -1,
          shachtmanism: -1,
        },
      },
    ],
  },
];

/* RUNNING STATS:START (auto-generated by: npm run stats:update)
 * File: Trotskyism (6 questions)
 * Peer avg: 6.0 touches | 27.4 range
 *
 * Tendency               FileQs FileAvg  File%  AllQs  AllAvg   All%  Flag
 * ------------------------------------------------------------------------------
 * cliffism                    6   +3.92  31.1%     30  +11.75  35.9%  OK
 * shachtmanism                6   +3.92  31.1%     30  +11.64  37.1%  OK
 * trotskyism                  6   +7.63  34.7%     26  +16.14  37.9%  OK
 * orthodox-trotskyism         6   +0.85  44.3%     25   +4.11  41.8%  OVER
 * heterodox-trotskyism        6   +5.33  57.3%     30  +11.16  46.3%  OVER
 * RUNNING STATS:END */
