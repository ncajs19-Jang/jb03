import React, { useEffect, useMemo, useState } from 'react';
import { Play, Pause, StepForward, RotateCcw, Shuffle, CheckCircle2, Search } from 'lucide-react';

type SearchMode = 'both' | 'linear' | 'binary';

interface LinearStep {
  checkedIdx: number | null;
  visited: number[];
  foundIdx: number | null;
  done: boolean;
  comparisons: number;
  message: string;
}

interface BinaryStep {
  low: number;
  high: number;
  mid: number | null;
  foundIdx: number | null;
  done: boolean;
  comparisons: number;
  message: string;
}

function generateSortedArray(size: number): number[] {
  const set = new Set<number>();
  while (set.size < size) {
    set.add(Math.floor(Math.random() * 88) + 10);
  }
  return Array.from(set).sort((a, b) => a - b);
}

export const SearchSim: React.FC = () => {
  const [size, setSize] = useState<8 | 12 | 16>(12);
  const [arr, setArr] = useState<number[]>(() => [11, 16, 23, 29, 34, 41, 48, 55, 62, 71, 80, 92]);
  const [target, setTarget] = useState<number>(71);
  const [mode, setMode] = useState<SearchMode>('both');
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleResize = (newSize: 8 | 12 | 16) => {
    const nextArr = generateSortedArray(newSize);
    setSize(newSize);
    setArr(nextArr);
    setTarget(nextArr[Math.floor(nextArr.length * 0.7)]);
    setStepIdx(0);
    setIsPlaying(false);
  };

  const handleShuffle = () => {
    const nextArr = generateSortedArray(size);
    setArr(nextArr);
    setTarget(nextArr[Math.floor(Math.random() * nextArr.length)]);
    setStepIdx(0);
    setIsPlaying(false);
  };

  const linearSteps: LinearStep[] = useMemo(() => {
    const steps: LinearStep[] = [
      {
        checkedIdx: null,
        visited: [],
        foundIdx: null,
        done: false,
        comparisons: 0,
        message: `목표값 ${target}을 찾기 위해 0번 인덱스부터 차례로 비교를 시작합니다.`,
      },
    ];
    const visited: number[] = [];
    for (let i = 0; i < arr.length; i++) {
      visited.push(i);
      const isMatch = arr[i] === target;
      steps.push({
        checkedIdx: i,
        visited: [...visited],
        foundIdx: isMatch ? i : null,
        done: isMatch,
        comparisons: i + 1,
        message: isMatch
          ? `인덱스 ${i}에서 목표값 ${target}을 찾았습니다! (총 ${i + 1}회 비교)`
          : `인덱스 ${i}의 값 ${arr[i]} ≠ ${target} → 다음 칸으로 이동합니다.`,
      });
      if (isMatch) return steps;
    }
    steps.push({
      checkedIdx: null,
      visited: [...visited],
      foundIdx: null,
      done: true,
      comparisons: arr.length,
      message: `배열 끝까지 확인했지만 ${target}이 존재하지 않습니다. (총 ${arr.length}회 비교)`,
    });
    return steps;
  }, [arr, target]);

  const binarySteps: BinaryStep[] = useMemo(() => {
    const steps: BinaryStep[] = [
      {
        low: 0,
        high: arr.length - 1,
        mid: null,
        foundIdx: null,
        done: false,
        comparisons: 0,
        message: `전체 정렬 범위 [0 ~ ${arr.length - 1}]에서 이진 탐색을 시작합니다.`,
      },
    ];
    let low = 0;
    let high = arr.length - 1;
    let comp = 0;
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      comp += 1;
      const midVal = arr[mid];
      if (midVal === target) {
        steps.push({
          low,
          high,
          mid,
          foundIdx: mid,
          done: true,
          comparisons: comp,
          message: `중앙 인덱스 ${mid}의 값 ${midVal} == ${target}! 단 ${comp}회 비교 만에 찾았습니다.`,
        });
        return steps;
      } else if (midVal < target) {
        const nextLow = mid + 1;
        steps.push({
          low,
          high,
          mid,
          foundIdx: null,
          done: false,
          comparisons: comp,
          message: `중앙값 ${midVal} < ${target} 이므로 왼쪽 [${low}~${mid}]을 버리고 오른쪽 [${nextLow}~${high}]을 탐색합니다.`,
        });
        low = nextLow;
      } else {
        const nextHigh = mid - 1;
        steps.push({
          low,
          high,
          mid,
          foundIdx: null,
          done: false,
          comparisons: comp,
          message: `중앙값 ${midVal} > ${target} 이므로 오른쪽 [${mid}~${high}]을 버리고 왼쪽 [${low}~${nextHigh}]을 탐색합니다.`,
        });
        high = nextHigh;
      }
    }
    steps.push({
      low,
      high,
      mid: null,
      foundIdx: null,
      done: true,
      comparisons: comp,
      message: `남은 탐색 범위가 없어 ${target}이 배열에 없음을 확인했습니다. (총 ${comp}회 비교)`,
    });
    return steps;
  }, [arr, target]);

  const maxSteps =
    mode === 'linear'
      ? linearSteps.length
      : mode === 'binary'
      ? binarySteps.length
      : Math.max(linearSteps.length, binarySteps.length);

  const curLinear = linearSteps[Math.min(stepIdx, linearSteps.length - 1)];
  const curBinary = binarySteps[Math.min(stepIdx, binarySteps.length - 1)];

  useEffect(() => {
    setStepIdx(0);
    setIsPlaying(false);
  }, [target, mode]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= maxSteps - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((p) => Math.min(p + 1, maxSteps - 1));
    }, 850);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIdx, maxSteps]);

  return (
    <div className="space-y-5">
      {/* Toolbar Controls */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            {(
              [
                { id: 'both', label: '동시 비교' },
                { id: 'linear', label: '순차 탐색' },
                { id: 'binary', label: '이진 탐색' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  mode === m.id
                    ? 'bg-white text-sky-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            {([8, 12, 16] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => handleResize(s)}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold tabular-nums transition-colors whitespace-nowrap cursor-pointer ${
                  size === s
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {s}개
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTarget(99)}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
              target === 99
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            없는 값(99) 찾기
          </button>
          <button
            type="button"
            onClick={handleShuffle}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 whitespace-nowrap cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>새 정렬 배열</span>
          </button>
        </div>
      </div>

      {/* Interactive Array Target Hint */}
      <div className="text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2 px-1">
        <span>
          아래 숫자 타일을 터치(클릭)하면 <strong>찾을 목표값</strong>을 바로 바꿀 수 있습니다.
        </span>
        <span className="font-mono font-semibold text-sky-700 tabular-nums">
          현재 목표값: {target}
        </span>
      </div>

      {/* Stage Area */}
      <div className="space-y-4">
        {(mode === 'both' || mode === 'linear') && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-sky-600" />
                <h4 className="text-base font-semibold text-slate-900">순차 탐색 (Linear Search)</h4>
              </div>
              <div className="text-sm font-mono font-semibold text-slate-800 tabular-nums">
                비교 횟수: {curLinear.comparisons}회
                {curLinear.foundIdx !== null && ' · 탐색 성공'}
              </div>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
              {arr.map((val, idx) => {
                const isFound = curLinear.foundIdx === idx;
                const isCurrent = curLinear.checkedIdx === idx;
                const isVisited = curLinear.visited.includes(idx) && !isFound && !isCurrent;
                const isTarget = val === target;

                let tileStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:border-sky-300';
                if (isFound) tileStyle = 'bg-emerald-50 border-emerald-400 text-emerald-900 ring-2 ring-emerald-400/40';
                else if (isCurrent) tileStyle = 'bg-sky-50 border-sky-400 text-sky-900 ring-2 ring-sky-400/40';
                else if (isVisited) tileStyle = 'bg-slate-100 border-slate-200 text-slate-400';

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setTarget(val)}
                    className={`min-h-[58px] rounded-xl border p-2 flex flex-col items-center justify-center transition-colors cursor-pointer ${tileStyle}`}
                  >
                    <span className="text-[11px] text-slate-400 tabular-nums">[{idx}]</span>
                    <span className="text-base font-mono font-bold tabular-nums">{val}</span>
                    {isTarget && (
                      <span className="text-[10px] font-semibold text-sky-700 mt-0.5">목표</span>
                    )}
                  </button>
                );
              })}
            </div>

            <p className="text-sm text-slate-700 bg-slate-50 rounded-xl px-4 py-2.5">
              {curLinear.message}
            </p>
          </div>
        )}

        {(mode === 'both' || mode === 'binary') && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <h4 className="text-base font-semibold text-slate-900">이진 탐색 (Binary Search)</h4>
              </div>
              <div className="text-sm font-mono font-semibold text-slate-800 tabular-nums">
                비교 횟수: {curBinary.comparisons}회
                {curBinary.foundIdx !== null && ' · 탐색 성공'}
              </div>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
              {arr.map((val, idx) => {
                const isFound = curBinary.foundIdx === idx;
                const isMid = curBinary.mid === idx;
                const inRange = idx >= curBinary.low && idx <= curBinary.high;
                const isTarget = val === target;

                let tileStyle = inRange
                  ? 'bg-white border-slate-300 text-slate-900 hover:border-sky-300'
                  : 'bg-slate-100 border-slate-200 text-slate-300 opacity-60';

                if (isFound) tileStyle = 'bg-emerald-50 border-emerald-400 text-emerald-900 ring-2 ring-emerald-400/40 opacity-100';
                else if (isMid) tileStyle = 'bg-amber-50 border-amber-400 text-amber-900 ring-2 ring-amber-400/40 opacity-100';

                const pointers: string[] = [];
                if (idx === curBinary.low && !curBinary.done) pointers.push('L');
                if (idx === curBinary.mid && !curBinary.done) pointers.push('M');
                if (idx === curBinary.high && !curBinary.done) pointers.push('H');

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setTarget(val)}
                    className={`min-h-[64px] rounded-xl border p-2 flex flex-col items-center justify-center transition-colors cursor-pointer ${tileStyle}`}
                  >
                    <span className="text-[11px] font-mono tabular-nums text-slate-400">
                      [{idx}] {pointers.length > 0 ? pointers.join('/') : ''}
                    </span>
                    <span className="text-base font-mono font-bold tabular-nums">{val}</span>
                    {isTarget && (
                      <span className="text-[10px] font-semibold text-sky-700 mt-0.5">목표</span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>포인터 안내: L(시작 low) · M(중앙 mid) · H(끝 high)</span>
              <span className="font-mono tabular-nums">
                현재 탐색 구간: [{curBinary.low} ~ {curBinary.high}]
              </span>
            </div>

            <p className="text-sm text-slate-700 bg-slate-50 rounded-xl px-4 py-2.5">
              {curBinary.message}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Playback Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? '일시정지' : '자동 재생'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((p) => Math.min(p + 1, maxSteps - 1));
            }}
            disabled={stepIdx >= maxSteps - 1}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
          >
            <StepForward className="w-4 h-4" />
            <span>한 단계 진행</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>처음으로</span>
          </button>
        </div>

        <div className="text-sm font-mono font-semibold text-slate-600 tabular-nums">
          단계 {stepIdx + 1} / {maxSteps}
        </div>
      </div>
    </div>
  );
};
