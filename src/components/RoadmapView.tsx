import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Bookmark,
  CheckCircle2,
  Circle,
  FileCheck2,
  Filter,
  RotateCcw,
  Search,
  Sparkles,
  Target,
  XCircle,
  Lightbulb,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ALL_QUESTIONS, PAST_EXAMS } from '../data';
import { useStudyStore } from '../hooks/useStudyStore';
import type { ActiveTab, ChapterId, FrequencyLevel, PastExam, Question, QuestionKind, RoadmapDay } from '../types';
import FigureViewer from './FigureViewer';
import MathText from './MathText';

export interface RoadmapTaskDef {
  id: string;
  title: string;
  detail: string;
  filterChapter?: ChapterId;
  filterDay?: RoadmapDay;
}

export interface RoadmapDayDef {
  day: RoadmapDay;
  title: string;
  subtitle: string;
  goalBadge: string;
  tasks: RoadmapTaskDef[];
}

export const ROADMAP_DAYS: RoadmapDayDef[] = [
  {
    day: 1,
    title: 'Ngày 1: DC–DC lõi ăn điểm',
    subtitle: 'Nắm chắc Buck, Boost, Buck–Boost chế độ CCM/DCM & cân bằng Volt–giây',
    goalBadge: 'Mục tiêu: +2.5 điểm chắc tay',
    tasks: [
      {
        id: 'd1-volt-sec',
        title: 'Nguyên lý cân bằng Volt–giây & Ampere–giây',
        detail: 'Hiểu quy tắc <v_L> = 0, <i_C> = 0 ở xác lập và phương trình trạng thái [001]–[010].',
        filterChapter: 'DC-DC',
        filterDay: 1,
      },
      {
        id: 'd1-buck',
        title: 'Mạch giảm áp Buck (BT-001..010 & BT-031..035)',
        detail: 'Thuộc V_o = D·V_s, Δi_L, ΔV_o = Δi_L/(8C·f_s), điều kiện biên L_cr và I_L,min.',
        filterChapter: 'DC-DC',
        filterDay: 1,
      },
      {
        id: 'd1-boost',
        title: 'Mạch tăng áp Boost (BT-011..020 & BT-036..040)',
        detail: 'Chú ý I_L = I_o/(1-D) ≠ I_o, V_S,max = V_o, ΔV_o = V_o·D/(R·C·f_s) và R_cr.',
        filterChapter: 'DC-DC',
        filterDay: 1,
      },
      {
        id: 'd1-buckboost',
        title: 'Mạch Buck–Boost đảo cực (BT-021..030 & BT-041..045)',
        detail: 'Giữ đúng dấu âm V_o = -D/(1-D)·V_s, phân tích tăng C hay f_s giảm đập mạch.',
        filterChapter: 'DC-DC',
        filterDay: 1,
      },
      {
        id: 'd1-state-essay',
        title: 'Phương trình trạng thái & Tự luận mẫu DC–DC',
        detail: 'Luyện BT-046..050 và đối chiếu 3 bài tự luận trọng tâm (Buck 001, Boost 011, Buck–Boost 021).',
        filterChapter: 'DC-DC',
        filterDay: 1,
      },
    ],
  },
  {
    day: 2,
    title: 'Ngày 2: DC–AC 1 pha',
    subtitle: 'Thành thạo nghịch lưu cầu H sóng vuông, SinPWM bipolar & tải R–L bậc 1',
    goalBadge: 'Mục tiêu: +2.0 điểm ổn định',
    tasks: [
      {
        id: 'd2-topology',
        title: 'Cấu trúc nghịch lưu nửa cầu & cầu H 1 pha [051]–[062]',
        detail: 'Phân biệt mức áp ra ±V_dc/2 (nửa cầu) và ±V_dc (cầu H), vai trò diode hoàn năng lượng.',
        filterChapter: 'DC-AC',
        filterDay: 2,
      },
      {
        id: 'd2-square',
        title: 'Cầu H sóng vuông bipolar (BT-051..060)',
        detail: 'V_rms = V_dc, biên độ hài V_n,rms = 4·V_dc/(nπ√2) với n lẻ, tính I_1, I_3, I_5.',
        filterChapter: 'DC-AC',
        filterDay: 2,
      },
      {
        id: 'd2-sinpwm',
        title: 'Điều chế SinPWM 1 pha tuyến tính (BT-061..070)',
        detail: 'Tỷ số điều chế M ≤ 1, m_f = f_c/f_1, áp hài bậc 1: V_1,rms = M·V_dc/√2.',
        filterChapter: 'DC-AC',
        filterDay: 2,
      },
      {
        id: 'd2-rl-load',
        title: 'Tính toán tải R–L & công suất P_1 (BT-071..080)',
        detail: 'Tổng trở |Z_1| = √(R² + (ω_1·L)²), góc lệch pha φ_1, hệ số cosφ_1 và P_1 = I_1,rms²·R.',
        filterChapter: 'DC-AC',
        filterDay: 2,
      },
      {
        id: 'd2-theory-top',
        title: 'Quét trọn bộ lý thuyết DC–AC 1 pha',
        detail: 'Hoàn thành tối thiểu 25 câu lý thuyết Ngày 2 để tránh mất điểm trắc nghiệm.',
        filterChapter: 'DC-AC',
        filterDay: 2,
      },
    ],
  },
  {
    day: 3,
    title: 'Ngày 3: DC–AC 3 pha & Tổng ôn 4 đề',
    subtitle: 'Chốt nghịch lưu 3 pha 6 bước 180°, SinPWM 3 pha, lý thuyết nâng cao & thi thử',
    goalBadge: 'Mục tiêu: ≥ 6.5 – 8.0 điểm',
    tasks: [
      {
        id: 'd3-sixstep',
        title: 'Nghịch lưu 3 pha Six-step 180° tải Y cô lập (BT-081..090)',
        detail: 'Mức cực ±V_dc/2, điện áp trung tính v_NO = ±V_dc/6, áp pha ±V_dc/3 & ±2V_dc/3, V_LL1,rms = √6·V_dc/π.',
        filterChapter: 'DC-AC',
        filterDay: 3,
      },
      {
        id: 'd3-sinpwm3',
        title: 'SinPWM 3 pha tải sao cân bằng (BT-091..100)',
        detail: 'V_ph1,rms = M·V_dc/(2√2), V_LL1,rms = √3·M·V_dc/(2√2), chọn m_f bội lẻ của 3.',
        filterChapter: 'DC-AC',
        filterDay: 3,
      },
      {
        id: 'd3-advanced-th',
        title: 'Lý thuyết tổn thất, bộ lọc LC, EMI & điều khiển',
        detail: 'Ôn nhóm câu [040]–[050] (DC–DC) và [085]–[100] (DC–AC) thuộc Ngày 3.',
        filterDay: 3,
      },
      {
        id: 'd3-mock-exams',
        title: 'Thi thử tối thiểu 2–4 đề chuẩn 90 phút',
        detail: 'Làm chế độ Thi thật trong tab Phòng Thi & Câu sai để kiểm soát tốc độ 3.6 phút/câu.',
      },
      {
        id: 'd3-zero-wrong',
        title: 'Dọn sạch Kho câu sai & rà lại 12 Tự luận mẫu',
        detail: 'Làm lại toàn bộ câu trong Kho câu sai cho tới khi đúng và đọc phần "Lỗi hay bị trừ điểm".',
      },
    ],
  },
];

