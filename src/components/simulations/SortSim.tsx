import React, { useEffect, useMemo, useState } from 'react';
import { Play, Pause, StepForward, StepBack, RotateCcw, Shuffle, ArrowLeftRight, CheckCircle2 } from 'lucide-react';

type SortAlgo = 'selection' | 'bubble';

interface SortStep {
  array: number[];
  comparing: [number, number] | null;
  swapping: [number, number] | null;
  minIdx: number | null;
  sortedIndices: number[];
  round: number;
  comparisons: number;
  swaps: number;
  message: string;
}

function buildSelectionSteps(initial: number[]): SortStep[] {
  const arr = [...initial];
  const n = arr.length;
  const sorted: number[] = [];
  let comparisons = 0;
  let swaps = 0;

  const steps: SortStep[] = [
    {
      array: [...arr],
      comparing: null,
      swapping: null,
      minIdx: null,
      sortedIndices: [],
      round: 0,
      comparisons: 0,
      swaps: 0,
      message: '선택 정렬 시작: 매 회전마다 최솟값을 찾아 앞자리와 교환합니다.',
    },
  ];

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    steps.push({
      array: [...arr],
      comparing: null,
      swapping: null,
      minIdx,
      sortedIndices: [...sorted],
      round: i + 1,
      comparisons,
      swaps,
      message: `${i + 1}회전 시작: 우선 인덱스 ${i}(값 ${arr[i]})를 최솟값 후보로 지정합니다.`,
    });

    for (let j = i + 1; j < n; j++) {
      comparisons += 1;
      const foundSmaller = arr[j] < arr[minIdx];
      steps.push({
        array: [...arr],
        comparing: [minIdx, j],
        swapping: null,
        minIdx,
        sortedIndices: [...sorted],
        round: i + 1,
        comparisons,
        swaps,
        message: foundSmaller
          ? `값 ${arr[j]} < 현재 최솟값 ${arr[minIdx]} → 최솟값 후보를 ${arr[j]}(인덱스 ${j})로 갱신합니다.`
          : `값 ${arr[j]} >= 현재 최솟값 ${arr[minIdx]} → 기존 최솟값 후보(${arr[minIdx]})를 유지합니다.`,
      });
      if (foundSmaller) {
        minIdx = j;
      }
    }

    if (minIdx !== i) {
      swaps += 1;
      const tmp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = tmp;
      steps.push({
        array: [...arr],
        comparing: null,
        swapping: [i, minIdx],
        minIdx: null,
        sortedIndices: [...sorted],
        round: i + 1,
        comparisons,
        swaps,
        message: `${i + 1}회전 교환: 찾은 최솟값 ${arr[i]}와 자리 ${i}의 ${arr[minIdx]}을 서로 바꿉니다.`,
      });
    } else {
      steps.push({
        array: [...arr],
        comparing: null,
        swapping: null,
        minIdx: i,
        sortedIndices: [...sorted],
        round: i + 1,
        comparisons,
        swaps,
        message: `${i + 1}회전 완료: 자리 ${i}의 값 ${arr[i]}이 이미 최솟값이므로 교환하지 않습니다.`,
      });
    }
    sorted.push(i);
  }

  sorted.push(n - 1);
  steps.push({
    array: [...arr],
    comparing: null,
    swapping: null,
    minIdx: null,
    sortedIndices: [...sorted],
    round: n - 1,
    comparisons,
    swaps,
    message: `선택 정렬 완료! 총 ${comparisons}회 비교, ${swaps}회 교환했습니다.`,
  });
  return steps;
}

