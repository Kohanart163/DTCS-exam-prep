import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  FileText,
  Flag,
  History,
  Lightbulb,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  ALL_QUESTIONS,
  MOCK_EXAMS,
  QUESTION_MAP,
  generateRandomMockExam,
} from '../data';
import { useStudyStore } from '../hooks/useStudyStore';
import { ChapterId, ExamAttempt, MockExam, Question, QuestionKind } from '../types';
import { FigureViewer } from './FigureViewer';
import { MathText } from './MathText';

export interface ExamRoomProps {
  initialSubTab?: 'exams' | 'wrong' | 'bookmarks' | 'history';
  initialExamId?: string;
}

type SubTab = 'exams' | 'wrong' | 'bookmarks' | 'history';
type ExamMode = 'exam' | 'practice';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatDateVi(iso: string): string {
  try {
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function getChapterBadgeClass(chapter: ChapterId): string {
  return chapter === 'DC-DC'
    ? 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800'
    : 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800';
}

function getKindBadgeClass(kind: QuestionKind): string {
  return kind === 'exercise'
    ? 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800'
    : 'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800';
}

export function ExamRoom({ initialSubTab, initialExamId }: ExamRoomProps) {
  const {
    directAnswers,
    wrongIds,
    bookmarkedIds,
    examHistory,
    recordDirectAnswer,
    clearDirectAnswer,
    recordExamResult,
    toggleBookmark,
  } = useStudyStore();

  const [subTab, setSubTab] = useState<SubTab>(initialSubTab ?? 'exams');

  // Exam lobby & session state
  const [selectedExamMode, setSelectedExamMode] = useState<ExamMode>('exam');
  const [highlightedExamId, setHighlightedExamId] = useState<string | undefined>(
    initialExamId,
  );
  const [randomSeed, setRandomSeed] = useState(1);
  const [customRandomExam, setCustomRandomExam] = useState<MockExam | null>(null);

  const [activeExam, setActiveExam] = useState<MockExam | null>(null);
  const [activeExamMode, setActiveExamMode] = useState<ExamMode>('exam');
  const [examPhase, setExamPhase] = useState<'lobby' | 'running' | 'result'>('lobby');
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(90 * 60);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [lastAttempt, setLastAttempt] = useState<ExamAttempt | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'correct' | 'unanswered'>('all');

  // Wrong-queue state
  const [wrongChapterFilter, setWrongChapterFilter] = useState<'all' | ChapterId>('all');
  const [wrongKindFilter, setWrongKindFilter] = useState<'all' | QuestionKind>('all');
  const [wrongSessionIds, setWrongSessionIds] = useState<string[]>(wrongIds);
  const [wrongAttemptMap, setWrongAttemptMap] = useState<Record<string, number>>({});

  // Bookmark tab state
  const [bmChapterFilter, setBmChapterFilter] = useState<'all' | ChapterId>('all');
  const [bmKindFilter, setBmKindFilter] = useState<'all' | QuestionKind>('all');

  // History detail state
  const [inspectAttempt, setInspectAttempt] = useState<ExamAttempt | null>(null);

  useEffect(() => {
    if (initialSubTab) {
      setSubTab(initialSubTab);
      if (initialSubTab === 'wrong') {
        setWrongSessionIds(wrongIds);
        setWrongAttemptMap({});
      }
    }
  }, [initialSubTab, wrongIds]);

  useEffect(() => {
    if (initialExamId) {
      setHighlightedExamId(initialExamId);
      setSubTab('exams');
    }
  }, [initialExamId]);

  const switchSubTab = (next: SubTab) => {
    setSubTab(next);
    if (next === 'wrong') {
      setWrongSessionIds(wrongIds);
      setWrongAttemptMap({});
    }
  };

  // Resolve active exam questions
  const activeExamQuestions: Question[] = useMemo(() => {
    if (!activeExam) return [];
    return activeExam.questionIds
      .map((id) => QUESTION_MAP[id])
      .filter((q): q is Question => Boolean(q));
  }, [activeExam]);

  const startExam = (exam: MockExam, mode: ExamMode) => {
    setActiveExam(exam);
    setActiveExamMode(mode);
    setExamAnswers({});
    setFlaggedIds([]);
    setCurrentIdx(0);
    setSecondsLeft(exam.durationMinutes * 60);
    setShowSubmitConfirm(false);
    setShowExitConfirm(false);
    setLastAttempt(null);
    setReviewFilter('all');
    setExamPhase('running');
  };

  const handleGenerateRandom = () => {
    const nextSeed = randomSeed + 1;
    setRandomSeed(nextSeed);
    const randomExam = generateRandomMockExam(ALL_QUESTIONS, nextSeed);
    setCustomRandomExam(randomExam);
    setHighlightedExamId(randomExam.id);
  };

  const submitExam = () => {
    if (!activeExam || examPhase !== 'running') return;
    const totalDur = activeExam.durationMinutes * 60;
    const spent = Math.max(0, totalDur - secondsLeft);
    setShowSubmitConfirm(false);
    setExamPhase('result');

    let correctCount = 0;
    let dcdcCorrect = 0;
    let dcdcTotal = 0;
    let dcacCorrect = 0;
    let dcacTotal = 0;
    const questionResults: Array<{ questionId: string; isCorrect: boolean }> = [];

    for (const q of activeExamQuestions) {
      const picked = examAnswers[q.id];
      const isCorrect = picked !== undefined && picked === q.correctIndex;
      if (isCorrect) correctCount++;
      if (q.chapter === 'DC-DC') {
        dcdcTotal++;
        if (isCorrect) dcdcCorrect++;
      } else {
        dcacTotal++;
        if (isCorrect) dcacCorrect++;
      }
      questionResults.push({ questionId: q.id, isCorrect });
    }

    const totalCount = activeExamQuestions.length || 25;
    const score10 = Number(((correctCount / totalCount) * 10).toFixed(2));

    const attempt: ExamAttempt = {
      id: `attempt-${Date.now()}`,
      examId: activeExam.id,
      examTitle: activeExam.title,
      mode: activeExamMode,
      completedAt: new Date().toISOString(),
      durationSeconds: spent,
      score10,
      correctCount,
      totalCount,
      dcdcCorrect,
      dcdcTotal,
      dcacCorrect,
      dcacTotal,
      answers: { ...examAnswers },
    };

    setLastAttempt(attempt);
    recordExamResult(attempt, questionResults);
  };

  // Exam countdown timer
  useEffect(() => {
    if (subTab !== 'exams' || examPhase !== 'running') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [subTab, examPhase]);

  useEffect(() => {
    if (examPhase === 'running' && secondsLeft === 0) {
      submitExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, examPhase]);

  const toggleFlag = (qId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId],
    );
  };

  // Filtered Wrong Queue questions
  const wrongListQuestions = useMemo(() => {
    const idSource = Array.from(new Set([...wrongSessionIds, ...wrongIds]));
    return idSource
      .map((id) => QUESTION_MAP[id])
      .filter((q): q is Question => Boolean(q))
      .filter((q) => {
        if (wrongChapterFilter !== 'all' && q.chapter !== wrongChapterFilter) return false;
        if (wrongKindFilter !== 'all' && q.kind !== wrongKindFilter) return false;
        return true;
      });
  }, [wrongSessionIds, wrongIds, wrongChapterFilter, wrongKindFilter]);

  // Filtered Bookmarked questions
  const bookmarkedQuestions = useMemo(() => {
    return bookmarkedIds
      .map((id) => QUESTION_MAP[id])
      .filter((q): q is Question => Boolean(q))
      .filter((q) => {
        if (bmChapterFilter !== 'all' && q.chapter !== bmChapterFilter) return false;
        if (bmKindFilter !== 'all' && q.kind !== bmKindFilter) return false;
        return true;
      });
  }, [bookmarkedIds, bmChapterFilter, bmKindFilter]);

  // History summary
  const historySummary = useMemo(() => {
    if (examHistory.length === 0) {
      return { count: 0, avgScore: 0, bestScore: 0 };
    }
    const sum = examHistory.reduce((acc, a) => acc + a.score10, 0);
    const best = Math.max(...examHistory.map((a) => a.score10));
    return {
      count: examHistory.length,
      avgScore: sum / examHistory.length,
      bestScore: best,
    };
  }, [examHistory]);

  const renderAttemptReview = (attempt: ExamAttempt, onBack?: () => void) => {
    const qs = (
      MOCK_EXAMS.find((e) => e.id === attempt.examId)?.questionIds ??
      Object.keys(attempt.answers)
    )
      .map((id) => QUESTION_MAP[id])
      .filter((q): q is Question => Boolean(q));

    // If custom random exam or speed30, fallback to activeExamQuestions if matching
    const resolvedQuestions =
      activeExam && activeExam.id === attempt.examId && activeExamQuestions.length > 0
        ? activeExamQuestions
        : qs.length === attempt.totalCount
          ? qs
          : Object.keys(attempt.answers)
              .map((id) => QUESTION_MAP[id])
              .filter((q): q is Question => Boolean(q));

    const filteredQs = resolvedQuestions.filter((q) => {
      const picked = attempt.answers[q.id];
      const isRight = picked === q.correctIndex;
      if (reviewFilter === 'wrong') return picked !== undefined && !isRight;
      if (reviewFilter === 'correct') return isRight;
      if (reviewFilter === 'unanswered') return picked === undefined;
      return true;
    });

    const dcdcPct =
      attempt.dcdcTotal > 0
        ? Math.round((attempt.dcdcCorrect / attempt.dcdcTotal) * 100)
        : 0;
    const dcacPct =
      attempt.dcacTotal > 0
        ? Math.round((attempt.dcacCorrect / attempt.dcacTotal) * 100)
        : 0;
    const passed = attempt.score10 >= 6;

    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start gap-3">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  passed
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                }`}
              >
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                    {attempt.examTitle}
                  </h3>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-md border ${
                      passed
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700'
                        : 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700'
                    }`}
                  >
                    {passed ? 'Đạt mục tiêu (≥ 6.0đ)' : 'Cần ôn thêm (< 6.0đ)'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Chế độ: {attempt.mode === 'exam' ? 'Thi thật' : 'Luyện tập'} • Thời gian:{' '}
                  {formatTimer(attempt.durationSeconds)} • Hoàn thành:{' '}
                  {formatDateVi(attempt.completedAt)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <div
                  className={`text-3xl font-extrabold ${
                    passed
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-amber-600 dark:text-amber-400'
                  }`}
                >
                  {attempt.score10.toFixed(2)} <span className="text-base">/ 10</span>
                </div>
                <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  Đúng {attempt.correctCount} / {attempt.totalCount} câu
                </div>
              </div>
            </div>
          </div>

          {/* Chapter breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-3 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                <span>Chương 1: DC–DC</span>
                <span>
                  {attempt.dcdcCorrect}/{attempt.dcdcTotal} ({dcdcPct}%)
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full bg-teal-600 dark:bg-teal-500 rounded-full"
                  style={{ width: `${dcdcPct}%` }}
                />
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-3 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                <span>Chương 2: DC–AC</span>
                <span>
                  {attempt.dcacCorrect}/{attempt.dcacTotal} ({dcacPct}%)
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full"
                  style={{ width: `${dcacPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', `Tất cả (${resolvedQuestions.length})`],
                  ['wrong', 'Câu sai'],
                  ['correct', 'Câu đúng'],
                  ['unanswered', 'Bỏ trống'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setReviewFilter(key)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg border cursor-pointer ${
                    reviewFilter === key
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {activeExam && examPhase === 'result' && (
                <button
                  type="button"
                  onClick={() => startExam(activeExam, activeExamMode)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Làm lại đề này
                </button>
              )}
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Quay lại
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Question-by-question review */}
        <div className="space-y-3">
          {filteredQs.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 text-center text-sm text-slate-600 dark:text-slate-400">
              Không có câu hỏi nào thuộc nhóm lọc này.
            </div>
          ) : (
            filteredQs.map((q) => {
              const origIndex = resolvedQuestions.findIndex((item) => item.id === q.id);
              const picked = attempt.answers[q.id];
              const isRight = picked === q.correctIndex;
              const isBookmarked = bookmarkedIds.includes(q.id);

              return (
                <div
                  key={q.id}
                  className={`rounded-xl border bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-3 ${
                    isRight
                      ? 'border-emerald-200 dark:border-emerald-800'
                      : 'border-rose-200 dark:border-rose-800'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                        Câu {origIndex + 1}
                      </span>
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-white dark:bg-slate-700">
                        {q.syllabusCode}
                      </span>
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded border ${getChapterBadgeClass(q.chapter)}`}
                      >
                        {q.chapter}
                      </span>
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded border ${getKindBadgeClass(q.kind)}`}
                      >
                        {q.kind === 'exercise' ? 'Bài tập' : 'Lý thuyết'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {isRight ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="w-4 h-4" /> Chính xác
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 dark:text-rose-400">
                          <XCircle className="w-4 h-4" />
                          {picked === undefined
                            ? `Bỏ trống (Đáp án: ${OPTION_LABELS[q.correctIndex]})`
                            : `Chọn ${OPTION_LABELS[picked]} (Đúng: ${OPTION_LABELS[q.correctIndex]})`}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleBookmark(q.id)}
                        className={`p-1.5 rounded-lg border cursor-pointer ${
                          isBookmarked
                            ? 'bg-amber-50 border-amber-300 text-amber-700 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-300'
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                        }`}
                        title="Đánh dấu câu hỏi"
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>

                  <div className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-100">
                    <MathText text={q.prompt} />
                  </div>

                  {q.figureId && <FigureViewer figureId={q.figureId} compact />}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, idx) => {
                      const isCorrectOpt = idx === q.correctIndex;
                      const isPickedOpt = idx === picked;
                      return (
                        <div
                          key={idx}
                          className={`rounded-lg border px-3 py-2 text-xs sm:text-sm flex items-start gap-2 ${
                            isCorrectOpt
                              ? 'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-100 font-medium'
                              : isPickedOpt
                                ? 'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-600 dark:bg-rose-950/50 dark:text-rose-100'
                                : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          <span className="font-bold">{OPTION_LABELS[idx]}.</span>
                          <span className="flex-1">
                            <MathText text={opt} />
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-3 text-xs sm:text-sm text-stone-800 dark:text-stone-200 space-y-2">
                    <div>
                      <span className="font-semibold text-teal-700 dark:text-teal-400">
                        Lời giải chi tiết:{' '}
                      </span>
                      <MathText text={q.explanation} />
                    </div>
                    {q.tip && (
                      <div className="text-amber-800 dark:text-amber-300 flex items-start gap-1.5 pt-1 border-t border-slate-200 dark:border-slate-700">
                        <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>
                          <strong>Mẹo:</strong> <MathText text={q.tip} />
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  };

  const renderExamCard = (exam: MockExam, isRandom?: boolean) => {
    const pastAttempts = examHistory.filter((a) => a.examId === exam.id);
    const bestScore =
      pastAttempts.length > 0 ? Math.max(...pastAttempts.map((a) => a.score10)) : null;
    const isHighlighted = highlightedExamId === exam.id;

    return (
      <div
        key={exam.id}
        className={`rounded-xl border p-4 sm:p-5 bg-white dark:bg-slate-900 shadow-sm flex flex-col justify-between gap-4 transition-all ${
          isHighlighted
            ? 'border-teal-500 ring-2 ring-teal-500/30 dark:border-teal-400'
            : 'border-slate-200 dark:border-slate-700'
        }`}
      >
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <span
              className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                isRandom
                  ? 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800'
                  : 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800'
              }`}
            >
              {isRandom ? 'Đề ngẫu nhiên mới' : `${exam.durationMinutes} phút • ${exam.questionIds.length} câu`}
            </span>
            {bestScore !== null && (
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                Cao nhất: {bestScore.toFixed(2)}đ
              </span>
            )}
          </div>

          <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100">
            {exam.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {exam.subtitle}
          </p>
        </div>

        <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Cấu trúc: 15 bài tập : 10 lý thuyết (50/50 DC-DC &amp; DC-AC)</span>
          </div>
          <button
            type="button"
            onClick={() => startExam(exam, selectedExamMode)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4" />
            Bắt đầu ({selectedExamMode === 'exam' ? 'Thi thật 90p' : 'Luyện tập'})
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Sub-tab Navigation */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-2 shadow-sm">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => switchSubTab('exams')}
            className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              subTab === 'exams'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>Đề thi thử (90 phút)</span>
          </button>

          <button
            type="button"
            onClick={() => switchSubTab('wrong')}
            className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              subTab === 'wrong'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Kho câu làm sai ({wrongIds.length})</span>
          </button>

          <button
            type="button"
            onClick={() => switchSubTab('bookmarks')}
            className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              subTab === 'bookmarks'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <Bookmark className="w-4 h-4 shrink-0" />
            <span>Đã đánh dấu ({bookmarkedIds.length})</span>
          </button>

          <button
            type="button"
            onClick={() => switchSubTab('history')}
            className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              subTab === 'history'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <History className="w-4 h-4 shrink-0" />
            <span>Lịch sử làm đề ({examHistory.length})</span>
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: MOCK EXAMS */}
      {subTab === 'exams' && (
        <>
          {examPhase === 'lobby' && (
            <div className="space-y-4">
              {/* Mode selector + Random generator */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-4">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100">
                      Phòng Thi thử 90 phút (Chuẩn cấu trúc EE2021)
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                      Mỗi đề gồm 25 câu (tỉ lệ 60% bài tập tính toán : 40% lý thuyết, cân bằng 50%
                      Chương 1 DC–DC và 50% Chương 2 DC–AC).
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleGenerateRandom}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer shrink-0"
                  >
                    <Shuffle className="w-4 h-4" />
                    Sinh đề ngẫu nhiên 25 câu (90p)
                  </button>
                </div>

                {/* Mode choice */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setSelectedExamMode('exam')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedExamMode === 'exam'
                        ? 'border-teal-600 bg-teal-50/80 dark:bg-teal-950/40 dark:border-teal-500 ring-1 ring-teal-500/30'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-stone-900 dark:text-stone-100">
                        Thi thật (90 phút, nộp mới chấm)
                      </span>
                      <span
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                          selectedExamMode === 'exam'
                            ? 'border-teal-600 bg-teal-600'
                            : 'border-slate-400'
                        }`}
                      >
                        {selectedExamMode === 'exam' && (
                          <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        )}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      Mô phỏng áp lực phòng thi thực tế, ẩn đáp án và lời giải cho đến khi nộp bài.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedExamMode('practice')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedExamMode === 'practice'
                        ? 'border-teal-600 bg-teal-50/80 dark:bg-teal-950/40 dark:border-teal-500 ring-1 ring-teal-500/30'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-stone-900 dark:text-stone-100">
                        Luyện tập (chấm &amp; giải thích ngay)
                      </span>
                      <span
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                          selectedExamMode === 'practice'
                            ? 'border-teal-600 bg-teal-600'
                            : 'border-slate-400'
                        }`}
                      >
                        {selectedExamMode === 'practice' && (
                          <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        )}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      Xem ngay đáp án đúng và lời giải chi tiết từng câu ngay sau khi chọn, vẫn lưu
                      điểm vào lịch sử khi nộp.
                    </p>
                  </button>
                </div>
              </div>

              {/* Generated random exam preview if created */}
              {customRandomExam && (
                <div className="grid grid-cols-1">
                  {renderExamCard(customRandomExam, true)}
                </div>
              )}

              {/* 4 Fixed Mock Exams */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MOCK_EXAMS.map((exam) => renderExamCard(exam, false))}
              </div>
            </div>
          )}

          {/* RUNNING EXAM VIEW */}
          {examPhase === 'running' && activeExam && activeExamQuestions.length > 0 && (
            <div className="space-y-4">
              {/* Top Exam Bar */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 sm:p-4 shadow-sm flex flex-wrap items-center justify-between gap-3 sticky top-2 z-10">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-sm font-bold border ${
                      secondsLeft <= 180
                        ? 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-700'
                        : secondsLeft <= 600
                          ? 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-700'
                          : 'bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                    {formatTimer(secondsLeft)}
                  </span>
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 line-clamp-1">
                      {activeExam.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {activeExamMode === 'exam' ? 'Chế độ Thi thật' : 'Chế độ Luyện tập'} • Đã
                      làm {Object.keys(examAnswers).length}/{activeExamQuestions.length}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowExitConfirm(true)}
                    className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
                  >
                    Thoát
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSubmitConfirm(true)}
                    className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    Nộp bài
                  </button>
                </div>
              </div>

              {/* Confirm modals */}
              {showSubmitConfirm && (
                <div className="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/60 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="text-sm text-amber-950 dark:text-amber-100">
                    <strong>Xác nhận nộp bài?</strong> Bạn đã trả lời{' '}
                    {Object.keys(examAnswers).length}/{activeExamQuestions.length} câu
                    {Object.keys(examAnswers).length < activeExamQuestions.length
                      ? ` (còn ${activeExamQuestions.length - Object.keys(examAnswers).length} câu chưa chọn)`
                      : ''}
                    .
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setShowSubmitConfirm(false)}
                      className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold cursor-pointer"
                    >
                      Làm tiếp
                    </button>
                    <button
                      type="button"
                      onClick={submitExam}
                      className="px-4 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      Nộp &amp; Chấm điểm
                    </button>
                  </div>
                </div>
              )}

              {showExitConfirm && (
                <div className="rounded-xl border border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/60 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="text-sm text-rose-950 dark:text-rose-100">
                    Thoát ngay sẽ hủy bài thi đang làm và không lưu kết quả. Bạn chắc chắn muốn
                    thoát?
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setShowExitConfirm(false)}
                      className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold cursor-pointer"
                    >
                      Ở lại
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExamPhase('lobby');
                        setActiveExam(null);
                      }}
                      className="px-4 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      Thoát phòng thi
                    </button>
                  </div>
                </div>
              )}

              {/* Split Layout: Main Question + Navigator Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                {/* Main Question Card */}
                <div className="lg:col-span-8">
                  {(() => {
                    const q = activeExamQuestions[currentIdx];
                    const picked = examAnswers[q.id];
                    const isAnswered = picked !== undefined;
                    const showPracticeFeedback = activeExamMode === 'practice' && isAnswered;
                    const isBookmarked = bookmarkedIds.includes(q.id);
                    const isFlagged = flaggedIds.includes(q.id);

                    return (
                      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-sm font-bold text-stone-900 dark:text-stone-100 mr-1">
                              Câu {currentIdx + 1} / {activeExamQuestions.length}
                            </span>
                            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-white dark:bg-slate-700">
                              {q.syllabusCode}
                            </span>
                            <span
                              className={`text-xs font-semibold px-2 py-0.5 rounded border ${getChapterBadgeClass(q.chapter)}`}
                            >
                              {q.chapter}
                            </span>
                            <span
                              className={`text-xs font-semibold px-2 py-0.5 rounded border ${getKindBadgeClass(q.kind)}`}
                            >
                              {q.kind === 'exercise' ? 'Bài tập' : 'Lý thuyết'}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => toggleFlag(q.id)}
                              className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border cursor-pointer ${
                                isFlagged
                                  ? 'bg-orange-50 border-orange-300 text-orange-800 dark:bg-orange-950/60 dark:border-orange-700 dark:text-orange-300'
                                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                              }`}
                            >
                              <Flag className="w-3.5 h-3.5" />
                              <span>{isFlagged ? 'Đã gắn cờ' : 'Xem lại'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => toggleBookmark(q.id)}
                              className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border cursor-pointer ${
                                isBookmarked
                                  ? 'bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-300'
                                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                              }`}
                            >
                              <Bookmark
                                className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`}
                              />
                              <span className="hidden sm:inline">
                                {isBookmarked ? 'Đã lưu' : 'Đánh dấu'}
                              </span>
                            </button>
                          </div>
                        </div>

                        <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {q.subtopic}
                        </div>

                        <div className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-100 leading-relaxed">
                          <MathText text={q.prompt} />
                        </div>

                        {q.figureId && <FigureViewer figureId={q.figureId} compact />}

                        <div className="grid grid-cols-1 gap-2.5">
                          {q.options.map((opt, idx) => {
                            const isSelected = picked === idx;
                            const isCorrectOpt = q.correctIndex === idx;

                            let cls =
                              'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70 text-stone-800 dark:text-stone-100 hover:border-teal-400 hover:bg-teal-50/40 dark:hover:bg-teal-950/30';

                            if (showPracticeFeedback) {
                              if (isCorrectOpt) {
                                cls =
                                  'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/50 dark:text-emerald-100 ring-1 ring-emerald-500/40';
                              } else if (isSelected) {
                                cls =
                                  'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/50 dark:text-rose-100 ring-1 ring-rose-500/40';
                              } else {
                                cls =
                                  'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400 opacity-75';
                              }
                            } else if (isSelected) {
                              cls =
                                'border-teal-600 bg-teal-50 text-teal-950 dark:border-teal-500 dark:bg-teal-950/50 dark:text-teal-100 ring-1 ring-teal-500/40';
                            }

                            return (
                              <button
                                key={idx}
                                type="button"
                                disabled={showPracticeFeedback}
                                onClick={() =>
                                  setExamAnswers((prev) => ({ ...prev, [q.id]: idx }))
                                }
                                className={`w-full text-left rounded-lg border px-3.5 py-2.5 flex items-start gap-3 transition-colors ${
                                  showPracticeFeedback ? 'cursor-default' : 'cursor-pointer'
                                } ${cls}`}
                              >
                                <span
                                  className={`shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center border mt-0.5 ${
                                    showPracticeFeedback && isCorrectOpt
                                      ? 'bg-emerald-600 text-white border-emerald-600'
                                      : showPracticeFeedback && isSelected && !isCorrectOpt
                                        ? 'bg-rose-600 text-white border-rose-600'
                                        : !showPracticeFeedback && isSelected
                                          ? 'bg-teal-600 text-white border-teal-600'
                                          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600'
                                  }`}
                                >
                                  {OPTION_LABELS[idx]}
                                </span>
                                <span className="flex-1 text-sm leading-relaxed">
                                  <MathText text={opt} />
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {showPracticeFeedback && (
                          <div className="space-y-2.5 pt-2">
                            <div
                              className={`rounded-lg border p-3.5 text-sm ${
                                picked === q.correctIndex
                                  ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950 dark:bg-emerald-950/30 dark:border-emerald-800 dark:text-emerald-100'
                                  : 'bg-rose-50/80 border-rose-200 text-rose-950 dark:bg-rose-950/30 dark:border-rose-800 dark:text-rose-100'
                              }`}
                            >
                              <div className="font-semibold mb-1">
                                {picked === q.correctIndex
                                  ? `Chính xác! Đáp án ${OPTION_LABELS[q.correctIndex]}.`
                                  : `Chưa đúng! Đáp án đúng là ${OPTION_LABELS[q.correctIndex]}.`}
                              </div>
                              <MathText text={q.explanation} />
                            </div>
                            {q.tip && (
                              <div className="rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50/80 dark:bg-amber-950/30 p-3 text-xs sm:text-sm text-amber-950 dark:text-amber-100 flex items-start gap-2">
                                <Lightbulb className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
                                <span>
                                  <strong>Mẹo:</strong> <MathText text={q.tip} />
                                </span>
                              </div>
                            )}
                          </div>
                        )}

                        <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
                          <button
                            type="button"
                            disabled={currentIdx === 0}
                            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            Câu trước
                          </button>
                          <button
                            type="button"
                            disabled={currentIdx >= activeExamQuestions.length - 1}
                            onClick={() =>
                              setCurrentIdx((i) =>
                                Math.min(activeExamQuestions.length - 1, i + 1),
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-slate-700 text-white text-sm font-medium disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                          >
                            Câu tiếp
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Navigator Sidebar */}
                <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-3">
                  <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
                    Bảng câu hỏi (1–{activeExamQuestions.length})
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {activeExamQuestions.map((q, idx) => {
                      const picked = examAnswers[q.id];
                      const isAns = picked !== undefined;
                      const isActive = idx === currentIdx;
                      const isFlagged = flaggedIds.includes(q.id);

                      let cls =
                        'bg-slate-50 border-slate-200 text-slate-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700';

                      if (activeExamMode === 'practice' && isAns) {
                        cls =
                          picked === q.correctIndex
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-800 dark:bg-emerald-950/60 dark:border-emerald-700 dark:text-emerald-300'
                            : 'bg-rose-50 border-rose-400 text-rose-800 dark:bg-rose-950/60 dark:border-rose-700 dark:text-rose-300';
                      } else if (isAns) {
                        cls =
                          'bg-teal-50 border-teal-400 text-teal-800 dark:bg-teal-950/60 dark:border-teal-700 dark:text-teal-300';
                      }

                      if (isActive) {
                        cls = 'bg-teal-600 border-teal-600 text-white ring-2 ring-teal-400/50';
                      }

                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => setCurrentIdx(idx)}
                          className={`relative h-9 rounded-lg border text-xs font-bold transition-all cursor-pointer ${cls}`}
                        >
                          {idx + 1}
                          {isFlagged && (
                            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-orange-500 border border-white dark:border-slate-900" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-1">
                    <div className="flex items-center justify-between">
                      <span>Đã trả lời:</span>
                      <span className="font-semibold text-stone-900 dark:text-stone-100">
                        {Object.keys(examAnswers).length} / {activeExamQuestions.length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Gắn cờ xem lại:</span>
                      <span className="font-semibold text-orange-600 dark:text-orange-400">
                        {flaggedIds.length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* RESULT VIEW */}
          {examPhase === 'result' && lastAttempt && (
            <div>
              {renderAttemptReview(lastAttempt, () => {
                setExamPhase('lobby');
                setActiveExam(null);
                setLastAttempt(null);
              })}
            </div>
          )}
        </>
      )}

      {/* SUB-TAB 2: WRONG QUEUE */}
      {subTab === 'wrong' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                  Kho câu làm sai ({wrongIds.length} câu cần khắc phục)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                  Tất cả câu lý thuyết và bài tập từng làm sai trên toàn hệ thống. Trả lời đúng
                  tại đây để tự động gỡ khỏi kho sai!
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setWrongSessionIds(wrongIds);
                  setWrongAttemptMap({});
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Làm mới danh sách ({wrongIds.length})
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <select
                value={wrongChapterFilter}
                onChange={(e) => setWrongChapterFilter(e.target.value as 'all' | ChapterId)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-stone-900 dark:text-stone-100 px-3 py-2 text-xs sm:text-sm"
              >
                <option value="all">Tất cả chương</option>
                <option value="DC-DC">Chương 1: DC–DC</option>
                <option value="DC-AC">Chương 2: DC–AC</option>
              </select>
              <select
                value={wrongKindFilter}
                onChange={(e) => setWrongKindFilter(e.target.value as 'all' | QuestionKind)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-stone-900 dark:text-stone-100 px-3 py-2 text-xs sm:text-sm"
              >
                <option value="all">Tất cả loại (Lý thuyết &amp; Bài tập)</option>
                <option value="theory">Chỉ Lý thuyết</option>
                <option value="exercise">Chỉ Bài tập</option>
              </select>
            </div>
          </div>

          {wrongListQuestions.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center space-y-2">
              <Award className="w-10 h-10 text-emerald-500 mx-auto" />
              <div className="text-base font-bold text-stone-900 dark:text-stone-100">
                Kho câu làm sai đang trống!
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Bạn chưa có câu sai nào (hoặc đã khắc phục hết). Hãy thử sức với một đề thi thử
                90 phút!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {wrongListQuestions.map((q) => {
                const picked = wrongAttemptMap[q.id];
                const isAttempted = picked !== undefined;
                const isFixedNow = isAttempted && picked === q.correctIndex;
                const stillInWrong = wrongIds.includes(q.id);
                const isBookmarked = bookmarkedIds.includes(q.id);

                return (
                  <div
                    key={q.id}
                    className={`rounded-xl border bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-3 ${
                      isFixedNow || !stillInWrong
                        ? 'border-emerald-300 dark:border-emerald-700'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-white dark:bg-slate-700">
                          {q.syllabusCode}
                        </span>
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded border ${getChapterBadgeClass(q.chapter)}`}
                        >
                          {q.chapter}
                        </span>
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded border ${getKindBadgeClass(q.kind)}`}
                        >
                          {q.kind === 'exercise' ? 'Bài tập' : 'Lý thuyết'}
                        </span>
                        {(isFixedNow || !stillInWrong) && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700">
                            <Sparkles className="w-3.5 h-3.5" />
                            Đã khắc phục! Đã gỡ khỏi kho sai
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {isAttempted && !isFixedNow && (
                          <button
                            type="button"
                            onClick={() =>
                              setWrongAttemptMap((prev) => {
                                const next = { ...prev };
                                delete next[q.id];
                                return next;
                              })
                            }
                            className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Thử lại
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleBookmark(q.id)}
                          className={`p-1.5 rounded-lg border cursor-pointer ${
                            isBookmarked
                              ? 'bg-amber-50 border-amber-300 text-amber-700 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-300'
                              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>

                    <div className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-100">
                      <MathText text={q.prompt} />
                    </div>

                    {q.figureId && <FigureViewer figureId={q.figureId} compact />}

                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt, idx) => {
                        const isPicked = picked === idx;
                        const isRightOpt = q.correctIndex === idx;
                        let cls =
                          'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70 text-stone-800 dark:text-stone-100 hover:border-teal-400';

                        if (isAttempted) {
                          if (isRightOpt) {
                            cls =
                              'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/50 dark:text-emerald-100';
                          } else if (isPicked) {
                            cls =
                              'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/50 dark:text-rose-100';
                          } else {
                            cls =
                              'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400 opacity-75';
                          }
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={isAttempted}
                            onClick={() => {
                              const ok = idx === q.correctIndex;
                              setWrongAttemptMap((prev) => ({ ...prev, [q.id]: idx }));
                              recordDirectAnswer(q.id, idx, ok);
                            }}
                            className={`w-full text-left rounded-lg border px-3.5 py-2.5 flex items-start gap-3 transition-colors ${
                              isAttempted ? 'cursor-default' : 'cursor-pointer'
                            } ${cls}`}
                          >
                            <span className="font-bold text-xs mt-0.5">{OPTION_LABELS[idx]}.</span>
                            <span className="flex-1 text-sm">
                              <MathText text={opt} />
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {isAttempted && (
                      <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-3 text-xs sm:text-sm text-stone-800 dark:text-stone-200 space-y-2">
                        <div>
                          <MathText text={q.explanation} />
                        </div>
                        {q.tip && (
                          <div className="text-amber-800 dark:text-amber-300 flex items-start gap-1.5 pt-1 border-t border-slate-200 dark:border-slate-700">
                            <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>
                              <strong>Mẹo:</strong> <MathText text={q.tip} />
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 3: BOOKMARKS */}
      {subTab === 'bookmarks' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-3">
            <div>
              <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                Câu hỏi đã đánh dấu ({bookmarkedIds.length} câu)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                Ôn tập lại các câu công thức khó, câu dễ bẫy hoặc cần ghi nhớ trước ngày thi.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <select
                value={bmChapterFilter}
                onChange={(e) => setBmChapterFilter(e.target.value as 'all' | ChapterId)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-stone-900 dark:text-stone-100 px-3 py-2 text-xs sm:text-sm"
              >
                <option value="all">Tất cả chương</option>
                <option value="DC-DC">Chương 1: DC–DC</option>
                <option value="DC-AC">Chương 2: DC–AC</option>
              </select>
              <select
                value={bmKindFilter}
                onChange={(e) => setBmKindFilter(e.target.value as 'all' | QuestionKind)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-stone-900 dark:text-stone-100 px-3 py-2 text-xs sm:text-sm"
              >
                <option value="all">Tất cả loại</option>
                <option value="theory">Lý thuyết</option>
                <option value="exercise">Bài tập</option>
              </select>
            </div>
          </div>

          {bookmarkedQuestions.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center space-y-2">
              <Bookmark className="w-10 h-10 text-slate-400 mx-auto" />
              <div className="text-base font-bold text-stone-900 dark:text-stone-100">
                Chưa có câu hỏi nào được đánh dấu
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Nhấn nút Đánh dấu trên bất kỳ câu hỏi nào khi ôn tập hoặc thi thử để lưu vào đây.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookmarkedQuestions.map((q) => {
                const selected = directAnswers[q.id];
                const isAnswered = selected !== undefined;

                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-white dark:bg-slate-700">
                          {q.syllabusCode}
                        </span>
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded border ${getChapterBadgeClass(q.chapter)}`}
                        >
                          {q.chapter}
                        </span>
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded border ${getKindBadgeClass(q.kind)}`}
                        >
                          {q.kind === 'exercise' ? 'Bài tập' : 'Lý thuyết'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {isAnswered && (
                          <button
                            type="button"
                            onClick={() => clearDirectAnswer(q.id)}
                            className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Làm lại
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleBookmark(q.id)}
                          className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/50 dark:border-amber-700 dark:text-amber-300 cursor-pointer"
                        >
                          <Bookmark className="w-3.5 h-3.5 fill-current" />
                          Bỏ lưu
                        </button>
                      </div>
                    </div>

                    <div className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-100">
                      <MathText text={q.prompt} />
                    </div>

                    {q.figureId && <FigureViewer figureId={q.figureId} compact />}

                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt, idx) => {
                        const isSelected = selected === idx;
                        const isRightOpt = q.correctIndex === idx;
                        let cls =
                          'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70 text-stone-800 dark:text-stone-100 hover:border-teal-400';

                        if (isAnswered) {
                          if (isRightOpt) {
                            cls =
                              'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/50 dark:text-emerald-100';
                          } else if (isSelected) {
                            cls =
                              'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/50 dark:text-rose-100';
                          } else {
                            cls =
                              'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400 opacity-75';
                          }
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={isAnswered}
                            onClick={() =>
                              recordDirectAnswer(q.id, idx, idx === q.correctIndex)
                            }
                            className={`w-full text-left rounded-lg border px-3.5 py-2.5 flex items-start gap-3 transition-colors ${
                              isAnswered ? 'cursor-default' : 'cursor-pointer'
                            } ${cls}`}
                          >
                            <span className="font-bold text-xs mt-0.5">{OPTION_LABELS[idx]}.</span>
                            <span className="flex-1 text-sm">
                              <MathText text={opt} />
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-3 text-xs sm:text-sm text-stone-800 dark:text-stone-200 space-y-2">
                        <div>
                          <MathText text={q.explanation} />
                        </div>
                        {q.tip && (
                          <div className="text-amber-800 dark:text-amber-300 flex items-start gap-1.5 pt-1 border-t border-slate-200 dark:border-slate-700">
                            <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>
                              <strong>Mẹo:</strong> <MathText text={q.tip} />
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 4: HISTORY */}
      {subTab === 'history' && (
        <div className="space-y-4">
          {inspectAttempt ? (
            renderAttemptReview(inspectAttempt, () => setInspectAttempt(null))
          ) : (
            <>
              {/* Stats row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-sm">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Tổng số lượt thi</div>
                  <div className="text-2xl font-extrabold text-stone-900 dark:text-stone-100 mt-1">
                    {historySummary.count}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-sm">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Điểm trung bình</div>
                  <div className="text-2xl font-extrabold text-teal-700 dark:text-teal-400 mt-1">
                    {historySummary.avgScore.toFixed(2)} / 10
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-sm">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Điểm cao nhất</div>
                  <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                    {historySummary.bestScore.toFixed(2)} / 10
                  </div>
                </div>
              </div>

              {examHistory.length === 0 ? (
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center space-y-2">
                  <History className="w-10 h-10 text-slate-400 mx-auto" />
                  <div className="text-base font-bold text-stone-900 dark:text-stone-100">
                    Chưa có lịch sử làm đề
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Hoàn thành một đề thi thử 90 phút hoặc bài thi tốc độ 30 câu để theo dõi tiến
                    độ tại đây.
                  </p>
                </div>
              ) : (
                <>
                  {/* Desktop table */}
                  <div className="hidden md:block rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300">
                          <th className="py-3 px-4">Ngày làm</th>
                          <th className="py-3 px-4">Tên đề</th>
                          <th className="py-3 px-4">Chế độ</th>
                          <th className="py-3 px-4">Điểm (/10)</th>
                          <th className="py-3 px-4">DC–DC</th>
                          <th className="py-3 px-4">DC–AC</th>
                          <th className="py-3 px-4 text-right">Chi tiết</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                        {[...examHistory]
                          .sort(
                            (a, b) =>
                              new Date(b.completedAt).getTime() -
                              new Date(a.completedAt).getTime(),
                          )
                          .map((att) => (
                            <tr
                              key={att.id}
                              className="hover:bg-slate-50/70 dark:hover:bg-slate-800/50 text-stone-900 dark:text-stone-100"
                            >
                              <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                                {formatDateVi(att.completedAt)}
                              </td>
                              <td className="py-3 px-4 font-semibold">{att.examTitle}</td>
                              <td className="py-3 px-4">
                                <span
                                  className={`text-xs font-semibold px-2 py-0.5 rounded border ${
                                    att.mode === 'exam'
                                      ? 'bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700'
                                      : 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800'
                                  }`}
                                >
                                  {att.mode === 'exam' ? 'Thi thật' : 'Luyện tập'}
                                </span>
                              </td>
                              <td className="py-3 px-4 font-bold">
                                <span
                                  className={
                                    att.score10 >= 6
                                      ? 'text-emerald-600 dark:text-emerald-400'
                                      : 'text-amber-600 dark:text-amber-400'
                                  }
                                >
                                  {att.score10.toFixed(2)}
                                </span>{' '}
                                <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                                  ({att.correctCount}/{att.totalCount})
                                </span>
                              </td>
                              <td className="py-3 px-4 text-xs font-medium">
                                {att.dcdcCorrect}/{att.dcdcTotal}
                              </td>
                              <td className="py-3 px-4 text-xs font-medium">
                                {att.dcacCorrect}/{att.dcacTotal}
                              </td>
                              <td className="py-3 px-4 text-right">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setReviewFilter('all');
                                    setInspectAttempt(att);
                                  }}
                                  className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-400 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  Xem bài
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile cards */}
                  <div className="md:hidden space-y-3">
                    {[...examHistory]
                      .sort(
                        (a, b) =>
                          new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime(),
                      )
                      .map((att) => (
                        <div
                          key={att.id}
                          className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
                                {att.examTitle}
                              </div>
                              <div className="text-xs text-slate-500 dark:text-slate-400">
                                {formatDateVi(att.completedAt)} •{' '}
                                {att.mode === 'exam' ? 'Thi thật' : 'Luyện tập'}
                              </div>
                            </div>
                            <div
                              className={`text-lg font-extrabold ${
                                att.score10 >= 6
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-amber-600 dark:text-amber-400'
                              }`}
                            >
                              {att.score10.toFixed(2)}đ
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-200 dark:border-slate-800">
                            <span>
                              DC–DC: {att.dcdcCorrect}/{att.dcdcTotal} • DC–AC: {att.dcacCorrect}/
                              {att.dcacTotal}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setReviewFilter('all');
                                setInspectAttempt(att);
                              }}
                              className="inline-flex items-center gap-1 font-semibold text-teal-700 dark:text-teal-400 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              Xem chi tiết
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default ExamRoom;
