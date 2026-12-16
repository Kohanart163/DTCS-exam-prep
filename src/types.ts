export type ChapterId = 'DC-DC' | 'DC-AC';

export type QuestionKind = 'theory' | 'exercise';

export type FrequencyLevel = 'Rất hay ra' | 'Hay ra' | 'Đã ra';

export type RoadmapDay = 1 | 2 | 3;

export interface Question {
  id: string;
  syllabusCode: string;
  chapter: ChapterId;
  subtopic: string;
  kind: QuestionKind;
  frequency: FrequencyLevel;
  roadmapDay: RoadmapDay;
  source: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  tip: string;
  figureId?: string;
}

export interface FigureAsset {
  id: string;
  filename: string;
  title: string;
  caption: string;
  source: string;
  chapter: ChapterId;
}

export interface MockExam {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  questionIds: string[];
}

export interface EssayStep {
  stepTitle: string;
  points: number;
  content: string;
}

export interface EssayModel {
  id: string;
  syllabusCode: string;
  chapter: ChapterId;
  subtopic: string;
  title: string;
  frequency: FrequencyLevel;
  roadmapDay: RoadmapDay;
  problemStatement: string;
  steps: EssayStep[];
  finalAnswer: string;
  commonMistakes: string[];
  figureIds?: string[];
}

export interface ExamAttempt {
  id: string;
  examId: string;
  examTitle: string;
  mode: 'exam' | 'practice';
  completedAt: string;
  durationSeconds: number;
  score10: number;
  correctCount: number;
  totalCount: number;
  dcdcCorrect: number;
  dcdcTotal: number;
  dcacCorrect: number;
  dcacTotal: number;
  answers: Record<string, number>;
}

export type ActiveTab =
  | 'dashboard'
  | 'analytics'
  | 'past-exams'
  | 'roadmap'
  | 'theory'
  | 'exam'
  | 'essays'
  | 'calculator';

export interface PastExamFigure {
  filename: string;
  caption: string;
  isAnswerFigure?: boolean;
}

export interface PastExamSubQuestion {
  label: string;
  points?: number;
  prompt: string;
  answer: string;
}

export type PastExamChapterTag = 'DC-DC' | 'DC-AC' | 'AC-AC' | 'DC-DC cách ly' | 'Khác';

export interface PastExamQuestion {
  id: string;
  numberLabel: string;
  points: number;
  chapterTag: PastExamChapterTag;
  inCurrentSyllabus: boolean;
  topicTag: string;
  prompt: string;
  subQuestions: PastExamSubQuestion[];
  figures: PastExamFigure[];
  notes?: string;
}

export interface PastExam {
  id: string;
  semester: string;
  shortCode: string;
  examDate: string;
  durationMinutes: number;
  hasOfficialKey: boolean;
  sourceFiles: string[];
  headerNotes: string[];
  questions: PastExamQuestion[];
}

export interface ExamQuestionRef {
  examId: string;
  shortCode: string;
  questionId: string;
  label: string;
}

export interface FrequencyStatItem {
  id: string;
  category: 'theory' | 'exercise';
  chapter: 'DC-DC' | 'DC-AC' | 'Ngoài đề cương';
  inCurrentSyllabus: boolean;
  title: string;
  appearances: number;
  totalExams: number;
  avgPoints: number;
  examRefs: ExamQuestionRef[];
  coreTakeaway: string;
  priority: 'Cực kỳ hay ra' | 'Hay ra' | 'Thỉnh thoảng' | 'Giảm tải / Ngoài đề cương';
}

export interface PastExamProgress {
  checkedSubKeys: string[];
  selfScores: Record<string, number>;
  completed: boolean;
  lastVisitedAt: string;
}

export interface ExamAnalyticsPillar {
  title: string;
  chapter: 'DC-DC' | 'DC-AC' | 'Chung';
  weightLabel: string;
  description: string;
  targetExamRefs: ExamQuestionRef[];
}

export interface ExamAnalyticsSummary {
  totalExams: number;
  semesterRange: string;
  totalQuestions: number;
  inSyllabusCount: number;
  outOfSyllabusCount: number;
  inSyllabusAvgPoints: number;
  inSyllabusSharePct: number;
  dcdcCount: number;
  dcdcAvgPoints: number;
  dcacCount: number;
  dcacAvgPoints: number;
  outOfSyllabusTopics: Array<{ topic: string; count: number; note: string }>;
  topMustKnowPillars: ExamAnalyticsPillar[];
  strategyNotes: string[];
}
