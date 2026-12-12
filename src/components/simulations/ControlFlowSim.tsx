import React, { useEffect, useMemo, useState } from 'react';
import { Play, Pause, StepForward, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';

interface TraceStep {
  line: number;
  structure: '순차' | '반복' | '선택';
  explanation: string;
  activeIndex: number | null;
  passCount: number;
  statuses: ('pending' | 'checking' | 'pass' | 'fail')[];
}

const SCORE_PRESETS = [
  { label: '기본 점수', scores: [85, 58, 72, 94, 60] },
  { label: '경계값 테스트', scores: [70, 69, 71, 60, 80] },
  { label: '우수 반', scores: [92, 88, 76, 95, 84] },
];

export const ControlFlowSim: React.FC = () => {
  const [scores, setScores] = useState<number[]>([85, 58, 72, 94, 60]);
  const [threshold, setThreshold] = useState<number>(70);
  const [operator, setOperator] = useState<'>=' | '>'>('>=');
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const trace: TraceStep[] = useMemo(() => {
    const steps: TraceStep[] = [];
    const statuses: ('pending' | 'checking' | 'pass' | 'fail')[] = scores.map(() => 'pending');
    let passCount = 0;

    steps.push({
      line: 1,
      structure: '순차',
      explanation: '순차 실행: 합격자 수를 세는 변수 passCount를 0으로 초기화합니다.',
      activeIndex: null,
      passCount: 0,
      statuses: [...statuses],
    });

    for (let i = 0; i < scores.length; i++) {
      statuses[i] = 'checking';
      steps.push({
        line: 2,
        structure: '반복',
        explanation: `반복 실행 (${i + 1}번째): 인덱스 ${i}번 학생 점수(${scores[i]}점)를 꺼냅니다.`,
        activeIndex: i,
        passCount,
        statuses: [...statuses],
      });

      const isPass = operator === '>=' ? scores[i] >= threshold : scores[i] > threshold;
      steps.push({
        line: 3,
        structure: '선택',
        explanation: `선택 조건 검사: ${scores[i]} ${operator} ${threshold} → ${isPass ? '참(합격)' : '거짓(불합격)'}`,
        activeIndex: i,
        passCount,
        statuses: [...statuses],
      });

      if (isPass) {
        passCount += 1;
        statuses[i] = 'pass';
        steps.push({
          line: 4,
          structure: '선택',
          explanation: `조건이 참이므로 passCount를 1 증가시켜 ${passCount}명이 됩니다.`,
          activeIndex: i,
          passCount,
          statuses: [...statuses],
        });
      } else {
        statuses[i] = 'fail';
        steps.push({
          line: 5,
          structure: '선택',
          explanation: `조건이 거짓이므로 '불합격'으로 기록하고 passCount(${passCount})는 유지합니다.`,
          activeIndex: i,
          passCount,
          statuses: [...statuses],
        });
      }
    }

    steps.push({
      line: 6,
      structure: '순차',
      explanation: `모든 학생 확인이 끝나 반복을 종료하고 최종 합격자 ${passCount}명을 출력합니다.`,
      activeIndex: null,
      passCount,
      statuses: [...statuses],
    });

    return steps;
  }, [scores, threshold, operator]);

  const current = trace[Math.min(stepIdx, trace.length - 1)];

  useEffect(() => {
    setStepIdx(0);
    setIsPlaying(false);
  }, [scores, threshold, operator]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= trace.length - 1) {
      setIsPlaying(false);
      return;
    }
    const t = window.setTimeout(() => {
      setStepIdx((p) => Math.min(p + 1, trace.length - 1));
    }, 800);
    return () => window.clearTimeout(t);
  }, [isPlaying, stepIdx, trace.length]);

  const codeLines = [
    { num: 1, tag: '순차', text: 'passCount ← 0' },
    { num: 2, tag: '반복', text: '반복 (i = 0부터 4까지):' },
    { num: 3, tag: '선택', text: `  만약 (점수[i] ${operator} ${threshold}) 이면:` },
    { num: 4, tag: '선택', text: '    passCount ← passCount + 1  // 합격' },
    { num: 5, tag: '선택', text: '  그렇지 않으면: 불합격 처리' },
    { num: 6, tag: '순차', text: '출력("합격자 수:", passCount)' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left Zone: Code Trace + Student Score Cards */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h4 className="text-base font-semibold text-slate-900">제어 구조 결합 실행 추적</h4>
            <p className="text-xs text-slate-500 mt-0.5">
              순차 → 반복 → 선택 구조가 한 줄씩 실행되는 순서를 확인하세요
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            단계 {stepIdx + 1} / {trace.length}
          </span>
        </div>

        {/* Pseudocode Lines */}
        <div className="bg-slate-900 text-slate-100 rounded-xl p-4 font-mono text-sm space-y-1.5">
          {codeLines.map((item) => {
            const active = current.line === item.num;
            return (
              <div
                key={item.num}
                className={`flex items-center justify-between gap-3 px-3 py-2 rounded-lg transition-colors ${
                  active ? 'bg-sky-600/30 ring-1 ring-sky-400 text-white' : 'text-slate-300'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xs text-slate-400 tabular-nums w-4">{item.num}</span>
                  <span className="truncate">{item.text}</span>
                </div>
                <span className="text-xs font-sans font-medium text-slate-300 shrink-0">
                  {item.tag}
                </span>
              </div>
            );
          })}
        </div>

        {/* Array Elements Visualization */}
        <div>
          <div className="text-xs font-medium text-slate-500 mb-2">학생 점수 배열 (총 5명)</div>
          <div className="grid grid-cols-5 gap-2.5">
            {scores.map((score, idx) => {
              const st = current.statuses[idx];
              const isActive = current.activeIndex === idx;
              let cardClass = 'bg-slate-50 border-slate-200 text-slate-800';
              if (st === 'pass') cardClass = 'bg-emerald-50 border-emerald-300 text-emerald-900';
              else if (st === 'fail') cardClass = 'bg-rose-50 border-rose-300 text-rose-900';
              else if (isActive) cardClass = 'bg-sky-50 border-sky-400 text-sky-900';

              return (
                <div
                  key={idx}
                  className={`border rounded-xl p-3 text-center transition-colors ${cardClass} ${
                    isActive ? 'ring-2 ring-sky-500/40' : ''
                  }`}
                >
                  <div className="text-xs text-slate-500 tabular-nums">[{idx}]</div>
                  <div className="text-lg font-mono font-bold tabular-nums mt-0.5">{score}</div>
                  <div className="mt-1.5 flex items-center justify-center gap-1 text-xs font-semibold min-h-[18px]">
                    {st === 'pass' && (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>합격</span>
                      </>
                    )}
                    {st === 'fail' && (
                      <>
                        <XCircle className="w-3.5 h-3.5 text-rose-600" />
                        <span>불합격</span>
                      </>
                    )}
                    {st === 'checking' && <span className="text-sky-700">검사 중</span>}
                    {st === 'pending' && <span className="text-slate-400">대기</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? '일시정지' : '자동 실행'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((p) => Math.min(p + 1, trace.length - 1));
            }}
            disabled={stepIdx >= trace.length - 1}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
          >
            <StepForward className="w-4 h-4" />
            <span>다음 단계</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
            className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ml-auto"
          >
            <RotateCcw className="w-4 h-4" />
            <span>처음으로</span>
          </button>
        </div>
      </div>

      {/* Right Zone: Parameters & Live State */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <h4 className="text-sm font-semibold text-slate-900">조건 및 데이터 설정</h4>

          <div>
            <div className="text-xs font-medium text-slate-600 mb-2">학생 점수 프리셋</div>
            <div className="flex flex-wrap gap-2">
              {SCORE_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setScores(preset.scores)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    scores.join(',') === preset.scores.join(',')
                      ? 'bg-sky-50 border-sky-300 text-sky-800'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-1.5">
              <label htmlFor="pass-threshold" className="font-medium text-slate-700">
                합격 기준 점수
              </label>
              <span className="font-mono font-semibold text-sky-700 tabular-nums">
                {threshold}점
              </span>
            </div>
            <input
              id="pass-threshold"
              type="range"
              min={50}
              max={90}
              step={5}
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 rounded-lg accent-sky-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="text-xs font-medium text-slate-600 mb-2">
              비교 연산자 (경계값 차이 실험)
            </div>
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setOperator('>=')}
                className={`min-h-[44px] rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  operator === '>='
                    ? 'bg-white text-sky-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                &gt;= (이상)
              </button>
              <button
                type="button"
                onClick={() => setOperator('>')}
                className={`min-h-[44px] rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  operator === '>'
                    ? 'bg-white text-sky-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                &gt; (초과)
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 flex-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-sky-700">
              활성 제어 구조: {current.structure} 구조
            </span>
            <span className="text-xs font-mono font-semibold text-slate-700 tabular-nums">
              passCount = {current.passCount}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-slate-800 font-medium">
            {current.explanation}
          </p>
        </div>
      </div>
    </div>
  );
};
