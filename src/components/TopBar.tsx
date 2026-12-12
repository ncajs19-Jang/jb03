import React from 'react';
import { StageId } from '../types/curriculum';

interface TopBarProps {
  onSelectStage: (stage: StageId) => void;
  onOpenOverview: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onSelectStage, onOpenOverview }) => {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Title */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectStage('concept');
          }}
          className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          알고리즘 탐구실
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={() => onSelectStage('concept')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            개념 학습
          </button>
          <button
            type="button"
            onClick={() => onSelectStage('simulation')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            시뮬레이션
          </button>
          <button
            type="button"
            onClick={() => onSelectStage('quiz')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            확인 퀴즈
          </button>
          <button
            type="button"
            onClick={() => onSelectStage('summary')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            단원 정리
          </button>
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenOverview}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            내 학습 기록
          </button>
        </div>
      </div>
    </header>
  );
};