function buildBubbleSteps(initial: number[]): SortStep[] {
  const arr = [...initial];
  const n = arr.length;
  const sorted: number[] = [];
  let comparisons = 0;
  let swaps = 0;

  const steps: SortStep[] = [
    {
      array: [...arr],
      comparing: null,
      swapping: null,
      minIdx: null,
      sortedIndices: [],
      round: 0,
      comparisons: 0,
      swaps: 0,
      message: '버블 정렬 시작: 인접한 두 수를 비교하며 큰 값을 오른쪽으로 보냅니다.',
    },
  ];

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      comparisons += 1;
      const shouldSwap = arr[j] > arr[j + 1];
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        swapping: null,
        minIdx: null,
        sortedIndices: [...sorted],
        round: i + 1,
        comparisons,
        swaps,
        message: shouldSwap
          ? `인접 비교: ${arr[j]} > ${arr[j + 1]} 이므로 자리를 바꿉니다.`
          : `인접 비교: ${arr[j]} <= ${arr[j + 1]} 이므로 그대로 둡니다.`,
      });

      if (shouldSwap) {
        swaps += 1;
        const tmp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = tmp;
        steps.push({
          array: [...arr],
          comparing: null,
          swapping: [j, j + 1],
          minIdx: null,
          sortedIndices: [...sorted],
          round: i + 1,
          comparisons,
          swaps,
          message: `교환 완료: ${arr[j]}와 ${arr[j + 1]}의 위치가 바뀌었습니다.`,
        });
      }
    }
    sorted.push(n - 1 - i);
    steps.push({
      array: [...arr],
      comparing: null,
      swapping: null,
      minIdx: null,
      sortedIndices: [...sorted],
      round: i + 1,
      comparisons,
      swaps,
      message: `${i + 1}회전 종료: 가장 큰 값 ${arr[n - 1 - i]}이 뒤쪽 자리에 확정되었습니다.`,
    });
  }

  sorted.push(0);
  steps.push({
    array: [...arr],
    comparing: null,
    swapping: null,
    minIdx: null,
    sortedIndices: [...sorted],
    round: n - 1,
    comparisons,
    swaps,
    message: `버블 정렬 완료! 총 ${comparisons}회 비교, ${swaps}회 교환했습니다.`,
  });
  return steps;
}

