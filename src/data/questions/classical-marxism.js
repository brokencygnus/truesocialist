/**
 * Tendency Group Questions: Classical & Revolutionary Marxism
 */
export const CLASSICAL_MARXISM_QUESTIONS = [
  {
    id: 'cl-vanguard-spontaneity',
    group: 'classical-marxism',
    topic: 'Vanguard vs. Spontaneity',
    prompt: 'How do revolutionary consciousness and organization emerge in the working class?',
    options: [
      {
        label:
          'A disciplined vanguard party must bring revolutionary clarity, coordinate strategy, and lead the decisive seizure of power.',
        effects: {
          leninism: 4,
          luxemburgism: -2,
          'orthodox-marxism': -1,
        },
      },
      {
        label:
          'Through the living dialectic of the mass strike and spontaneous struggle—over-centralized parties stifle the creativity of the class.',
        effects: {
          luxemburgism: 4,
          leninism: -2,
        },
      },
      {
        label:
          'Through patient education, trade unions, and building a mass independent workers’ party until capitalism’s contradictions ripen.',
        effects: {
          'orthodox-marxism': 4,
          leninism: -2,
          luxemburgism: -1,
          'classical-marxism': 2,
        },
      },
      {
        label:
          'Through an electoral Marxist party paired with revolutionary industrial unions built to lock out bosses and govern production directly.',
        effects: {
          'de-leonism': 4,
          'classical-marxism': 2,
          'orthodox-marxism': 1,
          leninism: -2,
        },
      },
    ],
  },
  {
    id: 'cl-bolshevik-1918',
    group: 'classical-marxism',
    topic: 'Freedom & the Revolution',
    prompt: 'When the revolution is under siege, should it restrict press freedom, opposition socialist parties, and dissent?',
    options: [
      {
        label:
          'If survival demands it, emergency restrictions and suppressing counter-revolutionary factions are justified during civil war.',
        effects: {
          leninism: 4,
          luxemburgism: -3,
          'orthodox-marxism': -3,
        },
      },
      {
        label:
          'Never as a permanent norm—"freedom is always and exclusively freedom for the one who thinks differently," or democracy dies.',
        effects: {
          luxemburgism: 4,
          'orthodox-marxism': 2,
          leninism: -2,
        },
      },
      {
        label:
          'A socialist revolution without broad democratic legitimacy and majority consent risks degenerating into terror.',
        effects: {
          'orthodox-marxism': 4,
          luxemburgism: 2,
          leninism: -3,
          'classical-marxism': 2,
        },
      },
      {
        label:
          'A peaceful ballot-backed transition anchored in mass industrial unions makes siege terror unnecessary because organized workers already hold the economy.',
        effects: {
          'de-leonism': 4,
          'classical-marxism': 1,
          leninism: -3,
        },
      },
    ],
  },
  {
    id: 'cl-1914',
    group: 'classical-marxism',
    topic: 'Imperialist War & Reformism',
    prompt: 'How do you judge the Second International (Kautsky’s center) after World War I broke out in 1914?',
    options: [
      {
        label:
          'A decisive betrayal—revolutionary Marxists had to break cleanly and build a new Communist International.',
        effects: {
          leninism: 4,
          luxemburgism: 3,
          'orthodox-marxism': -3,
        },
      },
      {
        label:
          'A tragic collapse of strategy, yet the classical pre-1914 orthodox Marxist method itself remains more sound than Bolshevism.',
        effects: {
          'orthodox-marxism': 4,
          leninism: -2,
          'classical-marxism': 2,
        },
      },
      {
        label:
          'Proof that reformist parties and craft unions fail—workers need a principled Marxist ballot party backed by revolutionary industrial unions.',
        effects: {
          'de-leonism': 4,
          'classical-marxism': 2,
          'orthodox-marxism': -2,
        },
      },
    ],
  },
  {
    id: 'cl-imperialism-nat',
    group: 'classical-marxism',
    topic: 'Self-Determination',
    prompt: 'Should revolutionary socialists endorse the right of nations to self-determination?',
    options: [
      {
        label:
          'Yes—as a democratic tactic against imperialist oppression and to win trust across borders.',
        effects: {
          leninism: 4,
          'orthodox-marxism': 2,
          luxemburgism: -3,
        },
      },
      {
        label:
          'No—in the era of mature imperialism, advocating new nation-states divides the proletariat and strengthens the bourgeoisie.',
        effects: {
          luxemburgism: 4,
          leninism: -2,
          'classical-marxism': 1,
        },
      },
      {
        label:
          'Focus less on carving up bourgeois nation-states and more on uniting workers globally into industrial republics of labor.',
        effects: {
          'de-leonism': 4,
          'classical-marxism': 2,
          leninism: -1,
        },
      },
    ],
  },
  {
    id: 'cl-de-leon-industrial',
    group: 'classical-marxism',
    topic: 'Industrial Unionism & Elections',
    prompt: 'Should socialists combine an electoral Marxist party with revolutionary industrial unions built to directly replace the state?',
    options: [
      {
        label:
          'Yes—the ballot box exposes capitalism peacefully, while revolutionary industrial unions provide the real muscle to lock out bosses and govern production.',
        effects: {
          'de-leonism': 4,
          'orthodox-marxism': 1,
          leninism: -2,
        },
      },
      {
        label:
          'No—trade unions cannot substitute for soviets, workers’ councils, or a revolutionary seizure of political power.',
        effects: {
          leninism: 3,
          luxemburgism: 2,
          'orthodox-marxism': 1,
          'de-leonism': -4,
        },
      },
    ],
  },
  {
    id: 'cl-foundational-marxism',
    group: 'classical-marxism',
    topic: 'Return to Marx & Engels',
    prompt: 'Do you align more with foundational Marx-and-Engels historical materialism than with any single later split (Kautsky, Lenin, Luxemburg, etc.)?',
    options: [
      {
        label:
          'Yes—classical Marxism itself (historical materialism, critique of political economy, proletarian self-emancipation) fits me better than later sect labels.',
        effects: {
          'classical-marxism': 4,
          'orthodox-marxism': 1,
          leninism: 1,
          luxemburgism: 1,
        },
      },
      {
        label:
          'No—20th-century strategic splits (vanguardism, mass strike, Second International orthodoxy, or industrial unionism) are decisive for me.',
        effects: {
          leninism: 2,
          luxemburgism: 2,
          'orthodox-marxism': 2,
          'de-leonism': 2,
          'classical-marxism': -2,
        },
      },
    ],
  },
];

/* RUNNING STATS:START (auto-generated by: npm run stats:update)
 * File: Classical Marxism (6 questions)
 * Peer avg: 5.8 touches | 24.6 range
 *
 * Tendency               FileQs FileAvg  File%  AllQs  AllAvg   All%  Flag
 * ------------------------------------------------------------------------------
 * classical-marxism           5   +5.08  50.6%     28  +16.57  39.9%  UNDER
 * orthodox-marxism            6   +4.58  48.3%     24   +8.12  42.5%  OK
 * de-leonism                  6   +5.67  37.2%     26  +11.85  34.7%  OK
 * luxemburgism                6   +4.83  47.5%     23  +13.62  36.2%  OK
 * leninism                    6   +1.50  39.1%     28  +12.20  33.6%  OK
 * RUNNING STATS:END */
