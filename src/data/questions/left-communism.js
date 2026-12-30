/**
 * Tendency Group Questions: Left Communism
 */
export const LEFT_COMMUNISM_QUESTIONS = [
  {
    id: 'lc-party-need',
    group: 'left-communism',
    topic: 'The Political Party',
    prompt: 'Do workers need a distinct political organization/party separate from workers’ councils?',
    options: [
      {
        label:
          'Yes—a disciplined, invariant vanguard party is indispensable to lead the class through revolution; councils alone cannot guarantee communism.',
        effects: {
          'programma-bordigism': 4,
          'council-unitarian': -4,
          'council-dualist': -2,
        },
      },
      {
        label:
          'Yes—an active revolutionary party that intervenes in struggles alongside workers’ councils, while rejecting doctrinal invariance and party substitutionism over the class.',
        effects: {
          'battaglia-damenism': 4,
          'programma-bordigism': -1,
          'council-dualist': -1,
          'council-unitarian': -3,
        },
      },
      {
        label:
          'No party in the Leninist sense—only small, non-hierarchical political groups for theory, debate, and propaganda alongside autonomous councils.',
        effects: {
          'council-dualist': 4,
          'council-unitarian': -1,
          'programma-bordigism': -3,
          'battaglia-damenism': -2,
        },
      },
      {
        label:
          'No separate political organization at all—the division between party and economic council reproduces bourgeois separation and hierarchy.',
        effects: {
          'council-unitarian': 4,
          'council-dualist': -2,
          'programma-bordigism': -4,
          'battaglia-damenism': -4,
          'council-communism': 2,
          'left-communism': 1,
        },
      },
      {
        label:
          'Both the party form and traditional workers’ councils belong to an older industrial phase of capital; we need to break out of civilization and formal organization.',
        effects: {
          'camatte-invariance': 4,
          'left-communism': 1,
          'programma-bordigism': -4,
          'battaglia-damenism': -3,
        },
      },
    ],
  },
  {
    id: 'lc-organic-centralism',
    group: 'left-communism',
    topic: 'Party Internal Regime',
    prompt: 'Within a revolutionary organization, how should decisions be made?',
    options: [
      {
        label:
          'Organic centralism: reject formal voting and democratic factions; unity flows organically from adherence to the invariant Marxist program.',
        effects: {
          'programma-bordigism': 4,
          'battaglia-damenism': -3,
          'council-unitarian': -3,
          'council-dualist': -2,
        },
      },
      {
        label:
          'Active internal debate, democratic accountability, and open intervention in struggles—the party must not substitute itself for the class.',
        effects: {
          'battaglia-damenism': 4,
          'programma-bordigism': -2,
          'council-dualist': 2,
        },
      },
      {
        label:
          'Total bottom-up council democracy with instantly recallable delegates and zero party command.',
        effects: {
          'council-unitarian': 4,
          'council-dualist': 3,
          'programma-bordigism': -3,
          'council-communism': 3,
          'left-communism': 1,
        },
      },
      {
        label:
          'Reject formal party internal regimes altogether—the political "racket" reproduces capital’s domination regardless of voting or organic centralism.',
        effects: {
          'camatte-invariance': 4,
          'left-communism': 1,
          'programma-bordigism': -4,
          'battaglia-damenism': -3,
        },
      },
    ],
  },
  {
    id: 'lc-democratic-principle',
    group: 'left-communism',
    topic: 'Democracy & Majority Rule',
    prompt: 'Should revolutionaries defend formal "proletarian democracy" inside a workers’ state or organization, or treat the democratic principle itself as a bourgeois illusion?',
    options: [
      {
        label:
          'Treat the democratic principle as a bourgeois myth. The Communist Party acts through programmatic continuity and organic centralism, not counting votes.',
        effects: {
          'programma-bordigism': 4,
          'battaglia-damenism': -2,
          'council-dualist': -2,
        },
      },
      {
        label:
          'Workers’ democracy—recallable council delegates, open debate, and accountability inside the movement—is vital to prevent party substitutionism.',
        effects: {
          'battaglia-damenism': 4,
          'council-dualist': 3,
          'council-unitarian': 2,
          'programma-bordigism': -2,
          'council-communism': 2,
          'left-communism': 2,
        },
      },
      {
        label:
          'Both formal party voting and council management belong to capital’s political community; emancipation requires leaving representation altogether.',
        effects: {
          'camatte-invariance': 4,
          'left-communism': 1,
          'programma-bordigism': -3,
          'battaglia-damenism': -2,
        },
      },
    ],
  },
  {
    id: 'lc-activism',
    group: 'left-communism',
    topic: 'Activism & Struggle',
    prompt: 'In non-revolutionary periods, how should left communists relate to immediate day-to-day worker struggles?',
    options: [
      {
        label:
          'Preserve theoretical clarity and avoid "activist" illusions; wait for objective economic crises rather than chasing every minor protest.',
        effects: {
          'programma-bordigism': 4,
          'battaglia-damenism': -3,
        },
      },
      {
        label:
          'Intervene actively in strikes, rank-and-file struggles, and agitational work—waiting passively isolates communists from the proletariat.',
        effects: {
          'battaglia-damenism': 4,
          'council-unitarian': 2,
          'council-dualist': 2,
          'programma-bordigism': -2,
          'council-communism': 2,
          'left-communism': 1,
        },
      },
      {
        label:
          'Step outside traditional union/workplace activism and seek new forms of community and human exodus from capital’s domestication.',
        effects: {
          'camatte-invariance': 4,
          'left-communism': 1,
          'programma-bordigism': -3,
          'battaglia-damenism': -3,
        },
      },
    ],
  },
  {
    id: 'lc-camatte-civ',
    group: 'left-communism',
    topic: 'Civilization & Domestication',
    prompt: 'Has modern capital "domesticated" humanity into a totalizing material community that renders traditional Marxist parties obsolete?',
    options: [
      {
        label:
          'Yes—capital has escaped human control; liberation requires abandoning both the party form and industrial civilization itself.',
        effects: {
          'camatte-invariance': 4,
          'programma-bordigism': -4,
          'battaglia-damenism': -3,
          'council-dualist': -2,
          'council-unitarian': -1,
        },
      },
      {
        label:
          'No—class struggle within industrial production remains the decisive engine of revolution; leaving the working class behind abandons Marxism.',
        effects: {
          'programma-bordigism': 3,
          'battaglia-damenism': 3,
          'council-unitarian': 2,
          'council-dualist': 2,
          'camatte-invariance': -4,
        },
      },
    ],
  },
  {
    id: 'lc-council-broad',
    group: 'left-communism',
    topic: 'Councilism vs. Italian Left',
    prompt: 'Broadly speaking, do you emphasize workers’ councils as the decisive revolutionary organ above all party-form debates?',
    options: [
      {
        label:
          'Yes—general council communism captures my politics best; I care more about council self-emancipation than splitting over unitarian vs. dualist labels.',
        effects: {
          'council-communism': 4,
          'council-unitarian': 2,
          'council-dualist': 2,
          'programma-bordigism': -3,
          'battaglia-damenism': -1,
        },
      },
      {
        label:
          'No—the Italian Left emphasis on the revolutionary party and programmatic clarity remains essential.',
        effects: {
          'programma-bordigism': 3,
          'battaglia-damenism': 3,
          'council-communism': -3,
          'council-unitarian': -3,
          'council-dualist': -1,
        },
      },
    ],
  },
  {
    id: 'lc-umbrella',
    group: 'left-communism',
    topic: 'Communist Left Broadly',
    prompt: 'Do you identify broadly with the Communist Left (anti-Stalinism, anti-parliamentarism, anti-frontism) across Italian, German-Dutch, and communization currents?',
    options: [
      {
        label:
          'Yes—the shared break with social democracy, Stalinism, and bourgeois fronts matters more to me than choosing between the Italian Left, council communism, or communization.',
        effects: {
          'left-communism': 4,
          'council-communism': 1,
          'programma-bordigism': 1,
          'battaglia-damenism': 1,
        },
      },
      {
        label:
          'No—the strategic differences between the Italian Left, Council Communism, and communization are fundamental.',
        effects: {
          'programma-bordigism': 2,
          'battaglia-damenism': 2,
          'council-unitarian': 2,
          'council-dualist': 2,
          'camatte-invariance': 2,
          'left-communism': -2,
        },
      },
    ],
  },
];

/* RUNNING STATS:START (auto-generated by: npm run stats:update)
 * File: Left Communism (7 questions)
 * Peer avg: 6.4 touches | 27.9 range
 *
 * Tendency               FileQs FileAvg  File%  AllQs  AllAvg   All%  Flag
 * ------------------------------------------------------------------------------
 * left-communism              5   +3.57  50.6%     31  +13.35  47.5%  UNDER
 * council-communism           6   +3.48  38.1%     35  +16.96  31.0%  UNDER
 * camatte-invariance          6   +5.47  36.4%     32  +12.87  40.2%  OK
 * council-dualist             7   +3.05  44.6%     36  +17.02  37.3%  OK
 * council-unitarian           7   +1.78  44.1%     35  +10.91  40.4%  OK
 * battaglia-damenism          7   +0.33  40.8%     33  +15.73  39.3%  OVER
 * programma-bordigism         7   -2.52  41.1%     34   -1.40  44.6%  OVER
 * RUNNING STATS:END */
