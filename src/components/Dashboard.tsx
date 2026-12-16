import React, { useMemo } from 'react';
import {
  AlertTriangle,
  Award,
  BarChart3,
  BookOpen,
  Bookmark,
  Calculator,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Flame,
  TrendingUp,
} from 'lucide-react';
import { ALL_QUESTIONS, MOCK_EXAMS, PAST_EXAMS, QUESTION_MAP } from '../data';
import { useStudyStore } from '../hooks/useStudyStore';
import type { ActiveTab, PastExam } from '../types';
import { ROADMAP_DAYS, TOTAL_ROADMAP_TASKS } from './RoadmapView';

export interface NavigateOptions {
  theoryMode?: 'all' | 'top20' | 'speed30' | 'wrong';
  examSubTab?: 'exams' | 'wrong' | 'bookmarks' | 'history';
  examId?: string;
  pastExamId?: string;
  pastQuestionId?: string;
}

interface DashboardProps {
  onNavigate: (tab: ActiveTab, options?: NavigateOptions) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const {
    directAnswers,
    wrongIds,
    bookmarkedIds,
    completedRoadmapTasks,
    examHistory,
    pastExamProgress,
  } = useStudyStore();

  const completedPastExamsCount = useMemo(
    () => (PAST_EXAMS as PastExam[]).filter((e) => pastExamProgress[e.id]?.completed).length,
    [pastExamProgress]
  );

  const stats = useMemo(() => {
    const totalQuestions = ALL_QUESTIONS.length;
    const answeredEntries = Object.entries(directAnswers);
    let answeredCount = 0;
    let correctDirectCount = 0;

    let dcdcTotal = 0;
    let dcdcAnswered = 0;
    let dcdcCorrect = 0;
    let dcacTotal = 0;
    let dcacAnswered = 0;
    let dcacCorrect = 0;
    let theoryAnswered = 0;
    let exerciseAnswered = 0;

    for (const q of ALL_QUESTIONS) {
      if (q.chapter === 'DC-DC') dcdcTotal += 1;
      else dcacTotal += 1;
    }

    for (const [qId, optIdx] of answeredEntries) {
      const q = QUESTION_MAP[qId];
      if (!q) continue;
      answeredCount += 1;
      const isRight = optIdx === q.correctIndex;
      if (isRight) correctDirectCount += 1;

      if (q.kind === 'theory') theoryAnswered += 1;
      else exerciseAnswered += 1;

      if (q.chapter === 'DC-DC') {
        dcdcAnswered += 1;
        if (isRight) dcdcCorrect += 1;
      } else {
        dcacAnswered += 1;
        if (isRight) dcacCorrect += 1;
      }
    }

    const accuracyPct =
      answeredCount > 0 ? Math.round((correctDirectCount / answeredCount) * 100) : 0;

    const avgExamScore =
      examHistory.length > 0
        ? examHistory.reduce((sum, a) => sum + a.score10, 0) / examHistory.length
        : null;

    const bestExamScore =
      examHistory.length > 0
        ? Math.max(...examHistory.map((a) => a.score10))
        : null;

    const roadmapPct =
      TOTAL_ROADMAP_TASKS > 0
        ? Math.round((completedRoadmapTasks.length / TOTAL_ROADMAP_TASKS) * 100)
        : 0;

    return {
      totalQuestions,
      answeredCount,
      correctDirectCount,
      accuracyPct,
      theoryAnswered,
      exerciseAnswered,
      dcdcTotal,
      dcdcAnswered,
      dcdcCorrect,
      dcacTotal,
      dcacAnswered,
      dcacCorrect,
      avgExamScore,
      bestExamScore,
      roadmapPct,
    };
  }, [directAnswers, examHistory, completedRoadmapTasks]);

  const completedTaskSet = useMemo(
    () => new Set(completedRoadmapTasks),
    [completedRoadmapTasks]
  );

  const progressPct =
    stats.totalQuestions > 0
      ? Math.round((stats.answeredCount / stats.totalQuestions) * 100)
      : 0;

