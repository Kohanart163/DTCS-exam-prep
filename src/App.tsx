import React, { useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  Calculator,
  CalendarDays,
  ClipboardCheck,
  FileCheck2,
  FileText,
  LayoutDashboard,
  Menu,
  Moon,
  MoreHorizontal,
  RotateCcw,
  Sun,
  X,
  Zap,
} from 'lucide-react';
import { ALL_QUESTIONS } from './data';
import { StudyProvider, useStudyStore } from './hooks/useStudyStore';
import type { ActiveTab } from './types';
import Dashboard, { type NavigateOptions } from './components/Dashboard';
import ExamAnalyticsView from './components/ExamAnalyticsView';
import PastExamsView from './components/PastExamsView';
import RoadmapView from './components/RoadmapView';
import TheoryPractice from './components/TheoryPractice';
import ExamRoom from './components/ExamRoom';
import EssayGuide from './components/EssayGuide';
import QuickCalculator from './components/QuickCalculator';

interface NavItem {
  id: ActiveTab;
  label: string;
  shortLabel: string;
  group: 'strategy' | 'practice';
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Tổng quan', shortLabel: 'Tổng quan', group: 'strategy', icon: LayoutDashboard },
  { id: 'analytics', label: 'Thống kê đề thật', shortLabel: 'Thống kê', group: 'strategy', icon: BarChart3 },
  { id: 'roadmap', label: 'Lộ trình 3 ngày', shortLabel: 'Lộ trình', group: 'strategy', icon: CalendarDays },
  { id: 'past-exams', label: 'Đề thi thật (12 đề)', shortLabel: 'Đề thật', group: 'practice', icon: FileCheck2 },
  { id: 'theory', label: 'Ôn Lý thuyết', shortLabel: 'Lý thuyết', group: 'practice', icon: BookOpen },
  { id: 'exam', label: 'Phòng Thi & Câu sai', shortLabel: 'Phòng thi', group: 'practice', icon: ClipboardCheck },
  { id: 'essays', label: 'Tự luận mẫu', shortLabel: 'Tự luận', group: 'practice', icon: FileText },
  { id: 'calculator', label: 'Máy tính nhanh', shortLabel: 'Máy tính', group: 'practice', icon: Calculator },
];

const MOBILE_PRIMARY_IDS: ActiveTab[] = ['dashboard', 'analytics', 'past-exams', 'exam'];
const MOBILE_PRIMARY_ITEMS = NAV_ITEMS.filter((item) => MOBILE_PRIMARY_IDS.includes(item.id));
const MOBILE_MORE_ITEMS = NAV_ITEMS.filter((item) => !MOBILE_PRIMARY_IDS.includes(item.id));

