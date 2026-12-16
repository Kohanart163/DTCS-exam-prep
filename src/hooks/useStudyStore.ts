import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ExamAttempt, PastExamProgress } from '../types';

const STORAGE_KEY = 'ee2021_study_state_v1';

export interface StudyState {
  theme: 'light' | 'dark';
  directAnswers: Record<string, number>;
  wrongIds: string[];
  bookmarkedIds: string[];
  completedRoadmapTasks: string[];
  examHistory: ExamAttempt[];
  pastExamProgress: Record<string, PastExamProgress>;
}

export interface StudyContextValue extends StudyState {
  toggleTheme: () => void;
  recordDirectAnswer: (questionId: string, optionIndex: number, isCorrect: boolean) => void;
  clearDirectAnswer: (questionId: string) => void;
  recordExamResult: (
    attempt: ExamAttempt,
    questionResults: Array<{ questionId: string; isCorrect: boolean }>
  ) => void;
  toggleBookmark: (questionId: string) => void;
  toggleRoadmapTask: (taskId: string) => void;
  togglePastExamSubCheck: (examId: string, subKey: string) => void;
  setPastExamSelfScore: (examId: string, questionId: string, score: number) => void;
  togglePastExamCompleted: (examId: string) => void;
  resetAllProgress: () => void;
}

const DEFAULT_STATE: StudyState = {
  theme: 'light',
  directAnswers: {},
  wrongIds: [],
  bookmarkedIds: [],
  completedRoadmapTasks: [],
  examHistory: [],
  pastExamProgress: {},
};

const EMPTY_PAST_EXAM_PROGRESS: PastExamProgress = {
  checkedSubKeys: [],
  selfScores: {},
  completed: false,
  lastVisitedAt: '',
};

function sanitizeStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return Array.from(new Set(val.filter((item): item is string => typeof item === 'string')));
}

function sanitizeDirectAnswers(val: unknown): Record<string, number> {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return {};
  const result: Record<string, number> = {};
  for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
    if (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 3) {
      result[k] = v;
    }
  }
  return result;
}

function sanitizePastExamProgress(val: unknown): Record<string, PastExamProgress> {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return {};
  const result: Record<string, PastExamProgress> = {};
  for (const [examId, rawItem] of Object.entries(val as Record<string, unknown>)) {
    if (!rawItem || typeof rawItem !== 'object' || Array.isArray(rawItem)) continue;
    const item = rawItem as Partial<PastExamProgress>;
    const selfScores: Record<string, number> = {};
    if (item.selfScores && typeof item.selfScores === 'object' && !Array.isArray(item.selfScores)) {
      for (const [qId, score] of Object.entries(item.selfScores as Record<string, unknown>)) {
        if (typeof score === 'number' && Number.isFinite(score) && score >= 0) {
          selfScores[qId] = score;
        }
      }
    }
    result[examId] = {
      checkedSubKeys: sanitizeStringArray(item.checkedSubKeys),
      selfScores,
      completed: Boolean(item.completed),
      lastVisitedAt: typeof item.lastVisitedAt === 'string' ? item.lastVisitedAt : '',
    };
  }
  return result;
}