export const SortSim: React.FC = () => {
  const [algo, setAlgo] = useState<SortAlgo>('selection');
  const [baseArray, setBaseArray] = useState<number[]>([45, 18, 62, 27, 54, 12, 36]);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState<number>(650);

  const steps = useMemo(() => {
    return algo === 'selection'
      ? buildSelectionSteps(baseArray)
      : buildBubbleSteps(baseArray);
  }, [algo, baseArray]);

  const current = steps[Math.min(stepIdx, steps.length - 1)];
  const maxVal = Math.max(...baseArray, 65);

  useEffect(() => {
    setStepIdx(0);
    setIsPlaying(false);
  }, [algo, baseArray]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((p) => Math.min(p + 1, steps.length - 1));
    }, speedMs);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIdx, steps.length, speedMs]);

  const setPresetData = (kind: 'random' | 'nearly' | 'reversed') => {
    if (kind === 'nearly') {
      setBaseArray([14, 22, 31, 48, 39, 56, 68]);
      return;
    }
    if (kind === 'reversed') {
      setBaseArray([68, 57, 46, 38, 29, 20, 12]);
      return;
    }
    const nums = [14, 23, 32, 41, 50, 59, 68];
    for (let i = nums.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [nums[i], nums[j]] = [nums[j], nums[i]];
    }
    setBaseArray(nums);
  };

  return (
    <div className="space-y-5">
      {/* Top Control Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setAlgo('selection')}
            className={`min-h-[42px] px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              algo === 'selection'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            선택 정렬 (Selection)
          </button>
          <button
            type="button"
            onClick={() => setAlgo('bubble')}
            className={`min-h-[42px] px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              algo === 'bubble'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            버블 정렬 (Bubble)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPresetData('random')}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 whitespace-nowrap cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>무작위 섞기</span>
          </button>
          <button
            type="button"
            onClick={() => setPresetData('nearly')}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 whitespace-nowrap cursor-pointer"
          >
            거의 정렬됨
          </button>
          <button
            type="button"
            onClick={() => setPresetData('reversed')}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 whitespace-nowrap cursor-pointer"
          >
            역순 (최악)
          </button>
        </div>
      </div>

      {/* Main Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
              <span>비교 중 (파랑)</span>
              <span aria-hidden="true">·</span>
              <span>교환 발생 (주황)</span>
              <span aria-hidden="true">·</span>
              <span>정렬 확정 (초록)</span>
            </div>
            <div className="text-xs font-mono font-semibold text-slate-500 tabular-nums">
              단계 {stepIdx + 1} / {steps.length}
            </div>
          </div>

          {/* Bar Chart Visualizer */}
          <div className="h-64 bg-slate-50/70 border border-slate-100 rounded-xl px-4 pt-6 pb-4 flex items-end justify-center gap-3 sm:gap-5">
            {current.array.map((val, idx) => {
              const isSorted = current.sortedIndices.includes(idx);
              const isSwapping =
                current.swapping !== null &&
                (current.swapping[0] === idx || current.swapping[1] === idx);
              const isComparing =
                current.comparing !== null &&
                (current.comparing[0] === idx || current.comparing[1] === idx);
              const isMin = current.minIdx === idx;

              let barColor = 'bg-slate-300 border-slate-400 text-slate-800';
              let stateText = '';

              if (isSwapping) {
                barColor = 'bg-amber-400 border-amber-500 text-amber-950';
                stateText = '교환';
              } else if (isSorted) {
                barColor = 'bg-emerald-500 border-emerald-600 text-white';
                stateText = '확정';
              } else if (isMin && algo === 'selection') {
                barColor = 'bg-sky-600 border-sky-700 text-white';
                stateText = '최소';
              } else if (isComparing) {
                barColor = 'bg-sky-200 border-sky-500 text-sky-950';
                stateText = '비교';
              }

              const heightPct = Math.max(18, Math.round((val / maxVal) * 100));

              return (
                <div key={idx} className="flex-1 max-w-[68px] h-full flex flex-col justify-end items-center">
                  <span className="text-xs font-semibold text-slate-600 mb-1 h-4">
                    {stateText}
                  </span>
                  <div
                    className={`w-full rounded-t-xl border transition-all duration-200 flex items-start justify-center pt-2 ${barColor}`}
                    style={{ height: `${heightPct}%` }}
                  >
                    <span className="text-sm font-mono font-bold tabular-nums">{val}</span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 mt-1.5 tabular-nums">
                    [{idx}]
                  </span>
                </div>
              );
            })}
          </div>

          {/* Playback Controls */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? '일시정지' : '자동 재생'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setStepIdx((p) => Math.max(0, p - 1));
              }}
              disabled={stepIdx <= 0}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
            >
              <StepBack className="w-4 h-4" />
              <span>이전</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setStepIdx((p) => Math.min(steps.length - 1, p + 1));
              }}
              disabled={stepIdx >= steps.length - 1}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
            >
              <span>다음</span>
              <StepForward className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setStepIdx(0);
              }}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ml-auto"
            >
              <RotateCcw className="w-4 h-4" />
              <span>초기화</span>
            </button>
          </div>
        </div>

        {/* Right Zone: Counters & Step Narrative */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <h4 className="text-sm font-semibold text-slate-900">실행 현황 계수기</h4>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                <div className="text-xs text-slate-500">현재 회전</div>
                <div className="text-lg font-mono font-bold text-slate-900 tabular-nums mt-0.5">
                  {current.round}
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                <div className="text-xs text-slate-500">비교 횟수</div>
                <div className="text-lg font-mono font-bold text-sky-700 tabular-nums mt-0.5">
                  {current.comparisons}
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                <div className="text-xs text-slate-500">교환 횟수</div>
                <div className="text-lg font-mono font-bold text-amber-700 tabular-nums mt-0.5">
                  {current.swaps}
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-600 mb-1.5">
                <span>재생 속도</span>
                <span className="tabular-nums">{speedMs <= 400 ? '빠름' : speedMs <= 700 ? '보통' : '천천히'}</span>
              </div>
              <input
                type="range"
                min={250}
                max={1050}
                step={200}
                value={1300 - speedMs}
                onChange={(e) => setSpeedMs(1300 - Number(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg accent-sky-600 cursor-pointer"
                aria-label="정렬 재생 속도"
              />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 flex-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-700">
              {current.swapping ? (
                <ArrowLeftRight className="w-4 h-4 text-amber-600" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-sky-600" />
              )}
              <span>현재 단계 설명</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-800 font-medium">
              {current.message}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
