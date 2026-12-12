import React from 'react';
import { LessonData, LessonId, LessonProgress } from '../types/curriculum';

interface LessonSelectorProps {
  lessons: LessonData[];
  activeLessonId: LessonId;
  progressByLesson: Record<LessonId, LessonProgress>;
  onSelectLesson: (id: LessonId) => void;
}

export const LessonSelector: React.FC<LessonSelectorProps> = ({
  lessons,
  activeLessonId,
  progressByLesson,
  onSelectLesson,
}) => {
  return (
    <div
      className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
      role="tablist"
      aria-label="차시 선택"
    >
      {lessons.map((lesson) => {
        const isActive = lesson.id === activeLessonId;
        const progress = progressByLesson[lesson.id];
        const bestScore = progress?.quiz.bestScore;

        return (
          <button
            key={lesson.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectLesson(lesson.id)}
            className={`min-h-[48px] px-4 py-2.5 rounded-xl border text-left transition-colors whitespace-nowrap shrink-0 flex items-center gap-3 cursor-pointer ${
              isActive
                ? 'bg-sky-600 border-sky-600 text-white'
                : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
            }`}
          >
            <span className="text-sm font-semibold">{lesson.shortTitle}</span>
            <span
              className={`text-xs font-mono tabular-nums ${
                isActive ? 'text-sky-100' : 'text-slate-400'
              }`}
            >
              {bestScore !== null ? `${bestScore}/5` : '미응시'}
            </span>
          </button>
        );
      })}
    </div>
  );
};
