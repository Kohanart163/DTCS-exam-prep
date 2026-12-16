import { MockExam, Question } from '../types';

export const MOCK_EXAMS: MockExam[] = [
  {
    id: 'mock-exam-1',
    title: 'Đề thi thử chuẩn #1 – Trọng tâm Đề cương',
    subtitle: '25 câu (90 phút) • 10 Lý thuyết + 15 Bài tập • 13 DC–DC / 12 DC–AC',
    durationMinutes: 90,
    questionIds: [
      // 5 DC-DC lý thuyết
      'dcdc-th-001',
      'dcdc-th-003',
      'dcdc-th-008',
      'dcdc-th-021',
      'dcdc-th-032',
      // 5 DC-AC lý thuyết
      'dcac-th-055',
      'dcac-th-062',
      'dcac-th-069',
      'dcac-th-075',
      'dcac-th-097',
      // 8 DC-DC bài tập
      'dcdc-ex-001',
      'dcdc-ex-002',
      'dcdc-ex-011',
      'dcdc-ex-021',
      'dcdc-ex-031',
      'dcdc-ex-036',
      'dcdc-ex-041',
      'dcdc-ex-046',
      // 7 DC-AC bài tập
      'dcac-ex-051',
      'dcac-ex-052',
      'dcac-ex-061',
      'dcac-ex-062',
      'dcac-ex-071',
      'dcac-ex-081',
      'dcac-ex-091',
    ],
  },
  {
    id: 'mock-exam-2',
    title: 'Đề thi thử chuẩn #2 – Phân tích & Điều chế',
    subtitle: '25 câu (90 phút) • 10 Lý thuyết + 15 Bài tập • 12 DC–DC / 13 DC–AC',
    durationMinutes: 90,
    questionIds: [
      // 5 DC-DC lý thuyết
      'dcdc-th-004',
      'dcdc-th-006',
      'dcdc-th-014',
      'dcdc-th-024',
      'dcdc-th-044',
      // 5 DC-AC lý thuyết
      'dcac-th-056',
      'dcac-th-064',
      'dcac-th-072',
      'dcac-th-079',
      'dcac-th-087',
      // 7 DC-DC bài tập
      'dcdc-ex-003',
      'dcdc-ex-012',
      'dcdc-ex-022',
      'dcdc-ex-032',
      'dcdc-ex-037',
      'dcdc-ex-042',
      'dcdc-ex-047',
      // 8 DC-AC bài tập
      'dcac-ex-053',
      'dcac-ex-063',
      'dcac-ex-072',
      'dcac-ex-073',
      'dcac-ex-082',
      'dcac-ex-083',
      'dcac-ex-092',
      'dcac-ex-093',
    ],
  },
  {
    id: 'mock-exam-3',
    title: 'Đề thi thử chuẩn #3 – Biên CCM & Ba pha',
    subtitle: '25 câu (90 phút) • 10 Lý thuyết + 15 Bài tập • 13 DC–DC / 12 DC–AC',
    durationMinutes: 90,
    questionIds: [
      // 5 DC-DC lý thuyết
      'dcdc-th-005',
      'dcdc-th-009',
      'dcdc-th-015',
      'dcdc-th-029',
      'dcdc-th-045',
      // 5 DC-AC lý thuyết
      'dcac-th-057',
      'dcac-th-067',
      'dcac-th-076',
      'dcac-th-085',
      'dcac-th-091',
      // 8 DC-DC bài tập
      'dcdc-ex-004',
      'dcdc-ex-013',
      'dcdc-ex-014',
      'dcdc-ex-023',
      'dcdc-ex-033',
      'dcdc-ex-038',
      'dcdc-ex-043',
      'dcdc-ex-048',
      // 7 DC-AC bài tập
      'dcac-ex-054',
      'dcac-ex-055',
      'dcac-ex-064',
      'dcac-ex-074',
      'dcac-ex-084',
      'dcac-ex-085',
      'dcac-ex-094',
    ],
  },
  {
    id: 'mock-exam-4',
    title: 'Đề thi thử chuẩn #4 – Tổng hợp Thực tế',
    subtitle: '25 câu (90 phút) • 10 Lý thuyết + 15 Bài tập • 12 DC–DC / 13 DC–AC',
    durationMinutes: 90,
    questionIds: [
      // 5 DC-DC lý thuyết
      'dcdc-th-007',
      'dcdc-th-012',
      'dcdc-th-023',
      'dcdc-th-030',
      'dcdc-th-048',
      // 5 DC-AC lý thuyết
      'dcac-th-058',
      'dcac-th-065',
      'dcac-th-078',
      'dcac-th-083',
      'dcac-th-100',
      // 7 DC-DC bài tập
      'dcdc-ex-005',
      'dcdc-ex-015',
      'dcdc-ex-024',
      'dcdc-ex-034',
      'dcdc-ex-039',
      'dcdc-ex-044',
      'dcdc-ex-049',
      // 8 DC-AC bài tập
      'dcac-ex-056',
      'dcac-ex-065',
      'dcac-ex-066',
      'dcac-ex-075',
      'dcac-ex-076',
      'dcac-ex-086',
      'dcac-ex-095',
      'dcac-ex-096',
    ],
  },
];

function createRng(seed: number): () => number {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function shuffleWithRng<T>(items: T[], rand: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateRandomMockExam(
  allQuestions: Question[],
  seedIndex?: number
): MockExam {
  const effectiveSeed =
    seedIndex !== undefined
      ? seedIndex
      : Math.floor(Date.now() % 1000000) + Math.floor(Math.random() * 10000);
  const rand = createRng(effectiveSeed);

  const dcdcTh = shuffleWithRng(
    allQuestions.filter((q) => q.chapter === 'DC-DC' && q.kind === 'theory'),
    rand
  );
  const dcacTh = shuffleWithRng(
    allQuestions.filter((q) => q.chapter === 'DC-AC' && q.kind === 'theory'),
    rand
  );
  const dcdcEx = shuffleWithRng(
    allQuestions.filter((q) => q.chapter === 'DC-DC' && q.kind === 'exercise'),
    rand
  );
  const dcacEx = shuffleWithRng(
    allQuestions.filter((q) => q.chapter === 'DC-AC' && q.kind === 'exercise'),
    rand
  );

  const dcdcExCount = effectiveSeed % 2 === 0 ? 8 : 7;
  const dcacExCount = 15 - dcdcExCount;

  const picked = [
    ...dcdcTh.slice(0, 5),
    ...dcacTh.slice(0, 5),
    ...dcdcEx.slice(0, dcdcExCount),
    ...dcacEx.slice(0, dcacExCount),
  ];

  const uniqueIds = Array.from(new Set(picked.map((q) => q.id)));

  return {
    id: `random-exam-${effectiveSeed}`,
    title: `Đề thi ngẫu nhiên #${effectiveSeed % 10000}`,
    subtitle: `25 câu (90 phút) • 10 Lý thuyết + 15 Bài tập • ${5 + dcdcExCount} DC–DC / ${5 + dcacExCount} DC–AC`,
    durationMinutes: 90,
    questionIds: uniqueIds,
  };
}