export const TOTAL_ROADMAP_TASKS = ROADMAP_DAYS.reduce((sum, d) => sum + d.tasks.length, 0);

type StatusFilter = 'all' | 'unanswered' | 'wrong' | 'bookmarked';

const PAGE_SIZE = 15;

interface RoadmapViewProps {
  onNavigate?: (tab: ActiveTab) => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({ onNavigate }) => {
  const {
    directAnswers,
    wrongIds,
    bookmarkedIds,
    completedRoadmapTasks,
    pastExamProgress,
    recordDirectAnswer,
    clearDirectAnswer,
    toggleBookmark,
    toggleRoadmapTask,
  } = useStudyStore();

  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterId>('all');
  const [kindFilter, setKindFilter] = useState<'all' | QuestionKind>('all');
  const [freqFilter, setFreqFilter] = useState<'all' | FrequencyLevel>('all');
  const [dayFilter, setDayFilter] = useState<'all' | RoadmapDay>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const wrongSet = useMemo(() => new Set(wrongIds), [wrongIds]);
  const bookmarkSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);
  const completedTaskSet = useMemo(() => new Set(completedRoadmapTasks), [completedRoadmapTasks]);

  const filteredQuestions = useMemo<Question[]>(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return (ALL_QUESTIONS as Question[]).filter((q: Question) => {
      if (chapterFilter !== 'all' && q.chapter !== chapterFilter) return false;
      if (kindFilter !== 'all' && q.kind !== kindFilter) return false;
      if (freqFilter !== 'all' && q.frequency !== freqFilter) return false;
      if (dayFilter !== 'all' && q.roadmapDay !== dayFilter) return false;

      if (statusFilter === 'unanswered' && q.id in directAnswers) return false;
      if (statusFilter === 'wrong' && !wrongSet.has(q.id)) return false;
      if (statusFilter === 'bookmarked' && !bookmarkSet.has(q.id)) return false;

      if (qLower) {
        const hay = `${q.syllabusCode} ${q.subtopic} ${q.prompt} ${q.source}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }, [
    chapterFilter,
    kindFilter,
    freqFilter,
    dayFilter,
    statusFilter,
    searchQuery,
    directAnswers,
    wrongSet,
    bookmarkSet,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const visibleQuestions = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredQuestions.slice(start, start + PAGE_SIZE);
  }, [filteredQuestions, safePage]);

  const resetFilters = () => {
    setChapterFilter('all');
    setKindFilter('all');
    setFreqFilter('all');
    setDayFilter('all');
    setStatusFilter('all');
    setSearchQuery('');
    setCurrentPage(1);
  };

  const applyDayQuickFilter = (day: RoadmapDay, chapter?: ChapterId) => {
    setDayFilter(day);
    if (chapter) {
      setChapterFilter(chapter);
    } else {
      setChapterFilter('all');
    }
    setCurrentPage(1);
    const el = document.getElementById('question-browser-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const overallDone = completedRoadmapTasks.length;
  const overallPct = TOTAL_ROADMAP_TASKS > 0 ? Math.round((overallDone / TOTAL_ROADMAP_TASKS) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Header summary */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 mb-2">
              <Target className="w-3.5 h-3.5" />
              Chiến lược 3 ngày đạt ≥ 6 điểm EE2021
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100">
              Lộ trình cấp tốc &amp; Ngân hàng 200 câu hỏi tương tác
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
              Hoàn thành các đầu việc mỗi ngày rồi lọc ngay câu hỏi theo chương, dạng bài và mức độ hay ra để luyện trực tiếp.
            </p>
          </div>
          <div className="shrink-0 min-w-[200px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3.5">
            <div className="flex items-center justify-between text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
              <span>Tiến độ checklist</span>
              <span className="text-teal-700 dark:text-teal-300">
                {overallDone}/{TOTAL_ROADMAP_TASKS} ({overallPct}%)
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div
                className="h-full rounded-full bg-teal-600 dark:bg-teal-500 transition-all duration-300"
                style={{ width: `${overallPct}%` }}
              />
            </div>
          </div>
        </div>

        {onNavigate && (
          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onNavigate('analytics')}
              className="flex items-center justify-between gap-3 p-3 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/50 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <BarChart3 className="w-5 h-5 text-emerald-700 dark:text-emerald-300 shrink-0" />
                <div>
                  <div className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100">
                    Thống kê đề thật (12 đề)
                  </div>
                  <div className="text-[11px] text-stone-600 dark:text-stone-400">
                    Xem xác suất ra đề trước khi bắt đầu Ngày 1–3
                  </div>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 shrink-0">
                Mở →
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('past-exams')}
              className="flex items-center justify-between gap-3 p-3 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/40 hover:bg-teal-100/80 dark:hover:bg-teal-900/50 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="w-5 h-5 text-teal-700 dark:text-teal-300 shrink-0" />
                <div>
                  <div className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100">
                    Kho Đề thi thật HK152–HK231
                  </div>
                  <div className="text-[11px] text-stone-600 dark:text-stone-400">
                    Luyện {PAST_EXAMS.length} đề thật (đã xong{' '}
                    {(PAST_EXAMS as PastExam[]).filter((e) => pastExamProgress[e.id]?.completed).length}/
                    {PAST_EXAMS.length})
                  </div>
                </div>
              </div>
              <span className="text-xs font-bold text-teal-700 dark:text-teal-300 shrink-0">
                Luyện →
              </span>
            </button>
          </div>
        )}
      </section>

      {/* 3-day cards */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {ROADMAP_DAYS.map((dayDef) => {
          const dayDoneCount = dayDef.tasks.filter((t) => completedTaskSet.has(t.id)).length;
          const dayPct = Math.round((dayDoneCount / dayDef.tasks.length) * 100);

          return (
            <div
              key={dayDef.day}
              className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs overflow-hidden"
            >
              <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#0f3460] text-white dark:bg-teal-700 dark:text-white">
                    Ngày {dayDef.day}
                  </span>
                  <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/70 px-2 py-0.5 rounded-md border border-teal-200 dark:border-teal-800">
                    {dayDef.goalBadge}
                  </span>
                </div>
                <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
                  {dayDef.title}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
                  {dayDef.subtitle}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="h-full bg-teal-600 dark:bg-teal-500 transition-all duration-300"
                      style={{ width: `${dayPct}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                    {dayDoneCount}/{dayDef.tasks.length}
                  </span>
                </div>
              </div>

              <div className="flex-1 p-3 sm:p-4 space-y-2.5">
                {dayDef.tasks.map((task) => {
                  const checked = completedTaskSet.has(task.id);
                  return (
                    <div
                      key={task.id}
                      className={`rounded-xl border p-2.5 transition-colors ${
                        checked
                          ? 'border-teal-300 dark:border-teal-700 bg-teal-50/70 dark:bg-teal-950/40'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <button
                          type="button"
                          onClick={() => toggleRoadmapTask(task.id)}
                          className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-400 hover:scale-105 transition-transform cursor-pointer"
                          aria-label={checked ? `Bỏ hoàn thành ${task.title}` : `Đánh dấu hoàn thành ${task.title}`}
                        >
                          {checked ? (
                            <CheckCircle2 className="w-5 h-5 fill-teal-600 text-white dark:fill-teal-500 dark:text-slate-900" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-400 dark:text-slate-500" />
                          )}
                        </button>
                        <div className="min-w-0 flex-1">
                          <button
                            type="button"
                            onClick={() => toggleRoadmapTask(task.id)}
                            className={`text-left text-xs sm:text-sm font-semibold cursor-pointer ${
                              checked
                                ? 'line-through text-stone-500 dark:text-stone-400'
                                : 'text-stone-900 dark:text-stone-100'
                            }`}
                          >
                            {task.title}
                          </button>
                          <p className="text-xs text-stone-600 dark:text-stone-400 mt-0.5 leading-relaxed">
                            {task.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                <button
                  type="button"
                  onClick={() =>
                    applyDayQuickFilter(
                      dayDef.day,
                      dayDef.day === 1 ? 'DC-DC' : dayDef.day === 2 ? 'DC-AC' : undefined
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 border border-teal-300 dark:border-teal-700 hover:bg-teal-50 dark:hover:bg-teal-950/60 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Lọc bộ câu hỏi Ngày {dayDef.day} ở dưới
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Multi-dimensional Question Browser */}
      <section
        id="question-browser-section"
        className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <Filter className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              Trình duyệt &amp; Luyện tập 200 câu hỏi đa chiều
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-0.5">
              Chọn đáp án trực tiếp để xem lời giải KaTeX tức thì; trạng thái được tự động lưu khi chuyển tab hoặc F5.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-200 border border-slate-200 dark:border-slate-700">
              Tìm thấy: {filteredQuestions.length} / {ALL_QUESTIONS.length} câu
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-white dark:bg-slate-800 text-stone-700 dark:text-stone-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Xóa bộ lọc
            </button>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70">
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-stone-600 dark:text-stone-400 mb-1">
              Tìm kiếm nhanh
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Mã [001], BT-021, Buck, SinPWM..."
                className="w-full pl-9 pr-3 py-2 rounded-lg text-sm bg-white dark:bg-slate-900 text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-stone-600 dark:text-stone-400 mb-1">
              Chương
            </label>
            <select
              value={chapterFilter}
              onChange={(e) => {
                setChapterFilter(e.target.value as 'all' | ChapterId);
                setCurrentPage(1);
              }}
              className="w-full px-2.5 py-2 rounded-lg text-sm bg-white dark:bg-slate-900 text-stone-900 dark:text-stone-100 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">Tất cả chương</option>
              <option value="DC-DC">Ch.1: DC–DC</option>
              <option value="DC-AC">Ch.2: DC–AC</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-stone-600 dark:text-stone-400 mb-1">
              Loại câu
            </label>
            <select
              value={kindFilter}
              onChange={(e) => {
                setKindFilter(e.target.value as 'all' | QuestionKind);
                setCurrentPage(1);
              }}
              className="w-full px-2.5 py-2 rounded-lg text-sm bg-white dark:bg-slate-900 text-stone-900 dark:text-stone-100 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">Tất cả loại</option>
              <option value="theory">Lý thuyết</option>
              <option value="exercise">Bài tập</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-stone-600 dark:text-stone-400 mb-1">
              Mức độ hay ra
            </label>
            <select
              value={freqFilter}
              onChange={(e) => {
                setFreqFilter(e.target.value as 'all' | FrequencyLevel);
                setCurrentPage(1);
              }}
              className="w-full px-2.5 py-2 rounded-lg text-sm bg-white dark:bg-slate-900 text-stone-900 dark:text-stone-100 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">Tất cả mức độ</option>
              <option value="Rất hay ra">Rất hay ra</option>
              <option value="Hay ra">Hay ra</option>
              <option value="Đã ra">Đã ra</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-stone-600 dark:text-stone-400 mb-1">
              Trạng thái &amp; Ngày
            </label>
            <div className="flex gap-1.5">
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as StatusFilter);
                  setCurrentPage(1);
                }}
                className="w-full px-2 py-2 rounded-lg text-xs sm:text-sm bg-white dark:bg-slate-900 text-stone-900 dark:text-stone-100 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="all">Tất cả</option>
                <option value="unanswered">Chưa làm</option>
                <option value="wrong">Làm sai ({wrongIds.length})</option>
                <option value="bookmarked">Bookmark ({bookmarkedIds.length})</option>
              </select>
              <select
                value={dayFilter}
                onChange={(e) => {
                  const v = e.target.value;
                  setDayFilter(v === 'all' ? 'all' : (Number(v) as RoadmapDay));
                  setCurrentPage(1);
                }}
                aria-label="Lọc theo ngày lộ trình"
                className="w-24 shrink-0 px-2 py-2 rounded-lg text-xs sm:text-sm bg-white dark:bg-slate-900 text-stone-900 dark:text-stone-100 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="all">Mọi ngày</option>
                <option value="1">Ngày 1</option>
                <option value="2">Ngày 2</option>
                <option value="3">Ngày 3</option>
              </select>
            </div>
          </div>
        </div>

        {/* Question Cards */}
        {visibleQuestions.length === 0 ? (
          <div className="py-12 text-center rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40">
            <p className="text-sm font-medium text-stone-700 dark:text-stone-300">
              Không có câu hỏi nào khớp với bộ lọc hiện tại.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-teal-600 text-white hover:bg-teal-700 transition-colors cursor-pointer"
            >
              Đặt lại bộ lọc
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {visibleQuestions.map((q: Question) => (
              <BrowserQuestionCard
                key={q.id}
                question={q}
                selectedOption={directAnswers[q.id]}
                isWrong={wrongSet.has(q.id)}
                isBookmarked={bookmarkSet.has(q.id)}
                onSelect={(optIdx) => recordDirectAnswer(q.id, optIdx, optIdx === q.correctIndex)}
                onReset={() => clearDirectAnswer(q.id)}
                onToggleBookmark={() => toggleBookmark(q.id)}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-700">
            <span className="text-xs text-stone-600 dark:text-stone-400">
              Trang {safePage} / {totalPages} (hiển thị {(safePage - 1) * PAGE_SIZE + 1}–
              {Math.min(safePage * PAGE_SIZE, filteredQuestions.length)} trên {filteredQuestions.length} câu)
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-800 text-stone-700 dark:text-stone-200 border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Trước
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-800 text-stone-700 dark:text-stone-200 border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Sau
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

interface BrowserQuestionCardProps {
  question: Question;
  selectedOption?: number;
  isWrong: boolean;
  isBookmarked: boolean;
  onSelect: (optionIndex: number) => void;
  onReset: () => void;
  onToggleBookmark: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

const BrowserQuestionCard: React.FC<BrowserQuestionCardProps> = ({
  question,
  selectedOption,
  isWrong,
  isBookmarked,
  onSelect,
  onReset,
  onToggleBookmark,
}) => {
  const isAnswered = selectedOption !== undefined;
  const isCorrect = isAnswered && selectedOption === question.correctIndex;

  return (
    <article className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3.5">
      {/* Top Meta Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-[#0f3460] text-white dark:bg-slate-700 dark:text-stone-100">
            {question.syllabusCode}
          </span>
          <span
            className={`px-2 py-0.5 rounded-md text-xs font-semibold ${
              question.chapter === 'DC-DC'
                ? 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200'
                : 'bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200'
            }`}
          >
            {question.chapter}
          </span>
          <span
            className={`px-2 py-0.5 rounded-md text-xs font-semibold ${
              question.kind === 'theory'
                ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200'
                : 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200'
            }`}
          >
            {question.kind === 'theory' ? 'Lý thuyết' : 'Bài tập'}
          </span>
          <span
            className={`px-2 py-0.5 rounded-md text-xs font-semibold ${
              question.frequency === 'Rất hay ra'
                ? 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200'
                : question.frequency === 'Hay ra'
                ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/60 dark:text-orange-200'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {question.frequency}
          </span>
          <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-stone-700 dark:bg-slate-800 dark:text-stone-300">
            Ngày {question.roadmapDay}
          </span>
          {isWrong && (
            <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-red-100 text-red-700 dark:bg-red-950/80 dark:text-red-300 border border-red-200 dark:border-red-800">
              Cần ôn lại
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {isAnswered && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              title="Làm lại câu này"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Làm lại
            </button>
          )}
          <button
            type="button"
            onClick={onToggleBookmark}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              isBookmarked
                ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700'
                : 'bg-white dark:bg-slate-800 text-stone-600 dark:text-stone-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
            title={isBookmarked ? 'Bỏ đánh dấu' : 'Đánh dấu câu này'}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
            <span className="hidden sm:inline">{isBookmarked ? 'Đã lưu' : 'Đánh dấu'}</span>
          </button>
        </div>
      </div>

      {/* Subtopic */}
      <div className="text-xs font-medium text-teal-700 dark:text-teal-300">
        {question.subtopic} · <span className="text-stone-500 dark:text-stone-400">{question.source}</span>
      </div>

      {/* Prompt */}
      <div className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-100">
        <MathText text={question.prompt} />
      </div>

      {/* Optional Figure */}
      {question.figureId && <FigureViewer figureId={question.figureId} compact />}

      {/* Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {question.options.map((opt, idx) => {
          const isThisSelected = selectedOption === idx;
          const isThisCorrect = idx === question.correctIndex;

          let cardClass =
            'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 text-stone-900 dark:text-stone-100 hover:border-teal-400 dark:hover:border-teal-500 hover:bg-teal-50/50 dark:hover:bg-teal-950/30';
          if (isAnswered) {
            if (isThisCorrect) {
              cardClass =
                'border-emerald-500 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 ring-1 ring-emerald-500/40';
            } else if (isThisSelected) {
              cardClass =
                'border-rose-500 dark:border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100 ring-1 ring-rose-500/40';
            } else {
              cardClass =
                'border-slate-200 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-800/30 text-stone-500 dark:text-stone-400 opacity-80';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelect(idx)}
              className={`w-full text-left flex items-start gap-2.5 p-3 rounded-xl border text-sm transition-all cursor-pointer ${cardClass}`}
            >
              <span
                className={`shrink-0 w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold border ${
                  isAnswered && isThisCorrect
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : isAnswered && isThisSelected && !isThisCorrect
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white dark:bg-slate-900 text-stone-700 dark:text-stone-200 border-slate-300 dark:border-slate-600'
                }`}
              >
                {OPTION_LABELS[idx]}
              </span>
              <span className="flex-1 min-w-0">
                <MathText text={opt} />
              </span>
              {isAnswered && isThisCorrect && (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
              )}
              {isAnswered && isThisSelected && !isThisCorrect && (
                <XCircle className="w-4 h-4 shrink-0 text-rose-600 dark:text-rose-400 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {/* Instant Feedback & Explanation */}
      {isAnswered && (
        <div
          className={`rounded-xl border p-3.5 space-y-2 ${
            isCorrect
              ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30'
              : 'border-rose-200 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/30'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-bold">
            {isCorrect ? (
              <span className="text-emerald-700 dark:text-emerald-300">
                Chính xác! Đáp án đúng là {OPTION_LABELS[question.correctIndex]}.
              </span>
            ) : (
              <span className="text-rose-700 dark:text-rose-300">
                Chưa đúng — Đáp án đúng là {OPTION_LABELS[question.correctIndex]} (câu này đã lưu vào Kho câu sai).
              </span>
            )}
          </div>
          <div className="text-xs sm:text-sm text-stone-800 dark:text-stone-200">
            <MathText text={question.explanation} />
          </div>
          {question.tip && (
            <div className="flex items-start gap-2 pt-2 border-t border-slate-200/80 dark:border-slate-700/80 text-xs text-amber-800 dark:text-amber-200">
              <Lightbulb className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
              <span>
                <strong>Mẹo nhớ nhanh:</strong> <MathText text={question.tip} />
              </span>
            </div>
          )}
        </div>
      )}
    </article>
  );
};

export default RoadmapView;
