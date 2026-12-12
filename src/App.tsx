/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { LESSONS } from './data/lessons';
import { useLearningProgress } from './hooks/useLearningProgress';
import { LessonId, StageId } from './types/curriculum';
import { TopBar } from './components/TopBar';
import { LessonSelector } from './components/LessonSelector';
import { StageTabs } from './components/StageTabs';
import { ConceptStage } from './components/ConceptStage';
import { SimulationStage } from './components/SimulationStage';
import { QuizStage } from './components/QuizStage';
import { SummaryStage } from './components/SummaryStage';
import { ProgressOverviewModal } from './components/ProgressOverviewModal';

export default function App() {
  const {
    store,
    setActiveNavigation,
    markStageCompleted,
    updateQuizAnswer,
    submitQuiz,
    retryQuiz,
    resetAllProgress,
  } = useLearningProgress();

  const [isOverviewOpen, setIsOverviewOpen] = useState(false);

  const activeLessonIndex = Math.max(
    0,
    LESSONS.findIndex((l) => l.id === store.activeLessonId)
  );
  const activeLesson = LESSONS[activeLessonIndex] ?? LESSONS[0];
  const activeStage = store.activeStageId;
  const lessonProgress = store.lessons[activeLesson.id];

  // Mark visited stage (concept, simulation, summary) as viewed
  useEffect(() => {
    if (activeStage === 'concept' || activeStage === 'simulation' || activeStage === 'summary') {
      markStageCompleted(activeLesson.id, activeStage);
    }
  }, [activeLesson.id, activeStage, markStageCompleted]);

  const handleSelectLesson = (lessonId: LessonId) => {
    setActiveNavigation(lessonId, 'concept');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectStage = (stageId: StageId) => {
    setActiveNavigation(activeLesson.id, stageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasNextLesson = activeLessonIndex < LESSONS.length - 1;
  const handleGoToNextLesson = () => {
    if (hasNextLesson) {
      handleSelectLesson(LESSONS[activeLessonIndex + 1].id);
    }
  };

  const bestScoreText =
    lessonProgress.quiz.bestScore !== null
      ? `최고 점수 ${lessonProgress.quiz.bestScore}/5`
      : '퀴즈 미응시';

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        onSelectStage={handleSelectStage}
        onOpenOverview={() => setIsOverviewOpen(true)}
      />

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Lesson Selector Rail */}
        <LessonSelector
          lessons={LESSONS}
          activeLessonId={activeLesson.id}
          progressByLesson={store.lessons}
          onSelectLesson={handleSelectLesson}
        />

        {/* Active Lesson Header + 4-Stage Tabs */}
        <section className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>정보 · 알고리즘 단원</span>
              <span aria-hidden="true">·</span>
              <span>{activeLesson.order}차시</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">권장 학습 {activeLesson.estimatedMinutes}분</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-sky-700 font-semibold">{bestScoreText}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              {activeLesson.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
              {activeLesson.subtitle}
            </p>
          </div>

          <StageTabs
            activeStage={activeStage}
            completedStages={lessonProgress.completedStages}
            onSelectStage={handleSelectStage}
          />
        </section>

        {/* Stage Content */}
        <section aria-live="polite">
          {activeStage === 'concept' && (
            <ConceptStage
              lesson={activeLesson}
              onGoToSimulation={() => handleSelectStage('simulation')}
            />
          )}

          {activeStage === 'simulation' && (
            <SimulationStage
              lesson={activeLesson}
              onGoToQuiz={() => handleSelectStage('quiz')}
            />
          )}

          {activeStage === 'quiz' && (
            <QuizStage
              key={activeLesson.id}
              lesson={activeLesson}
              quizRecord={lessonProgress.quiz}
              onSelectAnswer={(qIdx, optIdx) =>
                updateQuizAnswer(activeLesson.id, qIdx, optIdx)
              }
              onSubmitQuiz={(score) => submitQuiz(activeLesson.id, score)}
              onRetryQuiz={() => retryQuiz(activeLesson.id)}
              onGoToSummary={() => handleSelectStage('summary')}
            />
          )}

          {activeStage === 'summary' && (
            <SummaryStage
              lesson={activeLesson}
              hasNextLesson={hasNextLesson}
              quizRecord={lessonProgress.quiz}
              onGoToNextLesson={handleGoToNextLesson}
              onGoToQuiz={() => handleSelectStage('quiz')}
              onOpenOverview={() => setIsOverviewOpen(true)}
            />
          )}
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>알고리즘 탐구실 · 정보 교과 단원 학습 앱</span>
          <span>퀴즈 점수 및 학습 이력은 이 브라우저에만 저장됩니다.</span>
        </div>
      </footer>

      <ProgressOverviewModal
        isOpen={isOverviewOpen}
        lessons={LESSONS}
        progressByLesson={store.lessons}
        onClose={() => setIsOverviewOpen(false)}
        onJumpToLesson={handleSelectLesson}
        onResetAll={resetAllProgress}
      />
    </div>
  );
}
