import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpenCheck,
  CheckCircle2,
  Circle,
  Clock,
  Eye,
  EyeOff,
  FileCheck2,
  FileText,
  Filter,
  Image as ImageIcon,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { PAST_EXAMS } from '../data';
import { useStudyStore } from '../hooks/useStudyStore';
import type { PastExam, PastExamChapterTag, PastExamFigure, PastExamQuestion } from '../types';
import MathText from './MathText';

interface PastExamsViewProps {
  initialExamId?: string;
  initialQuestionId?: string;
  onClearInitial?: () => void;
}

interface LightboxImage {
  src: string;
  caption: string;
  title: string;
}

function getPastExamImageUrl(examId: string, filename: string): string {
  const baseUrl = import.meta.env.BASE_URL || './';
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${normalizedBase}past-exams/${examId}/${filename}`;
}

function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getChapterBadgeClass(tag: PastExamChapterTag): string {
  switch (tag) {
    case 'DC-DC':
      return 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200 border-teal-200 dark:border-teal-800';
    case 'DC-AC':
      return 'bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200 border-sky-200 dark:border-sky-800';
    case 'AC-AC':
    case 'DC-DC cách ly':
      return 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800';
    default:
      return 'bg-slate-100 text-stone-700 dark:bg-slate-800 dark:text-stone-300 border-slate-200 dark:border-slate-700';
  }
}

interface FigureGridProps {
  examId: string;
  examTitle: string;
  figures: PastExamFigure[];
  onZoom: (img: LightboxImage) => void;
}

const PastExamFigureGrid: React.FC<FigureGridProps> = ({ examId, examTitle, figures, onZoom }) => {
  const [errorMap, setErrorMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setErrorMap({});
  }, [examId, figures]);

  if (figures.length === 0) return null;

  return (
    <div className={`grid gap-3 ${figures.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
      {figures.map((fig, idx) => {
        const src = getPastExamImageUrl(examId, fig.filename);
        const failed = Boolean(errorMap[fig.filename]);
        return (
          <figure
            key={`${fig.filename}-${idx}`}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-xs"
          >
            <div className="flex items-center justify-between gap-2 px-3 py-1.5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80">
              <span className="text-[11px] font-semibold text-stone-700 dark:text-stone-300 truncate">
                {fig.isAnswerFigure ? 'Hình lời giải / Dạng sóng' : 'Hình đề bài'}
              </span>
              <button
                type="button"
                onClick={() => onZoom({ src, caption: fig.caption, title: examTitle })}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 hover:bg-teal-100 dark:hover:bg-teal-900/70 border border-teal-200 dark:border-teal-800 transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3 h-3" />
                Phóng to
              </button>
            </div>
            <button
              type="button"
              onClick={() => onZoom({ src, caption: fig.caption, title: examTitle })}
              className="w-full block bg-white p-2 sm:p-3 cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              title="Nhấn để phóng to hình"
            >
              {failed ? (
                <div className="flex flex-col items-center justify-center py-6 text-stone-500 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                  <ImageIcon className="w-6 h-6 mb-1.5 opacity-60" />
                  <span className="text-xs">Không tải được hình: {fig.filename}</span>
                </div>
              ) : (
                <img
                  src={src}
                  alt={fig.caption}
                  loading="lazy"
                  onError={() => setErrorMap((prev) => ({ ...prev, [fig.filename]: true }))}
                  className="mx-auto max-h-64 w-auto object-contain"
                />
              )}
            </button>
            <figcaption className="px-3 py-2 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-xs text-stone-700 dark:text-stone-300">
              {fig.caption}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
};

export const PastExamsView: React.FC<PastExamsViewProps> = ({
  initialExamId,
  initialQuestionId,
  onClearInitial,
}) => {
  const {
    pastExamProgress,
    togglePastExamSubCheck,
    setPastExamSelfScore,
    togglePastExamCompleted,
  } = useStudyStore();

  const [selectedExamId, setSelectedExamId] = useState<string>(() => {
    if (initialExamId && (PAST_EXAMS as PastExam[]).some((e) => e.id === initialExamId)) {
      return initialExamId;
    }
    return PAST_EXAMS[0]?.id ?? '';
  });

  const [onlyInSyllabus, setOnlyInSyllabus] = useState(false);
  const [openAnswerIds, setOpenAnswerIds] = useState<Record<string, boolean>>({});
  const [highlightedQuestionId, setHighlightedQuestionId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);

  const selectedExam = useMemo<PastExam | undefined>(
    () => (PAST_EXAMS as PastExam[]).find((e) => e.id === selectedExamId) ?? PAST_EXAMS[0],
    [selectedExamId]
  );

  // Countdown timer per exam
  const [secondsLeft, setSecondsLeft] = useState<number>(() =>
    (selectedExam?.durationMinutes ?? 90) * 60
  );
  const [timerRunning, setTimerRunning] = useState(false);

  // Sync timer and open answers when switching exam
  useEffect(() => {
    if (!selectedExam) return;
    setSecondsLeft(selectedExam.durationMinutes * 60);
    setTimerRunning(false);
    setOpenAnswerIds({});
  }, [selectedExam?.id, selectedExam?.durationMinutes]);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  // Handle jump from Analytics
  useEffect(() => {
    if (!initialExamId) return;
    const targetExam = (PAST_EXAMS as PastExam[]).find((e) => e.id === initialExamId);
    if (!targetExam) return;
    setSelectedExamId(targetExam.id);

    if (initialQuestionId) {
      const targetQ = targetExam.questions.find((q) => q.id === initialQuestionId);
      if (targetQ && !targetQ.inCurrentSyllabus) {
        setOnlyInSyllabus(false);
      }
      setHighlightedQuestionId(initialQuestionId);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(`past-q-${initialQuestionId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        onClearInitial?.();
      }, 120);
      return () => window.clearTimeout(timer);
    } else {
      onClearInitial?.();
    }
  }, [initialExamId, initialQuestionId, onClearInitial]);

  // Lightbox Escape key
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  if (PAST_EXAMS.length === 0 || !selectedExam) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center">
        <FileText className="w-10 h-10 mx-auto text-stone-400 mb-3" />
        <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
          Chưa có dữ liệu đề thi thật
        </h2>
        <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
          Dữ liệu 12 đề thi thật HK152–HK231 đang được nạp vào hệ thống.
        </p>
      </div>
    );
  }

  const examProgress = pastExamProgress[selectedExam.id] ?? {
    checkedSubKeys: [],
    selfScores: {},
    completed: false,
    lastVisitedAt: '',
  };

  const checkedSet = new Set(examProgress.checkedSubKeys);

  const visibleQuestions = onlyInSyllabus
    ? selectedExam.questions.filter((q) => q.inCurrentSyllabus)
    : selectedExam.questions;

  const totalExamPoints = selectedExam.questions.reduce((s, q) => s + q.points, 0);
  const inSyllabusPoints = selectedExam.questions
    .filter((q) => q.inCurrentSyllabus)
    .reduce((s, q) => s + q.points, 0);
  const inSyllabusCount = selectedExam.questions.filter((q) => q.inCurrentSyllabus).length;

  const selfScoreTotal = selectedExam.questions.reduce(
    (s, q) => s + (examProgress.selfScores[q.id] ?? 0),
    0
  );

  const allVisibleAnswersOpen =
    visibleQuestions.length > 0 && visibleQuestions.every((q) => Boolean(openAnswerIds[q.id]));

  const toggleAllAnswers = () => {
    if (allVisibleAnswersOpen) {
      setOpenAnswerIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const q of selectedExam.questions) {
        next[q.id] = true;
      }
      setOpenAnswerIds(next);
    }
  };

  const completedExamsCount = (PAST_EXAMS as PastExam[]).filter(
    (e) => pastExamProgress[e.id]?.completed
  ).length;

  return (
    <div className="space-y-5">
      {/* Top Overview Bar */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 mb-1.5">
              <FileCheck2 className="w-3.5 h-3.5" />
              Kho Đề thi thật ĐHBK TP.HCM (HK152 – HK231)
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100">
              {PAST_EXAMS.length} Đề thi Cuối kỳ chính thức &amp; Đáp án chi tiết
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-0.5">
              Giữ nguyên 100% nguyên văn đề gốc, có gắn nhãn phạm vi đề cương kỳ này (DC–DC &amp; DC–AC) và ảnh sơ đồ cắt trực tiếp từ PDF đề thi.
            </p>
          </div>
          <div className="shrink-0 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-4 py-2.5 text-xs space-y-1">
            <div className="flex items-center justify-between gap-4 text-stone-600 dark:text-stone-300">
              <span>Đã hoàn thành:</span>
              <span className="font-bold text-teal-700 dark:text-teal-300">
                {completedExamsCount} / {PAST_EXAMS.length} đề
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 text-stone-600 dark:text-stone-300">
              <span>Đang xem:</span>
              <span className="font-bold text-stone-900 dark:text-stone-100">
                {selectedExam.shortCode}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split: Exam Selector (Left / Top) + Exam Paper (Right) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Exam Selector */}
        <aside className="xl:col-span-4 space-y-2.5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 sm:p-4 shadow-xs space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
                Danh sách 12 đề thi ({PAST_EXAMS.length})
              </h3>
              <span className="text-[11px] text-stone-500 dark:text-stone-400">
                Mới nhất → Cũ nhất
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2 max-h-[340px] xl:max-h-[75vh] overflow-y-auto pr-0.5">
              {(PAST_EXAMS as PastExam[]).map((exam) => {
                const isSelected = exam.id === selectedExam.id;
                const prog = pastExamProgress[exam.id];
                const inSyl = exam.questions.filter((q) => q.inCurrentSyllabus).length;
                const examMaxPts = exam.questions.reduce((s, q) => s + q.points, 0);
                const scored = prog
                  ? exam.questions.reduce((s, q) => s + (prog.selfScores[q.id] ?? 0), 0)
                  : 0;

                return (
                  <button
                    key={exam.id}
                    type="button"
                    onClick={() => setSelectedExamId(exam.id)}
                    className={`w-full text-left rounded-xl border p-3 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-teal-500 dark:border-teal-400 bg-teal-50/80 dark:bg-teal-950/50 ring-1 ring-teal-500/40 shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100">
                        {prog?.completed && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        )}
                        {exam.shortCode}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                          exam.hasOfficialKey
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800'
                            : 'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800'
                        }`}
                      >
                        {exam.hasOfficialKey ? 'ĐA chính thức' : 'Lời giải kiểm chứng'}
                      </span>
                    </div>

                    <div className="text-xs text-stone-600 dark:text-stone-400 mt-1 truncate">
                      {exam.semester}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-1.5 mt-2 text-[11px] text-stone-500 dark:text-stone-400">
                      <span>
                        {exam.examDate} · {exam.durationMinutes}p
                      </span>
                      <span className="font-semibold text-teal-700 dark:text-teal-300">
                        {inSyl}/{exam.questions.length} câu ĐC
                      </span>
                    </div>

                    {scored > 0 && (
                      <div className="mt-1.5 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                        Tự chấm: {scored.toFixed(2).replace(/\.00$/, '')}/{examMaxPts} đ
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Exam Paper Detail */}
        <div className="xl:col-span-8 space-y-4">
          {/* Paper Header (HCMUT style) */}
          <section className="rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
            <div className="bg-[#0f3460] dark:bg-slate-800 text-white px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-700">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-teal-300">
                    Trường ĐH Bách Khoa – ĐHQG TP.HCM · Khoa Điện – Điện Tử
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {selectedExam.semester} ({selectedExam.shortCode})
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-200">
                    <span>Ngày thi: {selectedExam.examDate}</span>
                    <span>·</span>
                    <span>Thời gian: {selectedExam.durationMinutes} phút</span>
                    <span>·</span>
                    <span>
                      Trong ĐC kỳ này: {inSyllabusCount}/{selectedExam.questions.length} câu (
                      {inSyllabusPoints.toFixed(1).replace(/\.0$/, '')}/{totalExamPoints} điểm)
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => togglePastExamCompleted(selectedExam.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    examProgress.completed
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 hover:bg-emerald-400'
                      : 'bg-white/10 text-white border-white/25 hover:bg-white/20'
                  }`}
                >
                  {examProgress.completed ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Đã hoàn thành đề này
                    </>
                  ) : (
                    <>
                      <Circle className="w-4 h-4" />
                      Đánh dấu hoàn thành
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Header Notes */}
            {selectedExam.headerNotes.length > 0 && (
              <div className="px-4 sm:px-6 py-3 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                  Quy định &amp; Ghi chú trên đề gốc
                </div>
                <ul className="list-disc pl-4 space-y-0.5 text-xs text-stone-700 dark:text-stone-300">
                  {selectedExam.headerNotes.map((note, idx) => (
                    <li key={idx}>
                      <MathText text={note} />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Controls Bar: Timer, Syllabus Filter, Show All Answers, Self Score */}
            <div className="px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900">
              {/* Timer */}
              <div className="flex flex-wrap items-center gap-2">
                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold border ${
                    secondsLeft <= 300 && timerRunning
                      ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-700'
                      : 'bg-slate-100 text-stone-900 border-slate-200 dark:bg-slate-800 dark:text-stone-100 dark:border-slate-700'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                  <span>{formatClock(secondsLeft)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white transition-colors cursor-pointer"
                >
                  {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {timerRunning ? 'Tạm dừng' : 'Bắt đầu'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(selectedExam.durationMinutes * 60);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                  title="Đặt lại đồng hồ"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Filter & Answers Toggle */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setOnlyInSyllabus((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    onlyInSyllabus
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-stone-700 dark:text-stone-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <Filter className="w-3.5 h-3.5" />
                  Chỉ hiện câu trong đề cương kỳ này (DC–DC &amp; DC–AC)
                </button>

                <button
                  type="button"
                  onClick={toggleAllAnswers}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors cursor-pointer"
                >
                  {allVisibleAnswersOpen ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      Ẩn tất cả đáp án
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      Hiện tất cả đáp án
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Self Score Summary Strip */}
            <div className="px-4 sm:px-6 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-stone-600 dark:text-stone-400">
                Nguồn: {selectedExam.sourceFiles.join(' + ')}
              </span>
              <span className="font-bold text-stone-900 dark:text-stone-100">
                Tổng điểm tự chấm:{' '}
                <span className="text-teal-700 dark:text-teal-300">
                  {selfScoreTotal.toFixed(2).replace(/\.00$/, '')} / {totalExamPoints} điểm
                </span>
              </span>
            </div>
          </section>

          {/* Questions List */}
          {visibleQuestions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center">
              <p className="text-sm text-stone-700 dark:text-stone-300">
                Không có câu nào thuộc đề cương kỳ này trong đề đã chọn. Tắt bộ lọc để xem toàn bộ đề gốc.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {visibleQuestions.map((q: PastExamQuestion) => {
                const problemFigs = q.figures.filter((f) => !f.isAnswerFigure);
                const answerFigs = q.figures.filter((f) => f.isAnswerFigure);
                const isAnswerOpen = Boolean(openAnswerIds[q.id]);
                const qScore = examProgress.selfScores[q.id];
                const isHighlighted = highlightedQuestionId === q.id;

                return (
                  <article
                    key={q.id}
                    id={`past-q-${q.id}`}
                    className={`rounded-2xl border bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-4 transition-all ${
                      isHighlighted
                        ? 'border-teal-500 dark:border-teal-400 ring-2 ring-teal-500/30'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {/* Question Meta Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#0f3460] text-white dark:bg-slate-700 dark:text-stone-100">
                          {q.numberLabel} ({q.points} điểm)
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-xs font-semibold border ${getChapterBadgeClass(
                            q.chapterTag
                          )}`}
                        >
                          {q.chapterTag}
                        </span>
                        {q.inCurrentSyllabus ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            Trong đề cương kỳ này
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                            <ShieldAlert className="w-3.5 h-3.5" />
                            Ngoài đề cương kỳ này / Giảm tải
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-300">
                          {q.topicTag}
                        </span>
                      </div>

                      {/* Self Score Input */}
                      <div className="flex items-center gap-1.5 text-xs">
                        <label
                          htmlFor={`score-${q.id}`}
                          className="font-medium text-stone-600 dark:text-stone-400"
                        >
                          Tự chấm:
                        </label>
                        <input
                          id={`score-${q.id}`}
                          type="number"
                          min={0}
                          max={q.points}
                          step="0.25"
                          value={qScore !== undefined && qScore > 0 ? qScore : ''}
                          placeholder="0"
                          onChange={(e) => {
                            const raw = e.target.value;
                            if (raw === '') {
                              setPastExamSelfScore(selectedExam.id, q.id, 0);
                              return;
                            }
                            const parsed = Number.parseFloat(raw);
                            if (Number.isFinite(parsed)) {
                              const clamped = Math.min(q.points, Math.max(0, parsed));
                              setPastExamSelfScore(selectedExam.id, q.id, clamped);
                            }
                          }}
                          className="w-16 px-2 py-1 rounded-md border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-stone-900 dark:text-stone-100 font-mono text-xs text-right focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                        <span className="text-stone-500 dark:text-stone-400">/ {q.points}đ</span>
                      </div>
                    </div>

                    {/* Optional Note */}
                    {q.notes && (
                      <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 px-3.5 py-2 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
                        <span>
                          <MathText text={q.notes} />
                        </span>
                      </div>
                    )}

                    {/* Verbatim Prompt */}
                    <div className="text-sm sm:text-base text-stone-900 dark:text-stone-100 leading-relaxed">
                      <MathText text={q.prompt} />
                    </div>

                    {/* Problem Figures */}
                    {problemFigs.length > 0 && (
                      <PastExamFigureGrid
                        examId={selectedExam.id}
                        examTitle={`${selectedExam.shortCode} · ${q.numberLabel}`}
                        figures={problemFigs}
                        onZoom={setLightbox}
                      />
                    )}

                    {/* Sub-questions Checklist */}
                    {q.subQuestions.length > 0 && (
                      <div className="space-y-2">
                        {q.subQuestions.map((sub, idx) => {
                          const subKey = `${q.id}::${idx}`;
                          const checked = checkedSet.has(subKey);
                          return (
                            <div
                              key={subKey}
                              className={`rounded-xl border p-3 transition-colors ${
                                checked
                                  ? 'border-teal-300 dark:border-teal-700 bg-teal-50/50 dark:bg-teal-950/30'
                                  : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/50'
                              }`}
                            >
                              <div className="flex items-start gap-2.5">
                                <button
                                  type="button"
                                  onClick={() => togglePastExamSubCheck(selectedExam.id, subKey)}
                                  className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-400 cursor-pointer"
                                  aria-label={`Đánh dấu ý ${sub.label}`}
                                >
                                  {checked ? (
                                    <CheckCircle2 className="w-4 h-4 fill-teal-600 text-white dark:fill-teal-500 dark:text-slate-900" />
                                  ) : (
                                    <Circle className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                                  )}
                                </button>
                                <div className="min-w-0 flex-1 text-sm text-stone-900 dark:text-stone-100">
                                  <span className="font-bold text-teal-800 dark:text-teal-300 mr-1.5">
                                    {sub.label}
                                  </span>
                                  {sub.points !== undefined && (
                                    <span className="inline-block mr-1.5 px-1.5 py-0.5 rounded text-[11px] font-semibold bg-slate-200 dark:bg-slate-700 text-stone-700 dark:text-stone-200">
                                      {sub.points}đ
                                    </span>
                                  )}
                                  <MathText text={sub.prompt} />
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Answer Toggle Button */}
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenAnswerIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                        }
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                          isAnswerOpen
                            ? 'bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700'
                            : 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/60'
                        }`}
                      >
                        <BookOpenCheck className="w-4 h-4" />
                        {isAnswerOpen
                          ? 'Ẩn Đáp án & Lời giải'
                          : 'Xem Đáp án chính thức & Lời giải'}
                      </button>
                    </div>

                    {/* Revealed Solution Panel */}
                    {isAnswerOpen && (
                      <div className="rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-950/25 p-4 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-indigo-200/80 dark:border-indigo-800/80">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-indigo-800 dark:text-indigo-300">
                            <Sparkles className="w-4 h-4" />
                            {selectedExam.hasOfficialKey
                              ? 'Đáp án chính thức & Lời giải chi tiết'
                              : 'Lời giải chi tiết (đã kiểm chứng số liệu bằng Python)'}
                          </span>
                        </div>

                        <div className="space-y-3">
                          {q.subQuestions.map((sub, idx) => (
                            <div
                              key={`${q.id}-ans-${idx}`}
                              className="rounded-lg border border-indigo-200/70 dark:border-indigo-800/60 bg-white dark:bg-slate-900 p-3 space-y-1"
                            >
                              <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                                {sub.label}
                                {sub.points !== undefined ? ` (${sub.points}đ)` : ''}
                              </div>
                              <div className="text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
                                <MathText text={sub.answer} />
                              </div>
                            </div>
                          ))}
                        </div>

                        {answerFigs.length > 0 && (
                          <PastExamFigureGrid
                            examId={selectedExam.id}
                            examTitle={`${selectedExam.shortCode} · Đáp án ${q.numberLabel}`}
                            figures={answerFigs}
                            onZoom={setLightbox}
                          />
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-xs"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100 truncate">
                  {lightbox.title}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 truncate">
                  {lightbox.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="p-1.5 rounded-lg bg-white dark:bg-slate-900 text-stone-700 dark:text-stone-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto bg-white p-4 flex items-center justify-center">
              <img
                src={lightbox.src}
                alt={lightbox.caption}
                className="max-w-full max-h-[72vh] object-contain"
              />
            </div>

            <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
              {lightbox.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PastExamsView;