const AppShell: React.FC = () => {
  const { theme, toggleTheme, directAnswers, wrongIds, resetAllProgress } = useStudyStore();

  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const [theoryInitialMode, setTheoryInitialMode] = useState<
    'all' | 'top20' | 'speed30' | 'wrong' | undefined
  >(undefined);
  const [examInitialSubTab, setExamInitialSubTab] = useState<
    'exams' | 'wrong' | 'bookmarks' | 'history' | undefined
  >(undefined);
  const [examInitialExamId, setExamInitialExamId] = useState<string | undefined>(undefined);
  const [examNavKey, setExamNavKey] = useState(0);

  const [pastExamInitialId, setPastExamInitialId] = useState<string | undefined>(undefined);
  const [pastExamInitialQuestionId, setPastExamInitialQuestionId] = useState<string | undefined>(undefined);

  const answeredCount = Object.keys(directAnswers).length;
  const totalCount = ALL_QUESTIONS.length;

  const handleNavigate = (tab: ActiveTab, options?: NavigateOptions) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    setMobileMoreOpen(false);

    if (tab === 'theory') {
      setTheoryInitialMode(options?.theoryMode);
    }
    if (tab === 'exam' && options) {
      setExamInitialSubTab(options.examSubTab);
      setExamInitialExamId(options.examId);
      setExamNavKey((k) => k + 1);
    }
    if (tab === 'past-exams' && options?.pastExamId) {
      setPastExamInitialId(options.pastExamId);
      setPastExamInitialQuestionId(options.pastQuestionId);
    }
  };

  const handleJumpToPastExam = (examId: string, questionId: string) => {
    setPastExamInitialId(examId);
    setPastExamInitialQuestionId(questionId);
    setActiveTab('past-exams');
    setMobileMenuOpen(false);
    setMobileMoreOpen(false);
  };

  const currentNav = NAV_ITEMS.find((item) => item.id === activeTab) ?? NAV_ITEMS[0];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-stone-900 dark:text-stone-100 flex flex-col lg:flex-row">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-[#0f3460] dark:bg-slate-900 text-slate-100 border-r border-[#0b2749] dark:border-slate-800 z-30">
        <div className="p-5 border-b border-white/10 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-500 text-slate-950 flex items-center justify-center shadow-xs shrink-0">
              <Zap className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold tracking-tight text-white truncate">
                EE2021 Exam Prep
              </div>
              <div className="text-[11px] text-teal-200 truncate">
                Cơ sở Điện tử Công suất
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-4 overflow-y-auto" aria-label="Điều hướng chính">
          {(
            [
              { key: 'strategy', title: 'Tổng quan & Chiến lược' },
              { key: 'practice', title: 'Đề thi & Thực hành' },
            ] as const
          ).map((section) => (
            <div key={section.key} className="space-y-1">
              <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {section.title}
              </div>
              {NAV_ITEMS.filter((item) => item.group === section.key).map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-teal-600 text-white shadow-xs'
                        : 'text-slate-200 hover:bg-white/10 dark:hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.id === 'exam' && wrongIds.length > 0 && (
                      <span className="shrink-0 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white">
                        {wrongIds.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10 dark:border-slate-800 space-y-3">
          <div className="rounded-xl bg-white/10 dark:bg-slate-800/80 p-3 text-xs space-y-1.5">
            <div className="flex items-center justify-between text-slate-200">
              <span>Đã luyện trực tiếp</span>
              <span className="font-bold text-teal-300">
                {answeredCount}/{totalCount}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-white/15 dark:bg-slate-700 overflow-hidden">
              <div
                className="h-full bg-teal-400 transition-all duration-300"
                style={{
                  width: `${totalCount > 0 ? Math.round((answeredCount / totalCount) * 100) : 0}%`,
                }}
              />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen pb-20 lg:pb-0">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                aria-label="Mở menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="lg:hidden inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#0f3460] dark:bg-teal-600 text-white">
                    <Zap className="w-3.5 h-3.5" />
                  </span>
                  <h2 className="text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100 truncate">
                    {currentNav.label}
                  </h2>
                </div>
                <p className="hidden sm:block text-xs text-stone-500 dark:text-stone-400 truncate">
                  Ôn tập &amp; Luyện thi EE2021 · Đã làm {answeredCount}/{totalCount} câu · {wrongIds.length} câu cần ôn lại
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-stone-800 dark:text-stone-100 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                title={theme === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-amber-400" />
                    <span className="hidden sm:inline">Sáng</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-[#0f3460]" />
                    <span className="hidden sm:inline">Tối</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setConfirmResetOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 hover:bg-rose-50 dark:hover:bg-rose-950/60 transition-colors cursor-pointer"
                title="Đặt lại toàn bộ tiến độ học tập"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Đặt lại tiến độ</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6">
          {activeTab === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
          {activeTab === 'analytics' && (
            <ExamAnalyticsView onJumpToPastExam={handleJumpToPastExam} />
          )}
          {activeTab === 'past-exams' && (
            <PastExamsView
              initialExamId={pastExamInitialId}
              initialQuestionId={pastExamInitialQuestionId}
              onClearInitial={() => {
                setPastExamInitialId(undefined);
                setPastExamInitialQuestionId(undefined);
              }}
            />
          )}
          {activeTab === 'roadmap' && <RoadmapView onNavigate={handleNavigate} />}
          {activeTab === 'theory' && (
            <TheoryPractice
              initialMode={theoryInitialMode}
              onClearInitialMode={() => setTheoryInitialMode(undefined)}
            />
          )}
          {activeTab === 'exam' && (
            <ExamRoom
              key={examNavKey}
              initialSubTab={examInitialSubTab}
              initialExamId={examInitialExamId}
            />
          )}
          {activeTab === 'essays' && <EssayGuide />}
          {activeTab === 'calculator' && <QuickCalculator />}
        </main>
      </div>

      {/* Mobile "Thêm" Popover Sheet */}
      {mobileMoreOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-xs"
          onClick={() => setMobileMoreOpen(false)}
        >
          <div
            className="fixed bottom-16 right-2 left-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-2 shadow-2xl grid grid-cols-2 gap-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            {MOBILE_MORE_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-teal-600 text-white'
                      : 'bg-slate-50 dark:bg-slate-800 text-stone-800 dark:text-stone-100 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-20 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-1 py-1 grid grid-cols-5 gap-0.5"
        aria-label="Điều hướng di động"
      >
        {MOBILE_PRIMARY_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className={`relative flex flex-col items-center justify-center py-1.5 px-1 rounded-lg text-[10px] font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 font-semibold'
                  : 'text-stone-600 dark:text-stone-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span className="truncate max-w-full">{item.shortLabel}</span>
              {item.id === 'exam' && wrongIds.length > 0 && (
                <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-rose-500" />
              )}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setMobileMoreOpen((o) => !o)}
          className={`relative flex flex-col items-center justify-center py-1.5 px-1 rounded-lg text-[10px] font-medium transition-colors cursor-pointer ${
            mobileMoreOpen || MOBILE_MORE_ITEMS.some((i) => i.id === activeTab)
              ? 'text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 font-semibold'
              : 'text-stone-600 dark:text-stone-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <MoreHorizontal className="w-4 h-4 mb-0.5" />
          <span>Thêm</span>
        </button>
      </nav>

      {/* Mobile Slide-over Drawer */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 flex bg-slate-950/70 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] bg-[#0f3460] dark:bg-slate-900 text-slate-100 h-full flex flex-col shadow-2xl border-r border-white/10 dark:border-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 flex items-center justify-between border-b border-white/10 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-500 text-slate-950 flex items-center justify-center">
                  <Zap className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">EE2021 Exam Prep</div>
                  <div className="text-[11px] text-teal-200">Điện tử Công suất</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                aria-label="Đóng menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-teal-600 text-white'
                        : 'text-slate-200 hover:bg-white/10 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </span>
                    {item.id === 'exam' && wrongIds.length > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white">
                        {wrongIds.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Reset Progress Confirmation Modal */}
      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs"
          onClick={() => setConfirmResetOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-rose-100 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400 shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3
                  id="reset-dialog-title"
                  className="text-base font-bold text-stone-900 dark:text-stone-100"
                >
                  Xác nhận đặt lại toàn bộ tiến độ?
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1">
                  Hành động này sẽ xóa các đáp án đã chọn, kho câu sai, danh sách đánh dấu, checklist lộ trình 3 ngày, tiến độ Kho đề thi thật (12 đề) và lịch sử thi thử. Không thể hoàn tác.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={() => {
                  resetAllProgress();
                  setConfirmResetOpen(false);
                }}
                className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-rose-600 hover:bg-rose-700 text-white transition-colors cursor-pointer"
              >
                Xóa &amp; Đặt lại
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <StudyProvider>
      <AppShell />
    </StudyProvider>
  );
}

export default App;
