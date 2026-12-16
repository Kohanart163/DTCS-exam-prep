import { Question } from '../types';
import { DCDC_QUESTIONS } from './dcdcQuestions';
import { DCAC_QUESTIONS } from './dcacQuestions';
import { FIGURES } from './figures';
import { MOCK_EXAMS, generateRandomMockExam } from './mockExams';
import { ESSAY_MODELS } from './essays';
import { PAST_EXAMS } from './pastExams';
import {
  EXAM_ANALYTICS,
  THEORY_FREQUENCY_STATS,
  EXERCISE_FREQUENCY_STATS,
} from './examAnalytics';

export const ALL_QUESTIONS: Question[] = [...DCDC_QUESTIONS, ...DCAC_QUESTIONS];

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export {
  DCDC_QUESTIONS,
  DCAC_QUESTIONS,
  FIGURES,
  MOCK_EXAMS,
  generateRandomMockExam,
  ESSAY_MODELS,
  PAST_EXAMS,
  EXAM_ANALYTICS,
  THEORY_FREQUENCY_STATS,
  EXERCISE_FREQUENCY_STATS,
};