function loadInitialState(): StudyState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyState> & { dark?: boolean; darkMode?: boolean };
    if (!parsed || typeof parsed !== 'object') return DEFAULT_STATE;
    const theme: 'light' | 'dark' =
      parsed.theme === 'dark' || parsed.dark === true || parsed.darkMode === true ? 'dark' : 'light';
    return {
      theme,
      directAnswers: sanitizeDirectAnswers(parsed.directAnswers),
      wrongIds: sanitizeStringArray(parsed.wrongIds),
      bookmarkedIds: sanitizeStringArray(parsed.bookmarkedIds),
      completedRoadmapTasks: sanitizeStringArray(parsed.completedRoadmapTasks),
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      pastExamProgress: sanitizePastExamProgress(parsed.pastExamProgress),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const StudyContext = createContext<StudyContextValue | null>(null);

export const StudyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StudyState>(loadInitialState);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', state.theme === 'dark');
    }
  }, [state.theme]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [state]);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const recordDirectAnswer = useCallback(
    (questionId: string, optionIndex: number, isCorrect: boolean) => {
      setState((prev) => {
        const nextDirectAnswers = { ...prev.directAnswers, [questionId]: optionIndex };
        const wrongSet = new Set(prev.wrongIds);
        if (isCorrect) {
          wrongSet.delete(questionId);
        } else {
          wrongSet.add(questionId);
        }
        return {
          ...prev,
          directAnswers: nextDirectAnswers,
          wrongIds: Array.from(wrongSet),
        };
      });
    },
    []
  );

  const clearDirectAnswer = useCallback((questionId: string) => {
    setState((prev) => {
      if (!(questionId in prev.directAnswers)) return prev;
      const nextDirectAnswers = { ...prev.directAnswers };
      delete nextDirectAnswers[questionId];
      return {
        ...prev,
        directAnswers: nextDirectAnswers,
      };
    });
  }, []);

  const recordExamResult = useCallback(
    (attempt: ExamAttempt, questionResults: Array<{ questionId: string; isCorrect: boolean }>) => {
      setState((prev) => {
        const wrongSet = new Set(prev.wrongIds);
        for (const item of questionResults) {
          if (item.isCorrect) {
            wrongSet.delete(item.questionId);
          } else {
            wrongSet.add(item.questionId);
          }
        }
        return {
          ...prev,
          wrongIds: Array.from(wrongSet),
          examHistory: [attempt, ...prev.examHistory],
        };
      });
    },
    []
  );

  const toggleBookmark = useCallback((questionId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedIds.includes(questionId);
      const nextBookmarks = exists
        ? prev.bookmarkedIds.filter((id) => id !== questionId)
        : [...prev.bookmarkedIds, questionId];
      return {
        ...prev,
        bookmarkedIds: nextBookmarks,
      };
    });
  }, []);

  const toggleRoadmapTask = useCallback((taskId: string) => {
    setState((prev) => {
      const exists = prev.completedRoadmapTasks.includes(taskId);
      const nextTasks = exists
        ? prev.completedRoadmapTasks.filter((id) => id !== taskId)
        : [...prev.completedRoadmapTasks, taskId];
      return {
        ...prev,
        completedRoadmapTasks: nextTasks,
      };
    });
  }, []);

  const togglePastExamSubCheck = useCallback((examId: string, subKey: string) => {
    setState((prev) => {
      const current = prev.pastExamProgress[examId] ?? EMPTY_PAST_EXAM_PROGRESS;
      const exists = current.checkedSubKeys.includes(subKey);
      const nextChecked = exists
        ? current.checkedSubKeys.filter((k) => k !== subKey)
        : [...current.checkedSubKeys, subKey];
      return {
        ...prev,
        pastExamProgress: {
          ...prev.pastExamProgress,
          [examId]: {
            ...current,
            checkedSubKeys: nextChecked,
            lastVisitedAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const setPastExamSelfScore = useCallback((examId: string, questionId: string, score: number) => {
    setState((prev) => {
      const current = prev.pastExamProgress[examId] ?? EMPTY_PAST_EXAM_PROGRESS;
      const sanitized = Number.isFinite(score) && score >= 0 ? score : 0;
      return {
        ...prev,
        pastExamProgress: {
          ...prev.pastExamProgress,
          [examId]: {
            ...current,
            selfScores: {
              ...current.selfScores,
              [questionId]: sanitized,
            },
            lastVisitedAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const togglePastExamCompleted = useCallback((examId: string) => {
    setState((prev) => {
      const current = prev.pastExamProgress[examId] ?? EMPTY_PAST_EXAM_PROGRESS;
      return {
        ...prev,
        pastExamProgress: {
          ...prev.pastExamProgress,
          [examId]: {
            ...current,
            completed: !current.completed,
            lastVisitedAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      theme: prev.theme,
    }));
  }, []);

  const value = useMemo<StudyContextValue>(
    () => ({
      ...state,
      toggleTheme,
      recordDirectAnswer,
      clearDirectAnswer,
      recordExamResult,
      toggleBookmark,
      toggleRoadmapTask,
      togglePastExamSubCheck,
      setPastExamSelfScore,
      togglePastExamCompleted,
      resetAllProgress,
    }),
    [
      state,
      toggleTheme,
      recordDirectAnswer,
      clearDirectAnswer,
      recordExamResult,
      toggleBookmark,
      toggleRoadmapTask,
      togglePastExamSubCheck,
      setPastExamSelfScore,
      togglePastExamCompleted,
      resetAllProgress,
    ]
  );

  return React.createElement(StudyContext.Provider, { value }, children);
};

export function useStudyStore(): StudyContextValue {
  const ctx = useContext(StudyContext);
  if (!ctx) {
    throw new Error('useStudyStore must be used inside a <StudyProvider>');
  }
  return ctx;
}
