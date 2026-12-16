import type { PastExam } from '../types';
import { PAST_EXAMS_OLD } from './pastExamsOld';
import { PAST_EXAMS_MID } from './pastExamsMid';
import { PAST_EXAMS_RECENT } from './pastExamsRecent';

const EXAM_ORDER = [
  'hk231-de1',
  'hk231-de2',
  'hk222-cq',
  'hk221-cq',
  'hk192-cq',
  'hk192-vhvl',
  'hk182-cq',
  'hk172-cq',
  'hk171-cq',
  'hk162-cq',
  'hk152-n4h',
  'hk152-l04',
];

const ORDER_INDEX: Record<string, number> = Object.fromEntries(
  EXAM_ORDER.map((id, idx) => [id, idx])
);

export const PAST_EXAMS: PastExam[] = [
  ...PAST_EXAMS_RECENT,
  ...PAST_EXAMS_MID,
  ...PAST_EXAMS_OLD,
].sort((a, b) => (ORDER_INDEX[a.id] ?? 999) - (ORDER_INDEX[b.id] ?? 999));