  const dcdcProgressPct =
    stats.dcdcTotal > 0 ? Math.round((stats.dcdcAnswered / stats.dcdcTotal) * 100) : 0;
  const dcacProgressPct =
    stats.dcacTotal > 0 ? Math.round((stats.dcacAnswered / stats.dcacTotal) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-[#0f3460]/30 dark:border-teal-800/60 bg-gradient-to-br from-[#0f3460] via-[#133b6e] to-teal-800 text-white p-5 sm:p-7 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-teal-100 border border-white/20">
              <Flame className="w-3.5 h-3.5 text-amber-300" />
              Mục tiêu: ≥ 6 điểm trong 3 ngày · Bám sát đề cương EE2021
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Hệ thống Ôn tập &amp; Luyện thi Cơ sở Điện tử Công suất (EE2021)
            </h1>
            <p className="text-sm text-slate-200 leading-relaxed">
              Bao phủ trọn vẹn 100 câu lý thuyết + 100 bài tập tính toán chính xác cho Chương 1 (DC–DC) và Chương 2 (DC–AC), 12 đề thi thật ĐHBK TP.HCM (HK152–HK231), 4 đề thi thử 90 phút cùng 12 bài tự luận mẫu.
            </p>
          </div>

          <div className="shrink-0 w-full lg:w-72 rounded-xl bg-slate-950/35 border border-white/15 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-teal-100">
              <span>Lộ trình 3 ngày</span>
              <span>
                {completedRoadmapTasks.length}/{TOTAL_ROADMAP_TASKS} mục ({stats.roadmapPct}%)
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-teal-400 transition-all duration-300"
                style={{ width: `${stats.roadmapPct}%` }}
              />
            </div>
            <button
              type="button"
              onClick={() => onNavigate('roadmap')}
              className="w-full py-2 px-3 rounded-lg text-xs font-semibold bg-teal-500 hover:bg-teal-400 text-slate-950 transition-colors cursor-pointer"
            >
              Mở Lộ trình 3 ngày →
            </button>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
              Tiến độ câu hỏi
            </span>
            <CheckCircle2 className="w-5 h-5 text-teal-600 dark:text-teal-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-stone-900 dark:text-stone-100">
              {stats.answeredCount}
            </span>
            <span className="text-sm font-medium text-stone-500 dark:text-stone-400">
              / {stats.totalQuestions} câu ({progressPct}%)
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-teal-600 dark:bg-teal-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400">
            Lý thuyết: {stats.theoryAnswered}/100 · Bài tập: {stats.exerciseAnswered}/100
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
              Độ chính xác luyện trực tiếp
            </span>
            <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-stone-900 dark:text-stone-100">
              {stats.answeredCount > 0 ? `${stats.accuracyPct}%` : '—'}
            </span>
            <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
              ({stats.correctDirectCount} câu đúng)
            </span>
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400 pt-1">
            {stats.accuracyPct >= 70
              ? 'Phong độ rất tốt — sẵn sàng giữ vững ≥ 6 điểm!'
              : stats.answeredCount > 0
              ? 'Hãy xem giải thích chi tiết và dọn sạch Kho câu sai.'
              : 'Bắt đầu làm câu hỏi để đo độ chính xác của bạn.'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
              Điểm thi thử trung bình
            </span>
            <Award className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-stone-900 dark:text-stone-100">
              {stats.avgExamScore !== null ? stats.avgExamScore.toFixed(2) : '—'}
            </span>
            <span className="text-sm font-medium text-stone-500 dark:text-stone-400">/ 10 điểm</span>
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400 pt-1">
            {examHistory.length > 0
              ? `Đã làm ${examHistory.length} lượt · Cao nhất: ${stats.bestExamScore?.toFixed(2)}/10`
              : 'Chưa có lượt thi thử nào. Hãy thử Đề 1 (90 phút)!'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
              Câu sai &amp; Đã đánh dấu
            </span>
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="flex items-center gap-4">
            <div>
              <span className="text-2xl font-bold text-rose-600 dark:text-rose-400">
                {wrongIds.length}
              </span>
              <span className="ml-1 text-xs text-stone-600 dark:text-stone-400">câu sai</span>
            </div>
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700" />
            <div className="flex items-center gap-1">
              <Bookmark className="w-4 h-4 text-amber-500" />
              <span className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {bookmarkedIds.length}
              </span>
              <span className="text-xs text-stone-600 dark:text-stone-400">lưu</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('exam', { examSubTab: 'wrong' })}
            className="text-xs font-semibold text-teal-700 dark:text-teal-300 hover:underline cursor-pointer"
          >
            Vào Kho câu sai để xử lý ngay →
          </button>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100">
            Lối tắt ôn luyện trọng tâm
          </h2>
          <span className="text-xs text-stone-500 dark:text-stone-400">
            Chọn chế độ phù hợp quỹ thời gian của bạn
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-1">
          <button
            type="button"
            onClick={() => onNavigate('analytics')}
            className="flex items-center justify-between gap-3 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/40 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/50 text-left transition-colors cursor-pointer"
          >
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-emerald-600 text-white shrink-0">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
                  Thống kê đề thật (12 đề)
                </div>
                <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                  Tần suất ra đề HK152–HK231 &amp; 4 trụ cột chắc chắn ≥ 6đ
                </div>
              </div>
            </div>
            <span className="shrink-0 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              Xem →
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('past-exams')}
            className="flex items-center justify-between gap-3 p-4 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/80 dark:bg-teal-950/40 hover:bg-teal-100/80 dark:hover:bg-teal-900/50 text-left transition-colors cursor-pointer"
          >
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#0f3460] dark:bg-teal-600 text-white shrink-0">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
                  Kho Đề thi thật HK152–HK231
                </div>
                <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                  {PAST_EXAMS.length} đề chính thức · Đã hoàn thành {completedPastExamsCount}/
                  {PAST_EXAMS.length} đề
                </div>
              </div>
            </div>
            <span className="shrink-0 text-xs font-bold text-teal-700 dark:text-teal-300">
              Mở kho →
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <button
            type="button"
            onClick={() => onNavigate('theory', { theoryMode: 'top20' })}
            className="flex flex-col items-start gap-2 p-4 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/40 hover:bg-teal-100/80 dark:hover:bg-teal-900/50 text-left transition-colors cursor-pointer"
          >
            <BookOpen className="w-5 h-5 text-teal-700 dark:text-teal-300" />
            <div>
              <div className="text-sm font-bold text-stone-900 dark:text-stone-100">Top 20 hay ra</div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                Lý thuyết ưu tiên cao nhất
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('exam', { examSubTab: 'exams' })}
            className="flex flex-col items-start gap-2 p-4 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/40 hover:bg-sky-100/80 dark:hover:bg-sky-900/50 text-left transition-colors cursor-pointer"
          >
            <ClipboardCheck className="w-5 h-5 text-sky-700 dark:text-sky-300" />
            <div>
              <div className="text-sm font-bold text-stone-900 dark:text-stone-100">Thi thử 90 phút</div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                {MOCK_EXAMS.length} đề chuẩn + sinh đề mới
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('exam', { examSubTab: 'wrong' })}
            className="flex flex-col items-start gap-2 p-4 rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/40 hover:bg-rose-100/80 dark:hover:bg-rose-900/50 text-left transition-colors cursor-pointer"
          >
            <AlertTriangle className="w-5 h-5 text-rose-700 dark:text-rose-300" />
            <div>
              <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
                Xử lý câu sai ({wrongIds.length})
              </div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                Trả lời đúng sẽ tự xóa khỏi kho
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('essays')}
            className="flex flex-col items-start gap-2 p-4 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/40 hover:bg-indigo-100/80 dark:hover:bg-indigo-900/50 text-left transition-colors cursor-pointer"
          >
            <FileText className="w-5 h-5 text-indigo-700 dark:text-indigo-300" />
            <div>
              <div className="text-sm font-bold text-stone-900 dark:text-stone-100">Tự luận mẫu</div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                12 bài giải 10đ + lỗi hay mất điểm
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="flex flex-col items-start gap-2 p-4 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/40 hover:bg-amber-100/80 dark:hover:bg-amber-900/50 text-left transition-colors cursor-pointer"
          >
            <Calculator className="w-5 h-5 text-amber-700 dark:text-amber-300" />
            <div>
              <div className="text-sm font-bold text-stone-900 dark:text-stone-100">Máy tính nhanh</div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                Kiểm tra 8 mạch Buck → 2Q/4Q → SinPWM 3φ
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* Chapter Breakdown + 3-Day Summary */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* DC-DC vs DC-AC breakdown */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
            Phân bố theo chương (tỉ trọng thi 50/50)
          </h2>

          <div className="space-y-4">
            <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-2">
              <div className="flex items-center justify-between text-sm font-semibold text-stone-900 dark:text-stone-100">
                <span>Chương 1: Biến đổi DC–DC (Buck, Boost, Buck–Boost)</span>
                <span className="text-teal-700 dark:text-teal-300">
                  {stats.dcdcAnswered}/{stats.dcdcTotal}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full bg-teal-600 dark:bg-teal-500 transition-all duration-300"
                  style={{ width: `${dcdcProgressPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-stone-600 dark:text-stone-400">
                <span>Tiến độ: {dcdcProgressPct}%</span>
                <span>
                  Đúng:{' '}
                  {stats.dcdcAnswered > 0
                    ? `${stats.dcdcCorrect}/${stats.dcdcAnswered} (${Math.round(
                        (stats.dcdcCorrect / stats.dcdcAnswered) * 100
                      )}%)`
                    : 'Chưa có'}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-2">
              <div className="flex items-center justify-between text-sm font-semibold text-stone-900 dark:text-stone-100">
                <span>Chương 2: Nghịch lưu DC–AC (1 pha &amp; 3 pha)</span>
                <span className="text-sky-700 dark:text-sky-300">
                  {stats.dcacAnswered}/{stats.dcacTotal}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full bg-sky-600 dark:bg-sky-500 transition-all duration-300"
                  style={{ width: `${dcacProgressPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-stone-600 dark:text-stone-400">
                <span>Tiến độ: {dcacProgressPct}%</span>
                <span>
                  Đúng:{' '}
                  {stats.dcacAnswered > 0
                    ? `${stats.dcacCorrect}/${stats.dcacAnswered} (${Math.round(
                        (stats.dcacCorrect / stats.dcacAnswered) * 100
                      )}%)`
                    : 'Chưa có'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3-day roadmap mini-tracker + recent exams */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <CalendarCheck className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              Tiến độ từng ngày
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('roadmap')}
              className="text-xs font-semibold text-teal-700 dark:text-teal-300 hover:underline cursor-pointer"
            >
              Chi tiết lộ trình →
            </button>
          </div>

          <div className="space-y-2.5">
            {ROADMAP_DAYS.map((d) => {
              const done = d.tasks.filter((t) => completedTaskSet.has(t.id)).length;
              const pct = Math.round((done / d.tasks.length) * 100);
              return (
                <div
                  key={d.day}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60"
                >
                  <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-stone-900 dark:text-stone-100 mb-1.5">
                    <span>{d.title}</span>
                    <span className="text-teal-700 dark:text-teal-300">
                      {done}/{d.tasks.length}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="h-full bg-teal-600 dark:bg-teal-500 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {examHistory.length > 0 && (
            <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                  Kết quả thi thử gần nhất
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('exam', { examSubTab: 'history' })}
                  className="text-xs font-semibold text-teal-700 dark:text-teal-300 hover:underline cursor-pointer"
                >
                  Xem tất cả
                </button>
              </div>
              <div className="space-y-1.5">
                {examHistory.slice(0, 2).map((attempt) => (
                  <div
                    key={attempt.id}
                    className="flex items-center justify-between text-xs px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <span className="font-medium text-stone-800 dark:text-stone-200 truncate pr-2">
                      {attempt.examTitle}
                    </span>
                    <span
                      className={`shrink-0 font-bold ${
                        attempt.score10 >= 6
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {attempt.score10.toFixed(2)} đ ({attempt.correctCount}/{attempt.totalCount})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
