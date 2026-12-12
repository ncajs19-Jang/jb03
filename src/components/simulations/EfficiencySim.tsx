import React, { useMemo, useState } from 'react';

interface ComplexitySeries {
  id: 'const' | 'log' | 'linear' | 'nlogn' | 'quad';
  label: string;
  koreanName: string;
  color: string;
  example: string;
  calc: (n: number) => number;
}

const SERIES: ComplexitySeries[] = [
  {
    id: 'const',
    label: 'O(1)',
    koreanName: '상수 시간',
    color: '#059669',
    example: '배열 첫 원소 확인',
    calc: () => 1,
  },
  {
    id: 'log',
    label: 'O(log N)',
    koreanName: '로그 시간',
    color: '#0284C7',
    example: '이진 탐색',
    calc: (n) => Math.max(1, Math.ceil(Math.log2(n))),
  },
  {
    id: 'linear',
    label: 'O(N)',
    koreanName: '선형 시간',
    color: '#2563EB',
    example: '순차 탐색',
    calc: (n) => n,
  },
  {
    id: 'nlogn',
    label: 'O(N log N)',
    koreanName: '선형 로그',
    color: '#D97706',
    example: '병합·퀵 정렬',
    calc: (n) => Math.max(1, Math.round(n * Math.log2(n))),
  },
  {
    id: 'quad',
    label: 'O(N²)',
    koreanName: '제곱 시간',
    color: '#DC2626',
    example: '선택·버블 정렬',
    calc: (n) => n * n,
  },
];

export const EfficiencySim: React.FC = () => {
  const [nValue, setNValue] = useState<number>(32);
  const [visibleIds, setVisibleIds] = useState<Record<string, boolean>>({
    const: true,
    log: true,
    linear: true,
    nlogn: true,
    quad: true,
  });

  const toggleSeries = (id: string) => {
    setVisibleIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Chart dimensions
  const width = 560;
  const height = 310;
  const padL = 52;
  const padR = 20;
  const padT = 20;
  const padB = 38;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const maxN = 100;
  const maxOpsDisplay = 1000; // Clamp y-axis at 1000 so O(log N) and O(N) remain readable alongside O(N^2)

  const xPos = (n: number) => padL + ((n - 1) / (maxN - 1)) * plotW;
  const yPos = (ops: number) => {
    const clamped = Math.min(ops, maxOpsDisplay);
    return padT + plotH - (clamped / maxOpsDisplay) * plotH;
  };

  const paths = useMemo(() => {
    const sampleNs = Array.from({ length: 50 }, (_, idx) =>
      Math.max(1, Math.round(1 + (idx / 49) * (maxN - 1)))
    );
    return SERIES.map((s) => {
      const pts = sampleNs
        .map((n, idx) => `${idx === 0 ? 'M' : 'L'} ${xPos(n).toFixed(1)} ${yPos(s.calc(n)).toFixed(1)}`)
        .join(' ');
      return { ...s, d: pts };
    });
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left Zone: SVG Growth Curve Chart */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h4 className="text-base font-semibold text-slate-900">입력 크기(N)별 연산 횟수 곡선</h4>
            <p className="text-xs text-slate-500 mt-0.5">
              세로축은 1,000회 연산까지 확대 표시하여 완만한 곡선도 함께 비교합니다
            </p>
          </div>
          <span className="text-sm font-mono font-bold text-sky-700 tabular-nums">
            현재 N = {nValue}
          </span>
        </div>

        <div className="bg-slate-50/60 border border-slate-100 rounded-xl p-2">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label="시간 복잡도 비교 그래프">
            {/* Horizontal gridlines */}
            {[0, 250, 500, 750, 1000].map((val) => {
              const y = yPos(val);
              return (
                <g key={val}>
                  <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
                  <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="10.5" fill="#64748B">
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Vertical indicator for current N */}
            <line
              x1={xPos(nValue)}
              y1={padT}
              x2={xPos(nValue)}
              y2={padT + plotH}
              stroke="#0284C7"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />

            {/* Axes */}
            <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#94A3B8" strokeWidth="1.5" />
            <line x1={padL} y1={padT + plotH} x2={width - padR} y2={padT + plotH} stroke="#94A3B8" strokeWidth="1.5" />

            {[1, 25, 50, 75, 100].map((tick) => (
              <text
                key={tick}
                x={xPos(tick)}
                y={padT + plotH + 18}
                textAnchor="middle"
                fontSize="11"
                fill="#64748B"
              >
                N={tick}
              </text>
            ))}

            {/* Curves */}
            {paths.map((s) => {
              if (!visibleIds[s.id]) return null;
              const curOps = s.calc(nValue);
              return (
                <g key={s.id}>
                  <path d={s.d} fill="none" stroke={s.color} strokeWidth="2.5" strokeLinecap="round" />
                  <circle
                    cx={xPos(nValue)}
                    cy={yPos(curOps)}
                    r="5"
                    fill="#FFFFFF"
                    stroke={s.color}
                    strokeWidth="2.5"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Series Toggles */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {SERIES.map((s) => {
            const active = visibleIds[s.id];
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleSeries(s.id)}
                className={`min-h-[40px] inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-white border-slate-300 text-slate-900'
                    : 'bg-slate-100 border-slate-200 text-slate-400'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-xs shrink-0"
                  style={{ backgroundColor: active ? s.color : '#CBD5E1' }}
                />
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Zone: N Slider & Live Comparison Table */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <label htmlFor="n-slider" className="font-semibold text-slate-900">
                데이터 크기 (N) 조절
              </label>
              <span className="font-mono font-bold text-sky-700 tabular-nums">{nValue}개</span>
            </div>
            <input
              id="n-slider"
              type="range"
              min={1}
              max={100}
              value={nValue}
              onChange={(e) => setNValue(Number(e.target.value))}
              className="w-full h-3 bg-slate-200 rounded-lg accent-sky-600 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-5 gap-2">
            {[8, 16, 32, 64, 100].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setNValue(val)}
                className={`min-h-[42px] rounded-xl text-xs font-mono font-semibold tabular-nums transition-colors cursor-pointer ${
                  nValue === val
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                N={val}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 flex-1">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-slate-900">N = {nValue}일 때 예상 연산 횟수</h4>
            <span className="text-xs text-slate-500">1회 = 0.001초 가정</span>
          </div>

          <div className="divide-y divide-slate-100">
            {SERIES.map((s) => {
              const ops = s.calc(nValue);
              const barWidth = Math.min(100, Math.max(4, Math.round((ops / (nValue * nValue || 1)) * 100)));
              return (
                <div key={s.id} className="py-2.5 space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-xs shrink-0"
                        style={{ backgroundColor: s.color }}
                      />
                      <span className="font-mono font-semibold text-slate-900">{s.label}</span>
                      <span className="text-xs text-slate-500">{s.example}</span>
                    </div>
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {ops.toLocaleString()}회
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-200"
                      style={{ width: `${barWidth}%`, backgroundColor: s.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
