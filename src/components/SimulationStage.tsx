import React from 'react';
import { ArrowRight } from 'lucide-react';
import { LessonData } from '../types/curriculum';
import { FlowchartSim } from './simulations/FlowchartSim';
import { ControlFlowSim } from './simulations/ControlFlowSim';
import { SearchSim } from './simulations/SearchSim';
import { SortSim } from './simulations/SortSim';
import { EfficiencySim } from './simulations/EfficiencySim';

interface SimulationStageProps {
  lesson: LessonData;
  onGoToQuiz: () => void;
}

export const SimulationStage: React.FC<SimulationStageProps> = ({ lesson, onGoToQuiz }) => {
  const renderSimulation = () => {
    switch (lesson.id) {
      case 'lesson-1':
        return <FlowchartSim />;
      case 'lesson-2':
        return <ControlFlowSim />;
      case 'lesson-3':
        return <SearchSim />;
      case 'lesson-4':
        return <SortSim />;
      case 'lesson-5':
        return <EfficiencySim />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-1.5">
        <h3 className="text-lg sm:text-xl font-bold text-slate-900">{lesson.simulationTitle}</h3>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {lesson.simulationDescription}
        </p>
      </div>

      {renderSimulation()}

      <div className="flex justify-end pt-1">
        <button
          type="button"
          onClick={onGoToQuiz}
          className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
        >
          <span>확인 퀴즈 5문항 풀기</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
