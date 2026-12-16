import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  GraduationCap,
  Layers,
} from 'lucide-react';
import { ESSAY_MODELS } from '../data';
import { ChapterId, EssayModel, FrequencyLevel } from '../types';
import { FigureViewer } from './FigureViewer';
import { MathText } from './MathText';

function getFreqBadgeClass(freq: FrequencyLevel): string {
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

export function EssayGuide() {
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterId>('all');
  const [selectedId, setSelectedId] = useState<string>(ESSAY_MODELS[0]?.id ?? '');
  const [selfTestMode, setSelfTestMode] = useState(false);
  const [revealedSteps, setRevealedSteps] = useState<number[]>([]);

  const filteredModels = useMemo(() => {
    if (chapterFilter === 'all') return ESSAY_MODELS;
    return ESSAY_MODELS.filter((m) => m.chapter === chapterFilter);
  }, [chapterFilter]);

  useEffect(() => {
    if (filteredModels.length === 0) return;
    if (!filteredModels.some((m) => m.id === selectedId)) {
      setSelectedId(filteredModels[0].id);
    }
  }, [filteredModels, selectedId]);

  // Reset step-reveal state when changing essay or toggling selfTestMode
  useEffect(() => {
    setRevealedSteps([]);
  }, [selectedId, selfTestMode]);

  const currentIdx = useMemo(
    () => filteredModels.findIndex((m) => m.id === selectedId),
    [filteredModels, selectedId],
  );

  const selectedEssay: EssayModel | undefined =
    filteredModels[currentIdx >= 0 ? currentIdx : 0];

  const totalPoints = useMemo(() => {
    if (!selectedEssay) return 0;
    const raw = selectedEssay.steps.reduce((sum, s) => sum + s.points, 0);
    return Math.round(raw * 100) / 100;
  }, [selectedEssay]);

  const toggleStepReveal = (idx: number) => {
    setRevealedSteps((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
    );
  };

  return (
    <div className="space-y-5">
      {/* Header & Chapter Filter */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              12 Bài Tự luận Mẫu Chuẩn Đề cương (Thang 10 điểm)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              Hướng dẫn trình bày từng bước ăn trọn điểm, kèm sơ đồ mạch gốc, giản đồ dạng sóng và
              các lỗi hay bị trừ điểm.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['all', `Tất cả (${ESSAY_MODELS.length})`],
                ['DC-DC', 'Chương 1: DC–DC'],
                ['DC-AC', 'Chương 2: DC–AC'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setChapterFilter(key)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  chapterFilter === key
                    ? 'bg-teal-600 text-white border-teal-600'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Topic Selector + Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Topic Selector */}
        <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 shadow-sm space-y-2">
          <div className="px-2 py-1 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            Chọn dạng bài ({filteredModels.length})
          </div>

          {/* Mobile/tablet horizontal scroll or vertical compact list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 max-h-[540px] overflow-y-auto pr-0.5">
            {filteredModels.map((item, idx) => {
              const active = selectedEssay?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left rounded-xl border p-3 transition-all cursor-pointer ${
                    active
                      ? 'border-teal-600 bg-teal-50/80 dark:bg-teal-950/50 dark:border-teal-500 ring-1 ring-teal-500/30'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span className="text-[11px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-900 text-white dark:bg-slate-700">
                      {item.syllabusCode}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-1.5 py-0.5 rounded border ${getChapterBadgeClass(item.chapter)}`}
                    >
                      {item.chapter}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-1.5 py-0.5 rounded border ${getFreqBadgeClass(item.frequency)}`}
                    >
                      {item.frequency}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 line-clamp-2">
                    {idx + 1}. {item.title}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.subtopic} • Ngày {item.roadmapDay}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Detail Pane */}
        <div className="lg:col-span-8">
          {!selectedEssay ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-600 dark:text-slate-400">
              Không có bài tự luận mẫu nào trong bộ lọc hiện tại.
            </div>
          ) : (
            <div className="space-y-4">
              {/* Essay Header + Problem Statement */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-white dark:bg-slate-700">
                        {selectedEssay.syllabusCode}
                      </span>
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded border ${getChapterBadgeClass(selectedEssay.chapter)}`}
                      >
                        {selectedEssay.chapter}
                      </span>
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded border ${getFreqBadgeClass(selectedEssay.frequency)}`}
                      >
                        {selectedEssay.frequency}
                      </span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        Thang điểm: {totalPoints}đ
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100">
                      {selectedEssay.title}
                    </h3>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Chủ đề: {selectedEssay.subtopic}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelfTestMode((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                      selfTestMode
                        ? 'bg-teal-600 text-white border-teal-600'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {selfTestMode ? (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        Hiện toàn bộ lời giải
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        Tự giải (ẩn từng bước)
                      </>
                    )}
                  </button>
                </div>

                {/* Problem statement */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 p-4 space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    Đề bài
                  </div>
                  <div className="text-sm sm:text-base text-stone-900 dark:text-stone-100 leading-relaxed">
                    <MathText text={selectedEssay.problemStatement} />
                  </div>
                </div>

                {/* Attached Figures (PDF Schematics + SVG Waveforms) */}
                {selectedEssay.figureIds && selectedEssay.figureIds.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                      Sơ đồ mạch &amp; Giản đồ dạng sóng minh họa
                    </div>
                    <div
                      className={`grid gap-3 ${
                        selectedEssay.figureIds.length > 1
                          ? 'grid-cols-1 md:grid-cols-2'
                          : 'grid-cols-1'
                      }`}
                    >
                      {selectedEssay.figureIds.map((figId) => (
                        <FigureViewer key={figId} figureId={figId} />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Step-by-step Worked Solution */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                  <h4 className="text-base font-bold text-stone-900 dark:text-stone-100">
                    Lời giải chi tiết &amp; Phân bổ điểm
                  </h4>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                    Tổng: {totalPoints} / 10 điểm
                  </span>
                </div>

                <div className="space-y-3">
                  {selectedEssay.steps.map((step, idx) => {
                    const isVisible = !selfTestMode || revealedSteps.includes(idx);
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 overflow-hidden"
                      >
                        <div className="px-4 py-2.5 bg-slate-100/80 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2">
                          <div className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100">
                            Bước {idx + 1}: {step.stepTitle}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold px-2 py-0.5 rounded bg-teal-600 text-white">
                              +{step.points}đ
                            </span>
                            {selfTestMode && (
                              <button
                                type="button"
                                onClick={() => toggleStepReveal(idx)}
                                className="text-xs font-semibold px-2 py-0.5 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 cursor-pointer"
                              >
                                {isVisible ? 'Ẩn' : 'Xem bước này'}
                              </button>
                            )}
                          </div>
                        </div>
                        {isVisible ? (
                          <div className="p-4 text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
                            <MathText text={step.content} />
                          </div>
                        ) : (
                          <div className="p-4 text-xs text-slate-500 dark:text-slate-400 italic">
                            Đang ẩn để bạn tự nháp bước {idx + 1}. Nhấn &ldquo;Xem bước này&rdquo;
                            để đối chiếu.
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Highlighted Final Answer */}
                {(!selfTestMode || revealedSteps.length === selectedEssay.steps.length) && (
                  <div className="rounded-xl border-2 border-emerald-400 dark:border-emerald-600 bg-emerald-50/90 dark:bg-emerald-950/40 p-4 space-y-1.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      Đáp số chuẩn
                    </div>
                    <div className="text-sm sm:text-base font-semibold text-emerald-950 dark:text-emerald-100 leading-relaxed">
                      <MathText text={selectedEssay.finalAnswer} />
                    </div>
                  </div>
                )}

                {/* Amber Warning Box: Common Mistakes */}
                {selectedEssay.commonMistakes.length > 0 && (
                  <div className="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-4 space-y-2">
                    <div className="text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
                      Lỗi hay bị trừ điểm
                    </div>
                    <ul className="space-y-1.5 pl-5 list-disc text-xs sm:text-sm text-amber-950 dark:text-amber-100">
                      {selectedEssay.commonMistakes.map((mistake, mIdx) => (
                        <li key={mIdx} className="leading-relaxed">
                          <MathText text={mistake} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Prev / Next Essay Navigation */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    disabled={currentIdx <= 0}
                    onClick={() =>
                      currentIdx > 0 && setSelectedId(filteredModels[currentIdx - 1].id)
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-stone-800 dark:text-stone-100 text-xs sm:text-sm font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Bài trước
                  </button>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Bài {currentIdx + 1} / {filteredModels.length}
                  </span>
                  <button
                    type="button"
                    disabled={currentIdx < 0 || currentIdx >= filteredModels.length - 1}
                    onClick={() =>
                      currentIdx < filteredModels.length - 1 &&
                      setSelectedId(filteredModels[currentIdx + 1].id)
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    Bài tiếp
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EssayGuide;
