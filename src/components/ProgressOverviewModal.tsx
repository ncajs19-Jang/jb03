import React, { useState } from 'react';
import { X, Trash2, ArrowRight } from 'lucide-react';
import { LessonData, LessonId, LessonProgress } from '../types/curriculum';

interface ProgressOverviewModalProps {
  isOpen: boolean;
  lessons: LessonData[];
  progressByLesson: Record<LessonId, LessonProgress>;
  onClose: () => void;
  onJumpToLesson: (lessonId: LessonId) => void;
  onResetAll: () => void;
}

export const ProgressOverviewModal: React.FC<ProgressOverviewModalProps> = ({
  isOpen,
  lessons,
  progressByLesson,
  onClose,
  onJumpToLesson,
  onResetAll,
}) => {
  const [confirmingReset, setConfirmingReset] = useState(false);

  if (!isOpen) return null;

  const totalBestScore = lessons.reduce((sum, l) => {
    const best = progressByLesson[l.id]?.quiz.bestScore;
    return sum + (best ?? 0);
  }, 0);
  const completedQuizLessons = lessons.filter(
    (l) => progressByLesson[l.id]?.quiz.bestScore !== null
  ).length;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="progress-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl overflow-hidden shadow-xl">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2 id="progress-modal-title" className="text-lg font-bold text-slate-900">
              내 알고리즘 학습 기록
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              모든 퀴즈 점수와 학습 이력은 현재 브라우저에만 저장됩니다.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-800 cursor-pointer"
            aria-label="창 닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Summary Row */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="text-xs text-slate-500">확인 퀴즈 완료 차시</div>
              <div className="text-2xl font-mono font-bold text-slate-900 tabular-nums mt-1">
                {completedQuizLessons} / {lessons.length}차시
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="text-xs text-slate-500">단원 누적 최고 점수</div>
              <div className="text-2xl font-mono font-bold text-sky-700 tabular-nums mt-1">
                {totalBestScore} / {lessons.length * 5}문항
              </div>
            </div>
          </div>

          {/* Per-lesson Breakdown */}
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
            {lessons.map((lesson) => {
              const p = progressByLesson[lesson.id];
              const best = p?.quiz.bestScore;
              const last = p?.quiz.lastScore;
              return (
                <div
                  key={lesson.id}
                  className="px-4 py-3.5 bg-white flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{lesson.shortTitle}</div>
                    <div className="text-xs text-slate-500 mt-0.5 tabular-nums">
                      {best !== null
                        ? `최고 ${best}/5 · 최근 ${last ?? best}/5 · 응시 ${p.quiz.attemptsCount}회`
                        : '아직 퀴즈 기록이 없습니다'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onJumpToLesson(lesson.id);
                      onClose();
                    }}
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                  >
                    <span>이동</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer with Inline Reset Confirmation */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          {!confirmingReset ? (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>브라우저 저장 기록 초기화</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-rose-700">
                모든 점수를 삭제할까요?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmingReset(false);
                }}
                className="min-h-[38px] px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
              >
                초기화 확인
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="min-h-[38px] px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                취소
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer ml-auto"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
