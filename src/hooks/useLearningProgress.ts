import { useCallback, useEffect, useState } from 'react';
import {
  LearningProgressStore,
  LessonId,
  LessonProgress,
  StageId,
} from '../types/curriculum';

const STORAGE_KEY = 'algo_learning_progress_v1';

const createEmptyLessonProgress = (): LessonProgress => ({
  completedStages: [],
  quiz: {
    selectedAnswers: [null, null, null, null, null],
    isSubmitted: false,
    lastScore: null,
    bestScore: null,
    attemptsCount: 0,
    lastUpdatedAt: null,
  },
});

const createInitialStore = (): LearningProgressStore => ({
  version: 1,
  activeLessonId: 'lesson-1',
  activeStageId: 'concept',
  lessons: {
    'lesson-1': createEmptyLessonProgress(),
    'lesson-2': createEmptyLessonProgress(),
    'lesson-3': createEmptyLessonProgress(),
    'lesson-4': createEmptyLessonProgress(),
    'lesson-5': createEmptyLessonProgress(),
  },
});

function loadStore(): LearningProgressStore {
  if (typeof window === 'undefined') return createInitialStore();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialStore();
    const parsed = JSON.parse(raw) as Partial<LearningProgressStore>;
    const base = createInitialStore();
    if (!parsed || typeof parsed !== 'object' || !parsed.lessons) {
      return base;
    }
    const mergedLessons = { ...base.lessons };
    (Object.keys(base.lessons) as LessonId[]).forEach((id) => {
      const saved = parsed.lessons?.[id];
      if (saved) {
        mergedLessons[id] = {
          completedStages: Array.isArray(saved.completedStages) ? saved.completedStages : [],
          quiz: {
            selectedAnswers:
              Array.isArray(saved.quiz?.selectedAnswers) && saved.quiz.selectedAnswers.length === 5
                ? saved.quiz.selectedAnswers
                : [null, null, null, null, null],
            isSubmitted: Boolean(saved.quiz?.isSubmitted),
            lastScore: typeof saved.quiz?.lastScore === 'number' ? saved.quiz.lastScore : null,
            bestScore: typeof saved.quiz?.bestScore === 'number' ? saved.quiz.bestScore : null,
            attemptsCount: typeof saved.quiz?.attemptsCount === 'number' ? saved.quiz.attemptsCount : 0,
            lastUpdatedAt: typeof saved.quiz?.lastUpdatedAt === 'string' ? saved.quiz.lastUpdatedAt : null,
          },
        };
      }
    });
    return {
      version: 1,
      activeLessonId: parsed.activeLessonId && mergedLessons[parsed.activeLessonId] ? parsed.activeLessonId : 'lesson-1',
      activeStageId: parsed.activeStageId ?? 'concept',
      lessons: mergedLessons,
    };
  } catch {
    return createInitialStore();
  }
}

export function useLearningProgress() {
  const [store, setStore] = useState<LearningProgressStore>(() => loadStore());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [store]);

  const setActiveNavigation = useCallback((lessonId: LessonId, stageId: StageId) => {
    setStore((prev) => ({
      ...prev,
      activeLessonId: lessonId,
      activeStageId: stageId,
    }));
  }, []);

  const markStageCompleted = useCallback((lessonId: LessonId, stageId: StageId) => {
    setStore((prev) => {
      const target = prev.lessons[lessonId];
      if (target.completedStages.includes(stageId)) return prev;
      return {
        ...prev,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...target,
            completedStages: [...target.completedStages, stageId],
          },
        },
      };
    });
  }, []);

  const updateQuizAnswer = useCallback(
    (lessonId: LessonId, questionIdx: number, optionIdx: number) => {
      setStore((prev) => {
        const target = prev.lessons[lessonId];
        if (target.quiz.isSubmitted) return prev;
        const nextAnswers = [...target.quiz.selectedAnswers];
        nextAnswers[questionIdx] = optionIdx;
        return {
          ...prev,
          lessons: {
            ...prev.lessons,
            [lessonId]: {
              ...target,
              quiz: {
                ...target.quiz,
                selectedAnswers: nextAnswers,
              },
            },
          },
        };
      });
    },
    []
  );

  const submitQuiz = useCallback((lessonId: LessonId, score: number) => {
    setStore((prev) => {
      const target = prev.lessons[lessonId];
      const prevBest = target.quiz.bestScore ?? 0;
      const nextBest = Math.max(prevBest, score);
      const completed = target.completedStages.includes('quiz')
        ? target.completedStages
        : [...target.completedStages, 'quiz' as StageId];

      return {
        ...prev,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            completedStages: completed,
            quiz: {
              ...target.quiz,
              isSubmitted: true,
              lastScore: score,
              bestScore: nextBest,
              attemptsCount: target.quiz.attemptsCount + 1,
              lastUpdatedAt: new Date().toISOString(),
            },
          },
        },
      };
    });
  }, []);

  const retryQuiz = useCallback((lessonId: LessonId) => {
    setStore((prev) => {
      const target = prev.lessons[lessonId];
      return {
        ...prev,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...target,
            quiz: {
              ...target.quiz,
              selectedAnswers: [null, null, null, null, null],
              isSubmitted: false,
            },
          },
        },
      };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    const fresh = createInitialStore();
    setStore(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
  }, []);

  return {
    store,
    setActiveNavigation,
    markStageCompleted,
    updateQuizAnswer,
    submitQuiz,
    retryQuiz,
    resetAllProgress,
  };
}
