import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BarChart3,
  BookOpen,
  Calculator,
  CheckCircle2,
  ExternalLink,
  Flame,
  Layers,
  ShieldAlert,
  ShieldCheck,
  Target,
} from 'lucide-react';
import {
  EXAM_ANALYTICS,
  EXERCISE_FREQUENCY_STATS,
  THEORY_FREQUENCY_STATS,
} from '../data';
import type { ExamAnalyticsSummary, FrequencyStatItem } from '../types';
import MathText from './MathText';

interface ExamAnalyticsViewProps {
  onJumpToPastExam: (examId: string, questionId: string) => void;
}

type CategoryFilter = 'all' | 'exercise' | 'theory';
type ChapterFilter = 'all' | 'DC-DC' | 'DC-AC' | 'Ngoài đề cương';

function getPriorityBadgeClass(priority: FrequencyStatItem['priority']): string {
  switch (priority) {
    case 'Cực kỳ hay ra':
      return 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800';
    case 'Hay ra':
      return 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-950/70 dark:text-orange-300 dark:border-orange-800';
    case 'Thỉnh thoảng':
      return 'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800';
    case 'Giảm tải / Ngoài đề cương':
      return 'bg-slate-100 text-stone-600 border-slate-200 dark:bg-slate-800 dark:text-stone-400 dark:border-slate-700';
  }
}

function getBarColorClass(item: FrequencyStatItem): string {
  if (!item.inCurrentSyllabus) return 'bg-slate-400 dark:bg-slate-600';
  if (item.priority === 'Cực kỳ hay ra') return 'bg-rose-500 dark:bg-rose-500';
  if (item.priority === 'Hay ra') return 'bg-teal-600 dark:bg-teal-500';
  return 'bg-sky-600 dark:bg-sky-500';
}

