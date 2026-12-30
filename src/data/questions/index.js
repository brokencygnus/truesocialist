/**
 * Questions Aggregator
 *
 * All questions are split by phase/tendency-group under `src/data/questions/`.
 * Run `npm run stats` to inspect tendency representation and average scores
 * per file and across the entire quiz, or `npm run stats:update` to refresh
 * the running-count comment headers inside each file.
 */
import { GENERAL_QUESTIONS } from './general.js';
import { ML_FAMILY_QUESTIONS } from './ml-family.js';
import { TROTSKYISM_QUESTIONS } from './trotskyism.js';
import { MAOIST_QUESTIONS } from './maoist.js';
import { LEFT_COMMUNISM_QUESTIONS } from './left-communism.js';
import { ULTRA_LEFT_AUTO_QUESTIONS } from './ultra-left-auto.js';
import { CLASSICAL_MARXISM_QUESTIONS } from './classical-marxism.js';
import { REFORM_MARKET_QUESTIONS } from './reform-market.js';
import { ANARCHISM_QUESTIONS } from './anarchism.js';

export { GENERAL_QUESTIONS };

export const GROUP_QUESTIONS = {
  'ml-family': ML_FAMILY_QUESTIONS,
  trotskyism: TROTSKYISM_QUESTIONS,
  maoist: MAOIST_QUESTIONS,
  'left-communism': LEFT_COMMUNISM_QUESTIONS,
  'ultra-left-auto': ULTRA_LEFT_AUTO_QUESTIONS,
  'classical-marxism': CLASSICAL_MARXISM_QUESTIONS,
  'reform-market': REFORM_MARKET_QUESTIONS,
  anarchism: ANARCHISM_QUESTIONS,
};

export const QUESTION_FILES = [
  { id: 'general', file: 'src/data/questions/general.js', label: 'General', questions: GENERAL_QUESTIONS },
  { id: 'ml-family', file: 'src/data/questions/ml-family.js', label: 'ML Family', questions: ML_FAMILY_QUESTIONS },
  { id: 'trotskyism', file: 'src/data/questions/trotskyism.js', label: 'Trotskyism', questions: TROTSKYISM_QUESTIONS },
  { id: 'maoist', file: 'src/data/questions/maoist.js', label: 'Maoist', questions: MAOIST_QUESTIONS },
  { id: 'left-communism', file: 'src/data/questions/left-communism.js', label: 'Left Communism', questions: LEFT_COMMUNISM_QUESTIONS },
  { id: 'ultra-left-auto', file: 'src/data/questions/ultra-left-auto.js', label: 'Ultra-Left / Auto', questions: ULTRA_LEFT_AUTO_QUESTIONS },
  { id: 'classical-marxism', file: 'src/data/questions/classical-marxism.js', label: 'Classical Marxism', questions: CLASSICAL_MARXISM_QUESTIONS },
  { id: 'reform-market', file: 'src/data/questions/reform-market.js', label: 'Reform / Market / Eco', questions: REFORM_MARKET_QUESTIONS },
  { id: 'anarchism', file: 'src/data/questions/anarchism.js', label: 'Anarchism', questions: ANARCHISM_QUESTIONS },
];

export const ALL_QUESTIONS = QUESTION_FILES.flatMap((entry) => entry.questions);

export const QUESTION_MAP = Object.fromEntries(ALL_QUESTIONS.map((q) => [q.id, q]));
