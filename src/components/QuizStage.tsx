import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { LessonData, QuizAttemptRecord } from '../types/curriculum';

interface QuizStageProps {
  lesson: LessonData;
  quizRecord: QuizAttemptRecord;
  onSelectAnswer: (questionIdx: number, optionIdx: number) => void;
  onSubmitQuiz: (score: number) => void;
  onRetryQuiz: () => void;
  onGoToSummary: () => void;
}

const OPTION_LABELS = ['①', '②', '③', '④'];

export const QuizStage: React.FC<QuizStageProps> = ({
  lesson,
  quizRecord,
  onSelectAnswer,
  onSubmitQuiz,
  onRetryQuiz,
  onGoToSummary,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);

  const questions = lesson.quiz;
  const answers = quizRecord.selectedAnswers;
  const answeredCount = answers.filter((a) => a !== null).length;
  const allAnswered = answeredCount === questions.length;

  const handleSubmit = () => {
    if (!allAnswered) return;
    const score = questions.reduce((acc, q, idx) => {
      return acc + (answers[idx] === q.correctIndex ? 1 : 0);
    }, 0);
    onSubmitQuiz(score);
  };

  const handleRetry = () => {
    setCurrentIdx(0);
    onRetryQuiz();
  };

  if (quizRecord.isSubmitted) {
    const score = quizRecord.lastScore ?? 0;
    return (
      <div className="space-y-6">
        {/* Score Summary Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
              <span>{lesson.shortTitle}</span>
              <span aria-hidden="true">·</span>
              <span>브라우저에 자동 저장됨</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 tabular-nums">
              확인 퀴즈 결과: {score} / {questions.length}문항 정답 ({score * 20}점)
            </h3>
            <p className="text-sm text-slate-600">
              {score === 5
                ? '모든 핵심 개념을 완벽하게 이해했습니다!'
                : score >= 3
                ? '핵심 내용을 잘 파악했습니다. 오답 해설을 확인해 보세요.'
                : '개념 설명이나 시뮬레이션을 다시 살펴본 뒤 재도전해 보세요.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {quizRecord.bestScore !== null && (
              <div className="px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm">
                <span className="text-slate-500">최고 기록 </span>
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  {quizRecord.bestScore}/5
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={handleRetry}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>다시 풀기</span>
            </button>
            <button
              type="button"
              onClick={onGoToSummary}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>정리 탭으로 이동</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* All 5 Questions Review with Explanations */}
        <div className="space-y-4">
          {questions.map((q, idx) => {
            const userChoice = answers[idx];
            const isCorrect = userChoice === q.correctIndex;
            return (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      <span className="text-slate-500 tabular-nums">문항 {idx + 1}</span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>정답</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-700">
                          <XCircle className="w-4 h-4" />
                          <span>오답</span>
                        </span>
                      )}
                    </div>
                    <h4 className="text-base font-semibold text-slate-900 leading-snug">
                      {q.question}
                    </h4>
                  </div>
                </div>

                {q.codeSnippet && (
                  <pre className="bg-slate-900 text-slate-100 rounded-xl p-4 text-sm font-mono overflow-x-auto leading-relaxed">
                    {q.codeSnippet}
                  </pre>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const isAnswer = optIdx === q.correctIndex;
                    const isPicked = optIdx === userChoice;

                    let boxClass = 'bg-slate-50 border-slate-200 text-slate-700';
                    if (isAnswer) {
                      boxClass = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold';
                    } else if (isPicked && !isAnswer) {
                      boxClass = 'bg-rose-50 border-rose-300 text-rose-900';
                    }

                    return (
                      <div
                        key={optIdx}
                        className={`border rounded-xl px-4 py-3 text-sm flex items-start gap-2.5 ${boxClass}`}
                      >
                        <span className="font-mono shrink-0">{OPTION_LABELS[optIdx]}</span>
                        <span className="flex-1">{opt}</span>
                        {isAnswer && (
                          <span className="text-xs font-semibold text-emerald-700 shrink-0">
                            정답
                          </span>
                        )}
                        {isPicked && !isAnswer && (
                          <span className="text-xs font-semibold text-rose-700 shrink-0">
                            내 선택
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-900">해설: </span>
                  {q.explanation}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const activeQuestion = questions[currentIdx];
  const selectedOption = answers[currentIdx];

  return (
    <div className="space-y-5">
      {/* Question Number Navigation & Saved Score Info */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {questions.map((q, idx) => {
            const isCurrent = idx === currentIdx;
            const isDone = answers[idx] !== null;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`min-w-[44px] min-h-[44px] px-3 rounded-xl text-sm font-mono font-semibold tabular-nums transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-sky-600 text-white'
                    : isDone
                    ? 'bg-sky-50 border border-sky-300 text-sky-800'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
                aria-label={`${idx + 1}번 문항`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 text-xs font-medium text-slate-500 tabular-nums">
          <span>
            응답 완료: <strong className="text-slate-900">{answeredCount} / 5</strong>
          </span>
          {quizRecord.bestScore !== null && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                이전 최고 기록: <strong className="text-sky-700">{quizRecord.bestScore} / 5</strong>
              </span>
            </>
          )}
        </div>
      </div>

      {/* Active Question Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-6">
        <div className="space-y-2">
          <div className="text-xs font-semibold text-sky-700 tabular-nums">
            확인 퀴즈 · 문항 {currentIdx + 1} / {questions.length}
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
            {activeQuestion.question}
          </h3>
        </div>

        {activeQuestion.codeSnippet && (
          <pre className="bg-slate-900 text-slate-100 rounded-xl p-4 text-sm font-mono overflow-x-auto leading-relaxed">
            {activeQuestion.codeSnippet}
          </pre>
        )}

        <div className="grid grid-cols-1 gap-3">
          {activeQuestion.options.map((optionText, optIdx) => {
            const isSelected = selectedOption === optIdx;
            return (
              <button
                key={optIdx}
                type="button"
                onClick={() => onSelectAnswer(currentIdx, optIdx)}
                className={`min-h-[56px] w-full text-left px-5 py-3.5 rounded-xl border transition-colors flex items-center gap-3.5 cursor-pointer ${
                  isSelected
                    ? 'bg-sky-50 border-sky-500 text-sky-950 ring-2 ring-sky-500/20 font-semibold'
                    : 'bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-800'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm font-mono font-bold shrink-0 ${
                    isSelected ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {optIdx + 1}
                </span>
                <span className="text-sm sm:text-base leading-snug">{optionText}</span>
              </button>
            );
          })}
        </div>

        {/* Bottom Prev/Next & Submit Bar */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentIdx((p) => Math.max(0, p - 1))}
              disabled={currentIdx === 0}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 disabled:opacity-40 text-sm font-semibold text-slate-700 whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>이전 문항</span>
            </button>
            <button
              type="button"
              onClick={() => setCurrentIdx((p) => Math.min(questions.length - 1, p + 1))}
              disabled={currentIdx === questions.length - 1}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 disabled:opacity-40 text-sm font-semibold text-slate-700 whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
            >
              <span>다음 문항</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={!allAnswered}
            className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:bg-slate-200 disabled:text-slate-500 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {allAnswered ? '5문항 제출 및 채점하기' : `${5 - answeredCount}문항 남음`}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
