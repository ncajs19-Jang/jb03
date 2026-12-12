import React, { useState } from 'react';
import { ArrowRight, CheckSquare, Square, Award, Lightbulb } from 'lucide-react';
import { LessonData, QuizAttemptRecord } from '../types/curriculum';

interface SummaryStageProps {
  lesson: LessonData;
  hasNextLesson: boolean;
  quizRecord: QuizAttemptRecord;
  onGoToNextLesson: () => void;
  onGoToQuiz: () => void;
  onOpenOverview: () => void;
}

export const SummaryStage: React.FC<SummaryStageProps> = ({
  lesson,
  hasNextLesson,
  quizRecord,
  onGoToNextLesson,
  onGoToQuiz,
  onOpenOverview,
}) => {
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="space-y-6">
      {/* Key Takeaways */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-slate-900">핵심 개념 한눈에 정리</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {lesson.summary.keyTakeaways.map((item) => (
            <div key={item.term} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
              <div className="text-sm font-bold text-sky-800">{item.term}</div>
              <p className="text-sm text-slate-700 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      {lesson.summary.comparisonTable && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h3 className="text-lg font-bold text-slate-900">핵심 비교표</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  {lesson.summary.comparisonTable.headers.map((header) => (
                    <th key={header} className="py-2.5 pr-4 font-semibold whitespace-nowrap">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {lesson.summary.comparisonTable.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-3 pr-4 leading-relaxed ${
                          cIdx === 0 ? 'font-semibold text-slate-900 whitespace-nowrap' : ''
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Misconception Clarifier */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-base font-bold text-slate-900">
          <Lightbulb className="w-4 h-4 text-amber-600" />
          <span>헷갈리기 쉬운 오개념 바로잡기</span>
        </div>
        <div className="space-y-3">
          {lesson.summary.misconceptions.map((m, idx) => (
            <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-rose-50/70 border border-rose-200 rounded-xl p-4">
                <div className="text-xs font-semibold text-rose-700 mb-1">흔한 오해</div>
                <p className="text-sm text-slate-800 leading-relaxed">{m.myth}</p>
              </div>
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4">
                <div className="text-xs font-semibold text-emerald-700 mb-1">정확한 사실</div>
                <p className="text-sm text-slate-800 leading-relaxed">{m.truth}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Self-check Checklist */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-bold text-slate-900">스스로 점검하기</h3>
          <span className="text-xs text-slate-500">항목을 터치해 체크해 보세요</span>
        </div>
        <div className="space-y-2">
          {lesson.summary.selfCheckItems.map((item, idx) => {
            const checked = Boolean(checkedItems[idx]);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggleCheck(idx)}
                className={`w-full min-h-[48px] text-left px-4 py-3 rounded-xl border transition-colors flex items-center gap-3 cursor-pointer ${
                  checked
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800'
                }`}
              >
                {checked ? (
                  <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <Square className="w-5 h-5 text-slate-400 shrink-0" />
                )}
                <span className="text-sm sm:text-base">{item}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bottom Quiz Record & Navigation CTA */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Award className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-semibold text-slate-900">
              {lesson.shortTitle} 확인 퀴즈 기록
            </div>
            <p className="text-sm text-slate-600 tabular-nums mt-0.5">
              {quizRecord.bestScore !== null
                ? `최고 점수 ${quizRecord.bestScore} / 5문항 (${quizRecord.bestScore * 20}점) · 응시 ${quizRecord.attemptsCount}회`
                : '아직 확인 퀴즈를 제출하지 않았습니다.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {quizRecord.bestScore === null && (
            <button
              type="button"
              onClick={onGoToQuiz}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-slate-700 whitespace-nowrap cursor-pointer"
            >
              퀴즈 풀러 가기
            </button>
          )}
          {hasNextLesson ? (
            <button
              type="button"
              onClick={onGoToNextLesson}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>다음 차시로 이동</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenOverview}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>전체 단원 성취도 확인</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
