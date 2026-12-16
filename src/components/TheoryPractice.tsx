import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Filter,
  Flame,
  LayoutGrid,
  Lightbulb,
  List,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { ALL_QUESTIONS } from '../data';
import { useStudyStore } from '../hooks/useStudyStore';
import { ChapterId, FrequencyLevel, Question } from '../types';
import { FigureViewer } from './FigureViewer';
import { MathText } from './MathText';

export interface TheoryPracticeProps {
  initialMode?: 'all' | 'top20' | 'speed30' | 'wrong';
  onClearInitialMode?: () => void;
}

type PracticeMode = 'all' | 'top20' | 'speed30' | 'wrong';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;
const SPEED_DURATION_SECONDS = 15 * 60;

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getFrequencyBadgeClass(freq: FrequencyLevel): string {
  switch (freq) {
    case 'Rất hay ra':
      return 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800';
    case 'Hay ra':
      return 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800';
    case 'Đã ra':
      return 'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800';
  }
}

function getChapterBadgeClass(chapter: ChapterId): string {
  return chapter === 'DC-DC'
    ? 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800'
    : 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800';
}

function buildSpeed30Pool(theoryQuestions: Question[]): Question[] {
  const priorityScore = (f: FrequencyLevel) =>
    f === 'Rất hay ra' ? 3 : f === 'Hay ra' ? 2 : 1;

  const shuffle = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const dcdc = shuffle(
    theoryQuestions
      .filter((q) => q.chapter === 'DC-DC')
      .sort((a, b) => priorityScore(b.frequency) - priorityScore(a.frequency)),
  );
  const dcac = shuffle(
    theoryQuestions
      .filter((q) => q.chapter === 'DC-AC')
      .sort((a, b) => priorityScore(b.frequency) - priorityScore(a.frequency)),
  );

  // Bias toward high-frequency questions while keeping random variety
  const pickWeighted = (pool: Question[], count: number) => {
    const high = pool.filter((q) => q.frequency === 'Rất hay ra');
    const med = pool.filter((q) => q.frequency === 'Hay ra');
    const low = pool.filter((q) => q.frequency === 'Đã ra');
    const combined = [...shuffle(high), ...shuffle(med), ...shuffle(low)];
    return combined.slice(0, count);
  };

  const chosen = [...pickWeighted(dcdc, 15), ...pickWeighted(dcac, 15)];
  return shuffle(chosen);
}

