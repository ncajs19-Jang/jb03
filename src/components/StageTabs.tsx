import React from 'react';
import { BookOpen, Cpu, ClipboardCheck, FileText, Check } from 'lucide-react';
import { StageId } from '../types/curriculum';

interface StageTabsProps {
  activeStage: StageId;
  completedStages: StageId[];
  onSelectStage: (stage: StageId) => void;
}

const STAGES: { id: StageId; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'concept', label: '1. 개념 설명', icon: BookOpen },
  { id: 'simulation', label: '2. 시뮬레이션', icon: Cpu },
  { id: 'quiz', label: '3. 확인 퀴즈 (5문항)', icon: ClipboardCheck },
  { id: 'summary', label: '4. 정리', icon: FileText },
];

export const StageTabs: React.FC<StageTabsProps> = ({
  activeStage,
  completedStages,
  onSelectStage,
}) => {
  return (
    <div
      className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 bg-slate-100 rounded-2xl border border-slate-200"
      role="tablist"
      aria-label="차시 학습 단계"
    >
      {STAGES.map((stage) => {
        const Icon = stage.icon;
        const isActive = stage.id === activeStage;
        const isCompleted = completedStages.includes(stage.id);

        return (
          <button
            key={stage.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectStage(stage.id)}
            className={`min-h-[46px] px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
              isActive
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="truncate">{stage.label}</span>
            {isCompleted && !isActive && (
              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-label="완료됨" />
            )}
          </button>
        );
      })}
    </div>
  );
};