export const ExamAnalyticsView: React.FC<ExamAnalyticsViewProps> = ({ onJumpToPastExam }) => {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [chapterFilter, setChapterFilter] = useState<ChapterFilter>('all');

  const summary = EXAM_ANALYTICS as ExamAnalyticsSummary;

  const combinedStats = useMemo<FrequencyStatItem[]>(() => {
    const base: FrequencyStatItem[] =
      categoryFilter === 'exercise'
        ? EXERCISE_FREQUENCY_STATS
        : categoryFilter === 'theory'
        ? THEORY_FREQUENCY_STATS
        : [...EXERCISE_FREQUENCY_STATS, ...THEORY_FREQUENCY_STATS];

    return base.filter((item) => {
      if (chapterFilter !== 'all' && item.chapter !== chapterFilter) return false;
      return true;
    });
  }, [categoryFilter, chapterFilter]);

  const exerciseItems = useMemo(
    () => combinedStats.filter((item) => item.category === 'exercise'),
    [combinedStats]
  );
  const theoryItems = useMemo(
    () => combinedStats.filter((item) => item.category === 'theory'),
    [combinedStats]
  );

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <section className="rounded-2xl border border-[#0f3460]/30 dark:border-teal-800/60 bg-gradient-to-br from-[#0f3460] via-[#133b6e] to-teal-800 text-white p-5 sm:p-6 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-teal-100 border border-white/20">
              <BarChart3 className="w-3.5 h-3.5 text-teal-300" />
              Phân tích dữ liệu từ {EXAM_ANALYTICS.totalExams} đề thi chính thức ({EXAM_ANALYTICS.semesterRange})
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              Thống kê Tần suất Ra đề &amp; Bản đồ Trọng tâm EE2021
            </h1>
            <p className="text-sm text-slate-200 leading-relaxed">
              Tổng hợp trực tiếp từ {EXAM_ANALYTICS.totalQuestions} câu hỏi trong kho đề thật ĐHBK TP.HCM. Nhấn vào từng mã đề ở mỗi dạng bài để mở ngay đề gốc và đáp án tương ứng.
            </p>
          </div>
          <div className="shrink-0 rounded-xl bg-slate-950/35 border border-white/15 px-4 py-3 text-xs space-y-1">
            <div className="text-teal-200 font-semibold">Phạm vi thi kỳ này</div>
            <div className="text-lg font-bold text-white">
              {EXAM_ANALYTICS.inSyllabusSharePct}% điểm đề thi
            </div>
            <div className="text-slate-300">
              TB {EXAM_ANALYTICS.inSyllabusAvgPoints.toFixed(1)}đ/đề thuộc DC–DC &amp; DC–AC
            </div>
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
              Kho đề thật đã phân tích
            </span>
            <Layers className="w-5 h-5 text-teal-600 dark:text-teal-400" />
          </div>
          <div className="text-2xl font-bold text-stone-900 dark:text-stone-100">
            {EXAM_ANALYTICS.totalExams} đề chính thức
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400">
            Giai đoạn {EXAM_ANALYTICS.semesterRange} · {EXAM_ANALYTICS.totalQuestions} câu hỏi gốc
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
              Thuộc ĐC kỳ này (DC–DC &amp; DC–AC)
            </span>
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-300">
            {EXAM_ANALYTICS.inSyllabusSharePct}% điểm
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400">
            {EXAM_ANALYTICS.inSyllabusCount}/{EXAM_ANALYTICS.totalQuestions} câu · TB{' '}
            {EXAM_ANALYTICS.inSyllabusAvgPoints.toFixed(1)} đ/đề
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
              Phân bổ DC–DC vs DC–AC
            </span>
            <Calculator className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          </div>
          <div className="text-lg font-bold text-stone-900 dark:text-stone-100">
            {EXAM_ANALYTICS.dcdcCount} DC–DC · {EXAM_ANALYTICS.dcacCount} DC–AC
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400">
            TB/đề: {EXAM_ANALYTICS.dcdcAvgPoints.toFixed(1)}đ DC–DC ·{' '}
            {EXAM_ANALYTICS.dcacAvgPoints.toFixed(1)}đ DC–AC
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
              Chiến lược ≥ 6.0 điểm
            </span>
            <Award className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-stone-900 dark:text-stone-100">
            {EXAM_ANALYTICS.topMustKnowPillars.length} trụ cột lõi
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400">
            Chắc tay 4 trụ cột dưới đây đủ vượt ngưỡng ≥ 6 điểm
          </p>
        </div>
      </section>

      {/* Syllabus Boundary Callout: In-syllabus vs Out-of-syllabus */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 sm:p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-900 dark:text-emerald-200">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            Trọng tâm thi kỳ này (DC–DC không cách ly &amp; DC–AC)
          </div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Chương DC–DC:</strong> Bộ biến đổi xung áp 2Q/4Q (tải R–L–E), Buck, Boost, Buck–Boost, điều kiện biên CCM/DCM và vẽ dạng sóng điện áp/dòng điện/xung kích.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Chương DC–AC:</strong> Nghịch lưu 1 pha (Nửa cầu, Cầu H sóng vuông &amp; SinPWM), Nghịch lưu 3 pha (Six-step 180° tải Y cô lập &amp; SinPWM 3 pha), tính hài bậc 1/bậc cao và hệ số công suất.
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-4 sm:p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-900 dark:text-amber-200">
            <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
            Nội dung có ở đề cũ nhưng KHÔNG thi kỳ này ({EXAM_ANALYTICS.outOfSyllabusCount} câu)
          </div>
          <p className="text-xs text-amber-900 dark:text-amber-200">
            Các đề giai đoạn cũ (HK152–HK192) có chứa các câu ngoài đề cương kỳ này. Kho đề thật vẫn giữ nguyên văn 100% nhưng được gắn nhãn cảnh báo để bạn không ôn nhầm:
          </p>
          <div className="space-y-1.5">
            {summary.outOfSyllabusTopics.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start justify-between gap-2 rounded-lg bg-white/80 dark:bg-slate-900/70 border border-amber-200 dark:border-amber-800/60 px-3 py-2 text-xs"
              >
                <div>
                  <span className="font-bold text-stone-900 dark:text-stone-100">{item.topic}</span>
                  <p className="text-stone-600 dark:text-stone-400 mt-0.5">{item.note}</p>
                </div>
                <span className="shrink-0 px-2 py-0.5 rounded-full font-bold bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200">
                  {item.count} câu
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Must-Know Pillars for >= 6.0 */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <Target className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              Chiến lược 4 Trụ cột chắc chắn ≥ 6.0 điểm
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-0.5">
              Làm chủ 4 nhóm bài xuất hiện dày đặc nhất trong 12 đề thật. Nhấn vào mã đề để xem đề và đáp án mẫu ngay.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {summary.topMustKnowPillars.map((pillar, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 p-4 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-md text-xs font-bold ${
                      pillar.chapter === 'DC-DC'
                        ? 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200'
                        : pillar.chapter === 'DC-AC'
                        ? 'bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200'
                        : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200'
                    }`}
                  >
                    {pillar.chapter}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                    <Flame className="w-3 h-3" />
                    {pillar.weightLabel}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  <MathText text={pillar.description} />
                </p>
              </div>

              {pillar.targetExamRefs.length > 0 && (
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex flex-wrap gap-1.5">
                  {pillar.targetExamRefs.map((ref, rIdx) => (
                    <button
                      key={`${ref.examId}-${ref.questionId}-${rIdx}`}
                      type="button"
                      onClick={() => onJumpToPastExam(ref.examId, ref.questionId)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 hover:bg-teal-50 dark:hover:bg-teal-950/60 transition-colors cursor-pointer"
                    >
                      <span>
                        {ref.shortCode} · {ref.label}
                      </span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Filter Bar for Frequency Stats */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100">
              Bảng Tần suất Chi tiết theo Dạng bài &amp; Kỹ năng ({combinedStats.length} mục)
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-0.5">
              Bấm trực tiếp vào các chip đề thi (ví dụ HK231 Đề 1 · Câu 2) để nhảy thẳng tới câu đó trong Kho đề thật.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Category toggle */}
            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'exercise', label: 'Bài tập' },
                  { id: 'theory', label: 'Lý thuyết & Kỹ năng' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    categoryFilter === tab.id
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Chapter filter */}
            <select
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value as ChapterFilter)}
              aria-label="Lọc theo chương"
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 text-stone-900 dark:text-stone-100 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">Mọi phạm vi</option>
              <option value="DC-DC">DC–DC</option>
              <option value="DC-AC">DC–AC</option>
              <option value="Ngoài đề cương">Ngoài đề cương</option>
            </select>
          </div>
        </div>

        {/* Exercise Frequency Section */}
        {exerciseItems.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wide text-teal-700 dark:text-teal-300 flex items-center gap-1.5">
              <Calculator className="w-4 h-4" />
              Tần suất Dạng bài tập ({exerciseItems.length})
            </h3>
            <div className="space-y-3">
              {exerciseItems.map((item) => (
                <FrequencyStatCard
                  key={item.id}
                  item={item}
                  onJumpToPastExam={onJumpToPastExam}
                />
              ))}
            </div>
          </div>
        )}

        {/* Theory & Skill Frequency Section */}
        {theoryItems.length > 0 && (
          <div className="space-y-3 pt-2">
            <h3 className="text-sm font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              Tần suất Phạm vi Lý thuyết &amp; Kỹ năng trình bày ({theoryItems.length})
            </h3>
            <div className="space-y-3">
              {theoryItems.map((item) => (
                <FrequencyStatCard
                  key={item.id}
                  item={item}
                  onJumpToPastExam={onJumpToPastExam}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Strategy Notes */}
      {summary.strategyNotes.length > 0 && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-3">
          <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
            Kinh nghiệm rút ra từ 12 đề thi thật ĐHBK TP.HCM
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300 list-disc pl-5">
            {summary.strategyNotes.map((note, idx) => (
              <li key={idx}>
                <MathText text={note} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

interface FrequencyStatCardProps {
  item: FrequencyStatItem;
  onJumpToPastExam: (examId: string, questionId: string) => void;
}

const FrequencyStatCard: React.FC<FrequencyStatCardProps> = ({ item, onJumpToPastExam }) => {
  const pct =
    item.totalExams > 0 ? Math.min(100, Math.round((item.appearances / item.totalExams) * 100)) : 0;

  return (
    <div
      className={`rounded-xl border p-4 space-y-3 ${
        item.inCurrentSyllabus
          ? 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50'
          : 'border-amber-200/80 dark:border-amber-800/60 bg-amber-50/30 dark:bg-amber-950/15'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`px-2 py-0.5 rounded-md text-xs font-bold ${
              item.chapter === 'DC-DC'
                ? 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200'
                : item.chapter === 'DC-AC'
                ? 'bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200'
                : 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
            }`}
          >
            {item.chapter}
          </span>
          <h4 className="text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100">
            {item.title}
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getPriorityBadgeClass(
              item.priority
            )}`}
          >
            {item.priority}
          </span>
          <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-white dark:bg-slate-900 text-stone-700 dark:text-stone-200 border border-slate-200 dark:border-slate-700">
            TB {item.avgPoints.toFixed(1)}đ
          </span>
        </div>
      </div>

      {/* Bar chart row */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-stone-600 dark:text-stone-400">
            Xuất hiện trong {item.appearances}/{item.totalExams} đề thi
          </span>
          <span className="font-bold text-stone-900 dark:text-stone-100">{pct}%</span>
        </div>
        <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${getBarColorClass(item)}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Core takeaway */}
      <div className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
        <MathText text={item.coreTakeaway} />
      </div>

      {/* Clickable Exam Chips */}
      {item.examRefs.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] font-semibold text-stone-500 dark:text-stone-400 mr-1">
            Đề đã ra:
          </span>
          {item.examRefs.map((ref, idx) => (
            <button
              key={`${ref.examId}-${ref.questionId}-${idx}`}
              type="button"
              onClick={() => onJumpToPastExam(ref.examId, ref.questionId)}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 border border-slate-200 dark:border-slate-700 hover:border-teal-400 dark:hover:border-teal-500 hover:bg-teal-50 dark:hover:bg-teal-950/50 transition-colors cursor-pointer"
              title={`Mở ${ref.shortCode} - ${ref.label}`}
            >
              <span>
                {ref.shortCode} · {ref.label}
              </span>
              <ExternalLink className="w-3 h-3" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExamAnalyticsView;