export function TheoryPractice({
  initialMode,
  onClearInitialMode,
}: TheoryPracticeProps) {
  const {
    directAnswers,
    wrongIds,
    bookmarkedIds,
    recordDirectAnswer,
    clearDirectAnswer,
    recordExamResult,
    toggleBookmark,
  } = useStudyStore();

  const theoryQuestions = useMemo(
    () => ALL_QUESTIONS.filter((q) => q.kind === 'theory'),
    [],
  );

  const [mode, setMode] = useState<PracticeMode>(initialMode ?? 'all');
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterId>('all');
  const [freqFilter, setFreqFilter] = useState<'all' | FrequencyLevel>('all');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'unanswered' | 'wrong' | 'bookmarked'
  >('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewLayout, setViewLayout] = useState<'focus' | 'list'>('focus');
  const [focusIndex, setFocusIndex] = useState(0);

  // Keep wrong-mode session snapshot so fixed items don't vanish before reading explanation
  const [wrongSessionIds, setWrongSessionIds] = useState<string[]>([]);

  // Speed 30 (15 min) state
  const [speedPhase, setSpeedPhase] = useState<'ready' | 'running' | 'finished'>('ready');
  const [speedQuestions, setSpeedQuestions] = useState<Question[]>([]);
  const [speedAnswers, setSpeedAnswers] = useState<Record<string, number>>({});
  const [speedIndex, setSpeedIndex] = useState(0);
  const [speedSecondsLeft, setSpeedSecondsLeft] = useState(SPEED_DURATION_SECONDS);
  const [speedElapsed, setSpeedElapsed] = useState(0);
  const [speedConfirmSubmit, setSpeedConfirmSubmit] = useState(false);

  // Handle initialMode prop
  useEffect(() => {
    if (!initialMode) return;
    setMode(initialMode);
    setFocusIndex(0);
    if (initialMode === 'wrong') {
      const theoryWrong = theoryQuestions
        .filter((q) => wrongIds.includes(q.id))
        .map((q) => q.id);
      setWrongSessionIds(theoryWrong);
    }
    if (initialMode === 'speed30') {
      setSpeedPhase('ready');
    }
    onClearInitialMode?.();
  }, [initialMode, onClearInitialMode, theoryQuestions, wrongIds]);

  const handleSelectMode = (nextMode: PracticeMode) => {
    setMode(nextMode);
    setFocusIndex(0);
    if (nextMode === 'wrong') {
      const theoryWrong = theoryQuestions
        .filter((q) => wrongIds.includes(q.id))
        .map((q) => q.id);
      setWrongSessionIds(theoryWrong);
    }
  };

  // Top 20 highest-priority Rất hay ra theory questions
  const top20Questions = useMemo(() => {
    const priority = (q: Question) => {
      const f = q.frequency === 'Rất hay ra' ? 0 : q.frequency === 'Hay ra' ? 1 : 2;
      return f * 10 + q.roadmapDay;
    };
    return [...theoryQuestions]
      .sort((a, b) => {
        const diff = priority(a) - priority(b);
        return diff !== 0 ? diff : a.syllabusCode.localeCompare(b.syllabusCode);
      })
      .slice(0, 20);
  }, [theoryQuestions]);

  // Filtered questions for current direct practice mode
  const activeQuestions = useMemo(() => {
    if (mode === 'top20') return top20Questions;
    if (mode === 'wrong') {
      const idSet = new Set(
        wrongSessionIds.length > 0
          ? wrongSessionIds
          : theoryQuestions.filter((q) => wrongIds.includes(q.id)).map((q) => q.id),
      );
      return theoryQuestions.filter((q) => idSet.has(q.id));
    }

    // mode === 'all'
    const query = searchTerm.trim().toLowerCase();
    return theoryQuestions.filter((q) => {
      if (chapterFilter !== 'all' && q.chapter !== chapterFilter) return false;
      if (freqFilter !== 'all' && q.frequency !== freqFilter) return false;
      if (statusFilter === 'unanswered' && directAnswers[q.id] !== undefined) return false;
      if (statusFilter === 'wrong' && !wrongIds.includes(q.id)) return false;
      if (statusFilter === 'bookmarked' && !bookmarkedIds.includes(q.id)) return false;
      if (query) {
        const hay = `${q.syllabusCode} ${q.subtopic} ${q.prompt}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [
    mode,
    top20Questions,
    wrongSessionIds,
    theoryQuestions,
    wrongIds,
    chapterFilter,
    freqFilter,
    statusFilter,
    directAnswers,
    bookmarkedIds,
    searchTerm,
  ]);

  // Clamp focusIndex when list shrinks
  useEffect(() => {
    if (focusIndex >= activeQuestions.length && activeQuestions.length > 0) {
      setFocusIndex(activeQuestions.length - 1);
    }
  }, [activeQuestions.length, focusIndex]);

  // Summary counts for theory questions
  const theoryStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    let wrongCount = 0;
    for (const q of theoryQuestions) {
      if (wrongIds.includes(q.id)) wrongCount++;
      const ans = directAnswers[q.id];
      if (ans !== undefined) {
        answered++;
        if (ans === q.correctIndex) correct++;
      }
    }
    return { total: theoryQuestions.length, answered, correct, wrongCount };
  }, [theoryQuestions, directAnswers, wrongIds]);

  // Speed 30 countdown timer
  const finishSpeedQuiz = () => {
    if (speedPhase !== 'running') return;
    const elapsed = SPEED_DURATION_SECONDS - speedSecondsLeft;
    setSpeedElapsed(elapsed);
    setSpeedPhase('finished');
    setSpeedConfirmSubmit(false);

    let correctCount = 0;
    let dcdcCorrect = 0;
    let dcdcTotal = 0;
    let dcacCorrect = 0;
    let dcacTotal = 0;
    const questionResults: Array<{ questionId: string; isCorrect: boolean }> = [];

    for (const q of speedQuestions) {
      const picked = speedAnswers[q.id];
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

    const totalCount = speedQuestions.length || 30;
    const score10 = Number(((correctCount / totalCount) * 10).toFixed(2));

    recordExamResult(
      {
        id: `speed30-${Date.now()}`,
        examId: 'theory-speed-30',
        examTitle: 'Thi tốc độ Lý thuyết 30 câu (15 phút)',
        mode: 'exam',
        completedAt: new Date().toISOString(),
        durationSeconds: elapsed,
        score10,
        correctCount,
        totalCount,
        dcdcCorrect,
        dcdcTotal,
        dcacCorrect,
        dcacTotal,
        answers: speedAnswers,
      },
      questionResults,
    );
  };

  useEffect(() => {
    if (mode !== 'speed30' || speedPhase !== 'running') return;
    const timer = window.setInterval(() => {
      setSpeedSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, speedPhase]);

  // Auto-submit when timer hits 0
  useEffect(() => {
    if (mode === 'speed30' && speedPhase === 'running' && speedSecondsLeft === 0) {
      finishSpeedQuiz();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speedSecondsLeft, mode, speedPhase]);

  const startSpeedQuiz = () => {
    const pool = buildSpeed30Pool(theoryQuestions);
    setSpeedQuestions(pool);
    setSpeedAnswers({});
    setSpeedIndex(0);
    setSpeedSecondsLeft(SPEED_DURATION_SECONDS);
    setSpeedElapsed(0);
    setSpeedConfirmSubmit(false);
    setSpeedPhase('running');
  };

  const renderQuestionCard = (q: Question, displayIndex?: number) => {
    const selected = directAnswers[q.id];
    const isAnswered = selected !== undefined;
    const isCorrect = isAnswered && selected === q.correctIndex;
    const isBookmarked = bookmarkedIds.includes(q.id);
    const isInWrong = wrongIds.includes(q.id);

    return (
      <div
        key={q.id}
        className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm transition-colors"
      >
        {/* Header badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {displayIndex !== undefined && (
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700">
                #{displayIndex + 1}
              </span>
            )}
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-slate-900 text-white dark:bg-slate-700 dark:text-slate-100">
              {q.syllabusCode}
            </span>
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-md border ${getChapterBadgeClass(q.chapter)}`}
            >
              {q.chapter}
            </span>
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-md border ${getFrequencyBadgeClass(q.frequency)}`}
            >
              {q.frequency}
            </span>
            {mode === 'wrong' && !isInWrong && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Đã khắc phục
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isAnswered && (
              <button
                type="button"
                onClick={() => clearDirectAnswer(q.id)}
                className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                title="Xóa lựa chọn để làm lại câu này"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Làm lại câu này
              </button>
            )}
            <button
              type="button"
              onClick={() => toggleBookmark(q.id)}
              className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/50 dark:border-amber-700 dark:text-amber-300'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
              aria-label="Đánh dấu câu hỏi"
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">{isBookmarked ? 'Đã lưu' : 'Đánh dấu'}</span>
            </button>
          </div>
        </div>

        {/* Subtopic */}
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
          Chủ đề: {q.subtopic}
        </div>

        {/* Prompt */}
        <div className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-100 leading-relaxed mb-4">
          <MathText text={q.prompt} />
        </div>

        {/* Figure if any */}
        {q.figureId && (
          <div className="mb-4">
            <FigureViewer figureId={q.figureId} compact />
          </div>
        )}

        {/* Options A/B/C/D */}
        <div className="grid grid-cols-1 gap-2.5">
          {q.options.map((opt, idx) => {
            const isSelected = selected === idx;
            const isCorrectOption = q.correctIndex === idx;

            let optionClasses =
              'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70 text-stone-800 dark:text-stone-100 hover:border-teal-400 dark:hover:border-teal-500 hover:bg-teal-50/50 dark:hover:bg-teal-950/30';

            if (isAnswered) {
              if (isCorrectOption) {
                optionClasses =
                  'border-emerald-500 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 ring-1 ring-emerald-500/40';
              } else if (isSelected && !isCorrectOption) {
                optionClasses =
                  'border-rose-500 dark:border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100 ring-1 ring-rose-500/40';
              } else {
                optionClasses =
                  'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400 opacity-75';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => recordDirectAnswer(q.id, idx, idx === q.correctIndex)}
                className={`w-full text-left rounded-lg border px-3.5 py-2.5 transition-all flex items-start gap-3 ${
                  isAnswered ? 'cursor-default' : 'cursor-pointer'
                } ${optionClasses}`}
              >
                <span
                  className={`shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center border mt-0.5 ${
                    isAnswered && isCorrectOption
                      ? 'bg-emerald-600 text-white border-emerald-600 dark:bg-emerald-500 dark:border-emerald-500'
                      : isAnswered && isSelected && !isCorrectOption
                        ? 'bg-rose-600 text-white border-rose-600 dark:bg-rose-500 dark:border-rose-500'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600'
                  }`}
                >
                  {OPTION_LABELS[idx]}
                </span>
                <span className="flex-1 text-sm leading-relaxed">
                  <MathText text={opt} />
                </span>
                {isAnswered && isCorrectOption && (
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
                )}
                {isAnswered && isSelected && !isCorrectOption && (
                  <XCircle className="w-5 h-5 shrink-0 text-rose-600 dark:text-rose-400 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation & Tip */}
        {isAnswered && (
          <div className="mt-4 space-y-3">
            <div
              className={`rounded-lg border p-3.5 text-sm ${
                isCorrect
                  ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950 dark:bg-emerald-950/30 dark:border-emerald-800 dark:text-emerald-100'
                  : 'bg-rose-50/80 border-rose-200 text-rose-950 dark:bg-rose-950/30 dark:border-rose-800 dark:text-rose-100'
              }`}
            >
              <div className="font-semibold mb-1.5 flex items-center gap-1.5">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Chính xác! Đáp án đúng là {OPTION_LABELS[q.correctIndex]}.</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                    <span>
                      Chưa đúng (bạn chọn {OPTION_LABELS[selected]}). Đáp án đúng là{' '}
                      {OPTION_LABELS[q.correctIndex]}.
                    </span>
                  </>
                )}
              </div>
              <div className="leading-relaxed text-stone-800 dark:text-stone-200">
                <MathText text={q.explanation} />
              </div>
            </div>

            {q.tip && (
              <div className="rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50/80 dark:bg-amber-950/30 p-3 text-sm text-amber-950 dark:text-amber-100 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
                <div>
                  <span className="font-semibold">Mẹo nhớ nhanh: </span>
                  <MathText text={q.tip} />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Header & Summary */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100">
              Ôn Lý thuyết Active Recall (100 câu đề cương)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              Phủ kín mã [001]–[050] (DC–DC) và [051]–[100] (DC–AC). Chọn đáp án để chấm điểm,
              xem giải thích KaTeX và mẹo ghi nhớ tức thì.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-semibold">
              Đã làm: {theoryStats.answered}/{theoryStats.total}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold">
              Đúng: {theoryStats.correct}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800 font-semibold">
              Câu sai: {theoryStats.wrongCount}
            </span>
          </div>
        </div>

        {/* 4 Mode Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mt-4">
          <button
            type="button"
            onClick={() => handleSelectMode('all')}
            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
              mode === 'all'
                ? 'bg-teal-600 border-teal-600 text-white dark:bg-teal-600 dark:border-teal-500 shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-stone-800 dark:text-stone-100 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <LayoutGrid className="w-4 h-4 shrink-0" />
            <div>
              <div className="text-sm font-semibold">Tất cả 100 câu</div>
              <div
                className={`text-xs ${mode === 'all' ? 'text-teal-100' : 'text-slate-500 dark:text-slate-400'}`}
              >
                Lọc theo chương, tần suất
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleSelectMode('top20')}
            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
              mode === 'top20'
                ? 'bg-teal-600 border-teal-600 text-white dark:bg-teal-600 dark:border-teal-500 shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-stone-800 dark:text-stone-100 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <Flame className="w-4 h-4 shrink-0" />
            <div>
              <div className="text-sm font-semibold">Luyện nhanh Top 20 hay ra</div>
              <div
                className={`text-xs ${mode === 'top20' ? 'text-teal-100' : 'text-slate-500 dark:text-slate-400'}`}
              >
                Ưu tiên câu Rất hay ra
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleSelectMode('speed30')}
            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
              mode === 'speed30'
                ? 'bg-teal-600 border-teal-600 text-white dark:bg-teal-600 dark:border-teal-500 shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-stone-800 dark:text-stone-100 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <Zap className="w-4 h-4 shrink-0" />
            <div>
              <div className="text-sm font-semibold">Thi tốc độ 30 câu (15 phút)</div>
              <div
                className={`text-xs ${mode === 'speed30' ? 'text-teal-100' : 'text-slate-500 dark:text-slate-400'}`}
              >
                Tính giờ, chấm điểm &amp; cập nhật sai
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleSelectMode('wrong')}
            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
              mode === 'wrong'
                ? 'bg-teal-600 border-teal-600 text-white dark:bg-teal-600 dark:border-teal-500 shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-stone-800 dark:text-stone-100 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <div>
              <div className="text-sm font-semibold">
                Ôn câu lý thuyết làm sai ({theoryStats.wrongCount})
              </div>
              <div
                className={`text-xs ${mode === 'wrong' ? 'text-teal-100' : 'text-slate-500 dark:text-slate-400'}`}
              >
                Làm đúng để gỡ khỏi kho sai
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* SPEED 30 MODE */}
      {mode === 'speed30' ? (
        <div className="space-y-4">
          {speedPhase === 'ready' && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 text-center space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 flex items-center justify-center mx-auto">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                  Thử thách Thi tốc độ Lý thuyết: 30 câu / 15 phút
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto mt-1">
                  Hệ thống chọn ngẫu nhiên 30 câu lý thuyết cân bằng giữa DC–DC (15 câu) và DC–AC
                  (15 câu), ưu tiên các câu hay ra. Kết quả được chấm khi hết giờ hoặc khi bạn
                  nộp bài và tự động cập nhật kho câu làm sai.
                </p>
              </div>
              <button
                type="button"
                onClick={startSpeedQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-teal-600 dark:hover:bg-teal-500 text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4" />
                Bắt đầu tính giờ (15:00)
              </button>
            </div>
          )}

          {speedPhase === 'running' && speedQuestions.length > 0 && (
            <div className="space-y-4">
              {/* Timer & Controls */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm sticky top-2 z-10">
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-sm font-bold border ${
                      speedSecondsLeft <= 60
                        ? 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-700'
                        : speedSecondsLeft <= 180
                          ? 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-700'
                          : 'bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                    {formatTime(speedSecondsLeft)}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
                    Đã chọn: {Object.keys(speedAnswers).length}/{speedQuestions.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {!speedConfirmSubmit ? (
                    <button
                      type="button"
                      onClick={() => setSpeedConfirmSubmit(true)}
                      className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Nộp bài
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 px-3 py-1.5 rounded-lg">
                      <span className="text-xs font-medium text-amber-900 dark:text-amber-200">
                        Xác nhận nộp?
                      </span>
                      <button
                        type="button"
                        onClick={finishSpeedQuiz}
                        className="px-2.5 py-1 rounded bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold cursor-pointer"
                      >
                        Nộp ngay
                      </button>
                      <button
                        type="button"
                        onClick={() => setSpeedConfirmSubmit(false)}
                        className="px-2.5 py-1 rounded bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 text-xs font-medium cursor-pointer"
                      >
                        Hủy
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Navigator 1..30 */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 shadow-sm">
                <div className="flex flex-wrap gap-1.5">
                  {speedQuestions.map((q, idx) => {
                    const answered = speedAnswers[q.id] !== undefined;
                    const active = idx === speedIndex;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setSpeedIndex(idx)}
                        className={`w-8 h-8 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'ring-2 ring-teal-500 border-teal-600 bg-teal-600 text-white'
                            : answered
                              ? 'bg-teal-50 border-teal-300 text-teal-800 dark:bg-teal-950/60 dark:border-teal-700 dark:text-teal-300'
                              : 'bg-slate-50 border-slate-200 text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Speed Question */}
              {(() => {
                const q = speedQuestions[speedIndex];
                const picked = speedAnswers[q.id];
                const isBookmarked = bookmarkedIds.includes(q.id);
                return (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-stone-900 dark:text-stone-100">
                          Câu {speedIndex + 1} / {speedQuestions.length}
                        </span>
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-white dark:bg-slate-700">
                          {q.syllabusCode}
                        </span>
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded border ${getChapterBadgeClass(q.chapter)}`}
                        >
                          {q.chapter}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(q.id)}
                        className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border cursor-pointer ${
                          isBookmarked
                            ? 'bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/50 dark:border-amber-700 dark:text-amber-300'
                            : 'bg-white border-slate-200 text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                        <span>{isBookmarked ? 'Đã lưu' : 'Đánh dấu'}</span>
                      </button>
                    </div>

                    <div className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-100 leading-relaxed">
                      <MathText text={q.prompt} />
                    </div>

                    {q.figureId && <FigureViewer figureId={q.figureId} compact />}

                    <div className="grid grid-cols-1 gap-2.5">
                      {q.options.map((opt, idx) => {
                        const active = picked === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setSpeedAnswers((prev) => ({ ...prev, [q.id]: idx }))
                            }
                            className={`w-full text-left rounded-lg border px-3.5 py-2.5 flex items-start gap-3 transition-colors cursor-pointer ${
                              active
                                ? 'border-teal-600 bg-teal-50 text-teal-950 dark:border-teal-500 dark:bg-teal-950/50 dark:text-teal-100 ring-1 ring-teal-500/40'
                                : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70 text-stone-800 dark:text-stone-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            <span
                              className={`shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center border mt-0.5 ${
                                active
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

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
                      <button
                        type="button"
                        disabled={speedIndex === 0}
                        onClick={() => setSpeedIndex((i) => Math.max(0, i - 1))}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Câu trước
                      </button>
                      <button
                        type="button"
                        disabled={speedIndex === speedQuestions.length - 1}
                        onClick={() =>
                          setSpeedIndex((i) => Math.min(speedQuestions.length - 1, i + 1))
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-700 text-white text-sm font-medium disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                      >
                        Câu tiếp
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {speedPhase === 'finished' && (
            <div className="space-y-4">
              {(() => {
                const total = speedQuestions.length || 30;
                const correctCount = speedQuestions.filter(
                  (q) => speedAnswers[q.id] === q.correctIndex,
                ).length;
                const score10 = ((correctCount / total) * 10).toFixed(2);
                const dcdcQs = speedQuestions.filter((q) => q.chapter === 'DC-DC');
                const dcacQs = speedQuestions.filter((q) => q.chapter === 'DC-AC');
                const dcdcOk = dcdcQs.filter(
                  (q) => speedAnswers[q.id] === q.correctIndex,
                ).length;
                const dcacOk = dcacQs.filter(
                  (q) => speedAnswers[q.id] === q.correctIndex,
                ).length;

                return (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 flex items-center justify-center">
                          <Trophy className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                            Kết quả Thi tốc độ 30 câu
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                            Thời gian làm bài: {formatTime(speedElapsed)} • Đã cập nhật kho câu
                            làm sai
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-2xl font-extrabold text-teal-700 dark:text-teal-400">
                            {score10} / 10
                          </div>
                          <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                            Đúng {correctCount}/{total} câu
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={startSpeedQuiz}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold cursor-pointer"
                        >
                          <RotateCcw className="w-4 h-4" />
                          Thi lại lượt mới
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                      <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-3 border border-slate-200 dark:border-slate-700">
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          Chương 1 (DC–DC)
                        </div>
                        <div className="text-base font-bold text-stone-900 dark:text-stone-100">
                          {dcdcOk} / {dcdcQs.length} câu đúng
                        </div>
                      </div>
                      <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-3 border border-slate-200 dark:border-slate-700">
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          Chương 2 (DC–AC)
                        </div>
                        <div className="text-base font-bold text-stone-900 dark:text-stone-100">
                          {dcacOk} / {dcacQs.length} câu đúng
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Full Review */}
              <div className="space-y-3">
                {speedQuestions.map((q, idx) => {
                  const picked = speedAnswers[q.id];
                  const isRight = picked === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className={`rounded-xl border p-4 bg-white dark:bg-slate-900 ${
                        isRight
                          ? 'border-emerald-200 dark:border-emerald-800'
                          : 'border-rose-200 dark:border-rose-800'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                            Câu {idx + 1}
                          </span>
                          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-white dark:bg-slate-700">
                            {q.syllabusCode}
                          </span>
                          <span
                            className={`text-xs font-semibold px-2 py-0.5 rounded border ${getChapterBadgeClass(q.chapter)}`}
                          >
                            {q.chapter}
                          </span>
                        </div>
                        {isRight ? (
                          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" /> Đúng
                          </span>
                        ) : (
                          <span className="text-xs font-semibold text-rose-700 dark:text-rose-400 flex items-center gap-1">
                            <XCircle className="w-4 h-4" />{' '}
                            {picked === undefined
                              ? 'Chưa chọn'
                              : `Chọn ${OPTION_LABELS[picked]} (Đúng: ${OPTION_LABELS[q.correctIndex]})`}
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-medium text-stone-900 dark:text-stone-100 mb-2">
                        <MathText text={q.prompt} />
                      </div>
                      <div className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 font-medium mb-1.5">
                        Đáp án đúng ({OPTION_LABELS[q.correctIndex]}):{' '}
                        <MathText text={q.options[q.correctIndex]} />
                      </div>
                      <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 rounded-lg p-3 border border-slate-200 dark:border-slate-700">
                        <MathText text={q.explanation} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* DIRECT PRACTICE MODES: all | top20 | wrong */
        <div className="space-y-4">
          {/* Filter Bar for 'all' mode */}
          {mode === 'all' && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 sm:p-4 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <Filter className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  Bộ lọc câu hỏi ({activeQuestions.length} câu phù hợp)
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setViewLayout('focus')}
                    className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg border cursor-pointer ${
                      viewLayout === 'focus'
                        ? 'bg-slate-900 text-white border-slate-900 dark:bg-teal-600 dark:border-teal-600'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Từng câu
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewLayout('list')}
                    className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg border cursor-pointer ${
                      viewLayout === 'list'
                        ? 'bg-slate-900 text-white border-slate-900 dark:bg-teal-600 dark:border-teal-600'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                    Danh sách
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                <select
                  value={chapterFilter}
                  onChange={(e) => {
                    setChapterFilter(e.target.value as 'all' | ChapterId);
                    setFocusIndex(0);
                  }}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-stone-900 dark:text-stone-100 px-3 py-2 text-xs sm:text-sm"
                  aria-label="Lọc theo chương"
                >
                  <option value="all">Tất cả chương (DC-DC &amp; DC-AC)</option>
                  <option value="DC-DC">Chương 1: DC–DC ([001]–[050])</option>
                  <option value="DC-AC">Chương 2: DC–AC ([051]–[100])</option>
                </select>

                <select
                  value={freqFilter}
                  onChange={(e) => {
                    setFreqFilter(e.target.value as 'all' | FrequencyLevel);
                    setFocusIndex(0);
                  }}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-stone-900 dark:text-stone-100 px-3 py-2 text-xs sm:text-sm"
                  aria-label="Lọc theo tần suất ra thi"
                >
                  <option value="all">Mọi mức độ hay ra</option>
                  <option value="Rất hay ra">Rất hay ra</option>
                  <option value="Hay ra">Hay ra</option>
                  <option value="Đã ra">Đã ra</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(
                      e.target.value as 'all' | 'unanswered' | 'wrong' | 'bookmarked',
                    );
                    setFocusIndex(0);
                  }}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-stone-900 dark:text-stone-100 px-3 py-2 text-xs sm:text-sm"
                  aria-label="Lọc theo trạng thái"
                >
                  <option value="all">Tất cả trạng thái</option>
                  <option value="unanswered">Chưa làm</option>
                  <option value="wrong">Đang làm sai</option>
                  <option value="bookmarked">Đã đánh dấu</option>
                </select>

                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setFocusIndex(0);
                    }}
                    placeholder="Tìm mã [001] hoặc từ khóa..."
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-stone-900 dark:text-stone-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 pl-9 pr-3 py-2 text-xs sm:text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Mode banner for top20 / wrong */}
          {mode === 'top20' && (
            <div className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/30 p-3.5 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs sm:text-sm font-medium text-rose-900 dark:text-rose-200">
                <strong>Top 20 câu lý thuyết trọng tâm nhất:</strong> Lựa chọn các câu{' '}
                <em>Rất hay ra</em> cốt lõi trong đề thi cuối kỳ EE2021.
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setViewLayout('focus')}
                  className={`text-xs font-medium px-2.5 py-1 rounded-lg border cursor-pointer ${
                    viewLayout === 'focus'
                      ? 'bg-slate-900 text-white border-slate-900 dark:bg-teal-600 dark:border-teal-600'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  Từng câu
                </button>
                <button
                  type="button"
                  onClick={() => setViewLayout('list')}
                  className={`text-xs font-medium px-2.5 py-1 rounded-lg border cursor-pointer ${
                    viewLayout === 'list'
                      ? 'bg-slate-900 text-white border-slate-900 dark:bg-teal-600 dark:border-teal-600'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  Danh sách
                </button>
              </div>
            </div>
          )}

          {mode === 'wrong' && (
            <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-3.5 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs sm:text-sm font-medium text-amber-900 dark:text-amber-200">
                Khi bạn chọn đáp án đúng cho một câu sai, câu đó sẽ tự động được gỡ khỏi{' '}
                <strong>Kho câu sai</strong>.
              </div>
              <button
                type="button"
                onClick={() => {
                  const fresh = theoryQuestions
                    .filter((q) => wrongIds.includes(q.id))
                    .map((q) => q.id);
                  setWrongSessionIds(fresh);
                  setFocusIndex(0);
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-slate-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Làm mới danh sách ({theoryStats.wrongCount})
              </button>
            </div>
          )}

          {/* Empty state */}
          {activeQuestions.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <div className="text-base font-bold text-stone-900 dark:text-stone-100">
                {mode === 'wrong'
                  ? 'Tuyệt vời! Không còn câu lý thuyết nào trong danh sách sai.'
                  : 'Không tìm thấy câu hỏi phù hợp với bộ lọc hiện tại.'}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {mode === 'wrong'
                  ? 'Hãy chuyển sang Luyện nhanh Top 20 hoặc Thi tốc độ 30 câu để tiếp tục rèn phản xạ.'
                  : 'Thử nới lỏng bộ lọc hoặc xóa từ khóa tìm kiếm.'}
              </p>
            </div>
          ) : viewLayout === 'focus' ? (
            <div className="space-y-4">
              {/* Compact Jump Strip */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 shadow-sm">
                <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
                  {activeQuestions.map((q, idx) => {
                    const ans = directAnswers[q.id];
                    const isAns = ans !== undefined;
                    const isOk = isAns && ans === q.correctIndex;
                    const isCurrent = idx === focusIndex;

                    let pillStyle =
                      'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700';
                    if (isAns) {
                      pillStyle = isOk
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                        : 'bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-700';
                    }
                    if (isCurrent) {
                      pillStyle =
                        'bg-teal-600 text-white border-teal-600 ring-2 ring-teal-400/50';
                    }

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setFocusIndex(idx)}
                        className={`px-2 py-1 rounded-md text-[11px] font-mono font-semibold border transition-all cursor-pointer ${pillStyle}`}
                      >
                        {q.syllabusCode}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Focused Card */}
              {renderQuestionCard(activeQuestions[focusIndex], focusIndex)}

              {/* Prev / Next Bar */}
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  disabled={focusIndex === 0}
                  onClick={() => setFocusIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-800 dark:text-stone-100 text-sm font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Câu trước
                </button>
                <span className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">
                  Câu {focusIndex + 1} / {activeQuestions.length}
                </span>
                <button
                  type="button"
                  disabled={focusIndex >= activeQuestions.length - 1}
                  onClick={() =>
                    setFocusIndex((i) => Math.min(activeQuestions.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  Câu tiếp theo
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {activeQuestions.map((q, idx) => renderQuestionCard(q, idx))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default TheoryPractice;
