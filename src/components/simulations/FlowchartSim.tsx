import React, { useEffect, useMemo, useState } from 'react';
import { Play, Pause, RotateCcw, StepForward, ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';

type PresetId = 'max' | 'vending' | 'sum';

interface FlowStep {
  nodeId: string;
  nodeLabel: string;
  nodeShape: 'terminal' | 'io' | 'process' | 'decision';
  description: string;
  vars: Record<string, string | number>;
  output?: string;
}

interface FlowchartPreset {
  id: PresetId;
  title: string;
  subtitle: string;
  nodes: {
    id: string;
    label: string;
    shape: 'terminal' | 'io' | 'process' | 'decision';
    x: number;
    y: number;
    w: number;
    h: number;
  }[];
  edges: {
    from: string;
    to: string;
    path: string;
    label?: string;
    labelX?: number;
    labelY?: number;
  }[];
}

const PRESETS: FlowchartPreset[] = [
  {
    id: 'max',
    title: '두 수 중 최댓값 찾기',
    subtitle: '판단(마름모) 분기 체험',
    nodes: [
      { id: 'start', label: '시작', shape: 'terminal', x: 180, y: 20, w: 120, h: 42 },
      { id: 'input', label: 'A, B 입력', shape: 'io', x: 160, y: 86, w: 160, h: 46 },
      { id: 'cond', label: 'A >= B ?', shape: 'decision', x: 170, y: 158, w: 140, h: 64 },
      { id: 'true_p', label: 'max ← A', shape: 'process', x: 40, y: 248, w: 130, h: 46 },
      { id: 'false_p', label: 'max ← B', shape: 'process', x: 310, y: 248, w: 130, h: 46 },
      { id: 'output', label: 'max 출력', shape: 'io', x: 160, y: 324, w: 160, h: 46 },
      { id: 'end', label: '종료', shape: 'terminal', x: 180, y: 394, w: 120, h: 42 },
    ],
    edges: [
      { from: 'start', to: 'input', path: 'M 240 62 L 240 86' },
      { from: 'input', to: 'cond', path: 'M 240 132 L 240 158' },
      { from: 'cond', to: 'true_p', path: 'M 170 190 L 105 190 L 105 248', label: '예 (참)', labelX: 110, labelY: 180 },
      { from: 'cond', to: 'false_p', path: 'M 310 190 L 375 190 L 375 248', label: '아니오', labelX: 342, labelY: 180 },
      { from: 'true_p', to: 'output', path: 'M 105 294 L 105 347 L 160 347' },
      { from: 'false_p', to: 'output', path: 'M 375 294 L 375 347 L 320 347' },
      { from: 'output', to: 'end', path: 'M 240 370 L 240 394' },
    ],
  },
  {
    id: 'vending',
    title: '자판기 거스름돈 계산',
    subtitle: '생활 속 조건 처리 흐름',
    nodes: [
      { id: 'start', label: '시작', shape: 'terminal', x: 180, y: 20, w: 120, h: 42 },
      { id: 'input', label: '투입액, 가격 입력', shape: 'io', x: 145, y: 86, w: 190, h: 46 },
      { id: 'cond', label: '투입액 >= 가격 ?', shape: 'decision', x: 155, y: 158, w: 170, h: 64 },
      { id: 'true_p', label: '거스름돈 ← 투입-가격', shape: 'process', x: 24, y: 248, w: 170, h: 46 },
      { id: 'false_p', label: '부족 안내 준비', shape: 'process', x: 286, y: 248, w: 170, h: 46 },
      { id: 'output', label: '결과 출력', shape: 'io', x: 160, y: 324, w: 160, h: 46 },
      { id: 'end', label: '종료', shape: 'terminal', x: 180, y: 394, w: 120, h: 42 },
    ],
    edges: [
      { from: 'start', to: 'input', path: 'M 240 62 L 240 86' },
      { from: 'input', to: 'cond', path: 'M 240 132 L 240 158' },
      { from: 'cond', to: 'true_p', path: 'M 155 190 L 109 190 L 109 248', label: '예 (가능)', labelX: 105, labelY: 180 },
      { from: 'cond', to: 'false_p', path: 'M 325 190 L 371 190 L 371 248', label: '아니오', labelX: 348, labelY: 180 },
      { from: 'true_p', to: 'output', path: 'M 109 294 L 109 347 L 160 347' },
      { from: 'false_p', to: 'output', path: 'M 371 294 L 371 347 L 320 347' },
      { from: 'output', to: 'end', path: 'M 240 370 L 240 394' },
    ],
  },
  {
    id: 'sum',
    title: '1부터 N까지 합 구하기',
    subtitle: '반복 화살표와 누적 변수',
    nodes: [
      { id: 'start', label: '시작', shape: 'terminal', x: 180, y: 18, w: 120, h: 40 },
      { id: 'init', label: 'N 입력 / sum←0, i←1', shape: 'io', x: 135, y: 78, w: 210, h: 44 },
      { id: 'cond', label: 'i <= N ?', shape: 'decision', x: 170, y: 148, w: 140, h: 62 },
      { id: 'add', label: 'sum ← sum + i', shape: 'process', x: 165, y: 238, w: 150, h: 42 },
      { id: 'inc', label: 'i ← i + 1', shape: 'process', x: 165, y: 300, w: 150, h: 42 },
      { id: 'output', label: 'sum 출력', shape: 'io', x: 340, y: 238, w: 120, h: 44 },
      { id: 'end', label: '종료', shape: 'terminal', x: 340, y: 320, w: 120, h: 40 },
    ],
    edges: [
      { from: 'start', to: 'init', path: 'M 240 58 L 240 78' },
      { from: 'init', to: 'cond', path: 'M 240 122 L 240 148' },
      { from: 'cond', to: 'add', path: 'M 240 210 L 240 238', label: '예', labelX: 256, labelY: 226 },
      { from: 'add', to: 'inc', path: 'M 240 280 L 240 300' },
      { from: 'inc', to: 'cond', path: 'M 165 321 L 84 321 L 84 179 L 170 179', label: '반복', labelX: 54, labelY: 250 },
      { from: 'cond', to: 'output', path: 'M 310 179 L 400 179 L 400 238', label: '아니오', labelX: 356, labelY: 169 },
      { from: 'output', to: 'end', path: 'M 400 282 L 400 320' },
    ],
  },
];

export const FlowchartSim: React.FC = () => {
  const [presetId, setPresetId] = useState<PresetId>('max');
  const [inputA, setInputA] = useState(42);
  const [inputB, setInputB] = useState(68);
  const [money, setMoney] = useState(1500);
  const [price, setPrice] = useState(1200);
  const [targetN, setTargetN] = useState(4);

  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const activePreset = PRESETS.find((p) => p.id === presetId)!;

  const steps: FlowStep[] = useMemo(() => {
    if (presetId === 'max') {
      const aWins = inputA >= inputB;
      const maxVal = aWins ? inputA : inputB;
      return [
        {
          nodeId: 'start',
          nodeLabel: '단말 (시작)',
          nodeShape: 'terminal',
          description: '알고리즘을 시작합니다.',
          vars: { A: '-', B: '-', max: '-' },
        },
        {
          nodeId: 'input',
          nodeLabel: '입출력 (입력)',
          nodeShape: 'io',
          description: `사용자로부터 A = ${inputA}, B = ${inputB} 값을 입력받습니다.`,
          vars: { A: inputA, B: inputB, max: '-' },
        },
        {
          nodeId: 'cond',
          nodeLabel: '판단 (조건 분기)',
          nodeShape: 'decision',
          description: `조건 A >= B (${inputA} >= ${inputB})를 검사합니다. 결과는 '${aWins ? '예(참)' : '아니오(거짓)'}'입니다.`,
          vars: { A: inputA, B: inputB, max: '-' },
        },
        {
          nodeId: aWins ? 'true_p' : 'false_p',
          nodeLabel: '처리 (대입)',
          nodeShape: 'process',
          description: aWins
            ? `참 경로로 이동하여 변수 max에 A의 값(${inputA})을 저장합니다.`
            : `거짓 경로로 이동하여 변수 max에 B의 값(${inputB})을 저장합니다.`,
          vars: { A: inputA, B: inputB, max: maxVal },
        },
        {
          nodeId: 'output',
          nodeLabel: '입출력 (출력)',
          nodeShape: 'io',
          description: `완성된 최댓값 max(${maxVal})를 화면에 출력합니다.`,
          vars: { A: inputA, B: inputB, max: maxVal },
          output: `최댓값은 ${maxVal}입니다.`,
        },
        {
          nodeId: 'end',
          nodeLabel: '단말 (종료)',
          nodeShape: 'terminal',
          description: '유한한 단계를 모두 수행했으므로 알고리즘을 종료합니다.',
          vars: { A: inputA, B: inputB, max: maxVal },
          output: `최댓값은 ${maxVal}입니다.`,
        },
      ];
    }

    if (presetId === 'vending') {
      const canBuy = money >= price;
      const change = money - price;
      const msg = canBuy
        ? `음료 배출 완료! 거스름돈 ${change.toLocaleString()}원 반환`
        : `잔액이 ${(price - money).toLocaleString()}원 부족합니다.`;
      return [
        {
          nodeId: 'start',
          nodeLabel: '단말 (시작)',
          nodeShape: 'terminal',
          description: '자판기 알고리즘을 시작합니다.',
          vars: { 투입액: '-', 가격: '-', 거스름돈: '-' },
        },
        {
          nodeId: 'input',
          nodeLabel: '입출력 (입력)',
          nodeShape: 'io',
          description: `투입액(${money.toLocaleString()}원)과 음료 가격(${price.toLocaleString()}원)을 입력받습니다.`,
          vars: { 투입액: money, 가격: price, 거스름돈: '-' },
        },
        {
          nodeId: 'cond',
          nodeLabel: '판단 (조건 분기)',
          nodeShape: 'decision',
          description: `투입액(${money}) >= 가격(${price})인지 판단합니다 → '${canBuy ? '예(구매 가능)' : '아니오(잔액 부족)'}'`,
          vars: { 투입액: money, 가격: price, 거스름돈: '-' },
        },
        {
          nodeId: canBuy ? 'true_p' : 'false_p',
          nodeLabel: '처리',
          nodeShape: 'process',
          description: canBuy
            ? `거스름돈 = ${money} - ${price} = ${change}원을 계산합니다.`
            : `부족한 금액 ${(price - money).toLocaleString()}원을 안내할 메시지를 준비합니다.`,
          vars: { 투입액: money, 가격: price, 거스름돈: canBuy ? change : '없음' },
        },
        {
          nodeId: 'output',
          nodeLabel: '입출력 (출력)',
          nodeShape: 'io',
          description: `계산 결과를 사용자에게 출력합니다.`,
          vars: { 투입액: money, 가격: price, 거스름돈: canBuy ? change : '없음' },
          output: msg,
        },
        {
          nodeId: 'end',
          nodeLabel: '단말 (종료)',
          nodeShape: 'terminal',
          description: '자판기 처리를 완료하고 종료합니다.',
          vars: { 투입액: money, 가격: price, 거스름돈: canBuy ? change : '없음' },
          output: msg,
        },
      ];
    }

    // sum preset
    const result: FlowStep[] = [
      {
        nodeId: 'start',
        nodeLabel: '단말 (시작)',
        nodeShape: 'terminal',
        description: '1부터 N까지 합계 알고리즘을 시작합니다.',
        vars: { N: '-', sum: '-', i: '-' },
      },
      {
        nodeId: 'init',
        nodeLabel: '입력 및 초기화',
        nodeShape: 'io',
        description: `N = ${targetN}을 입력받고, 합계 변수 sum = 0, 반복 변수 i = 1로 초기화합니다.`,
        vars: { N: targetN, sum: 0, i: 1 },
      },
    ];

    let sum = 0;
    for (let i = 1; i <= targetN; i++) {
      result.push({
        nodeId: 'cond',
        nodeLabel: '판단 (반복 조건)',
        nodeShape: 'decision',
        description: `i <= N (${i} <= ${targetN}) 검사 → 참이므로 반복 본문으로 들어갑니다.`,
        vars: { N: targetN, sum, i },
      });
      sum += i;
      result.push({
        nodeId: 'add',
        nodeLabel: '처리 (누적 합)',
        nodeShape: 'process',
        description: `sum ← sum + i (${sum - i} + ${i})를 계산해 sum = ${sum}이 됩니다.`,
        vars: { N: targetN, sum, i },
      });
      result.push({
        nodeId: 'inc',
        nodeLabel: '처리 (변수 증가)',
        nodeShape: 'process',
        description: `다음 숫자를 더하기 위해 i ← i + 1을 실행해 i = ${i + 1}이 됩니다.`,
        vars: { N: targetN, sum, i: i + 1 },
      });
    }

    result.push({
      nodeId: 'cond',
      nodeLabel: '판단 (반복 종료)',
      nodeShape: 'decision',
      description: `i <= N (${targetN + 1} <= ${targetN}) 검사 → 거짓이므로 반복을 빠져나갑니다.`,
      vars: { N: targetN, sum, i: targetN + 1 },
    });
    result.push({
      nodeId: 'output',
      nodeLabel: '입출력 (출력)',
      nodeShape: 'io',
      description: `최종 합계 sum = ${sum}을 출력합니다.`,
      vars: { N: targetN, sum, i: targetN + 1 },
      output: `1부터 ${targetN}까지의 합은 ${sum}입니다.`,
    });
    result.push({
      nodeId: 'end',
      nodeLabel: '단말 (종료)',
      nodeShape: 'terminal',
      description: '반복이 정상 종료되었으며 유한성 조건을 만족합니다.',
      vars: { N: targetN, sum, i: targetN + 1 },
      output: `1부터 ${targetN}까지의 합은 ${sum}입니다.`,
    });
    return result;
  }, [presetId, inputA, inputB, money, price, targetN]);

  const currentStep = steps[Math.min(stepIdx, steps.length - 1)];

  useEffect(() => {
    setStepIdx(0);
    setIsPlaying(false);
  }, [presetId, inputA, inputB, money, price, targetN]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, 950);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIdx, steps.length]);

  const renderShape = (node: FlowchartPreset['nodes'][0], isActive: boolean) => {
    const fill = isActive ? '#E0F2FE' : '#FFFFFF';
    const stroke = isActive ? '#0284C7' : '#CBD5E1';
    const strokeWidth = isActive ? 2.5 : 1.5;
    const textColor = isActive ? '#0C4A6E' : '#1E293B';

    if (node.shape === 'terminal') {
      return (
        <g key={node.id}>
          <rect
            x={node.x}
            y={node.y}
            width={node.w}
            height={node.h}
            rx={node.h / 2}
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
          />
          <text
            x={node.x + node.w / 2}
            y={node.y + node.h / 2 + 5}
            textAnchor="middle"
            fill={textColor}
            fontSize="13"
            fontWeight={isActive ? '700' : '600'}
          >
            {node.label}
          </text>
        </g>
      );
    }

    if (node.shape === 'io') {
      const skew = 12;
      const points = `${node.x + skew},${node.y} ${node.x + node.w},${node.y} ${
        node.x + node.w - skew
      },${node.y + node.h} ${node.x},${node.y + node.h}`;
      return (
        <g key={node.id}>
          <polygon points={points} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
          <text
            x={node.x + node.w / 2}
            y={node.y + node.h / 2 + 5}
            textAnchor="middle"
            fill={textColor}
            fontSize="12.5"
            fontWeight={isActive ? '700' : '600'}
          >
            {node.label}
          </text>
        </g>
      );
    }

    if (node.shape === 'decision') {
      const cx = node.x + node.w / 2;
      const cy = node.y + node.h / 2;
      const points = `${cx},${node.y} ${node.x + node.w},${cy} ${cx},${node.y + node.h} ${node.x},${cy}`;
      return (
        <g key={node.id}>
          <polygon
            points={points}
            fill={isActive ? '#FEF3C7' : '#FFFFFF'}
            stroke={isActive ? '#D97706' : '#CBD5E1'}
            strokeWidth={strokeWidth}
          />
          <text
            x={cx}
            y={cy + 5}
            textAnchor="middle"
            fill={isActive ? '#78350F' : '#1E293B'}
            fontSize="12.5"
            fontWeight={isActive ? '700' : '600'}
          >
            {node.label}
          </text>
        </g>
      );
    }

    return (
      <g key={node.id}>
        <rect
          x={node.x}
          y={node.y}
          width={node.w}
          height={node.h}
          rx={6}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
        />
        <text
          x={node.x + node.w / 2}
          y={node.y + node.h / 2 + 5}
          textAnchor="middle"
          fill={textColor}
          fontSize="12.5"
          fontWeight={isActive ? '700' : '600'}
        >
          {node.label}
        </text>
      </g>
    );
  };

  return (
    <div className="space-y-5">
      {/* Preset selector */}
      <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-1.5 rounded-xl">
        {PRESETS.map((preset) => {
          const active = preset.id === presetId;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => setPresetId(preset.id)}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-white text-sky-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {preset.title}
            </button>
          );
        })}
      </div>

      {/* Two-zone Educational Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Zone: Flowchart Stage */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-100">
            <div>
              <h4 className="text-base font-semibold text-slate-900">{activePreset.title}</h4>
              <p className="text-xs text-slate-500 mt-0.5">{activePreset.subtitle}</p>
            </div>
            <div className="text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap">
              단계 {stepIdx + 1} / {steps.length}
            </div>
          </div>

          <div className="my-3 flex items-center justify-center bg-slate-50/70 rounded-xl border border-slate-100 p-3">
            <svg
              viewBox="0 0 480 450"
              className="w-full max-w-[460px] h-auto select-none"
              role="img"
              aria-label={`${activePreset.title} 순서도`}
            >
              <defs>
                <marker
                  id="arrow-flow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#94A3B8" />
                </marker>
              </defs>

              {activePreset.edges.map((edge, idx) => (
                <g key={idx}>
                  <path
                    d={edge.path}
                    fill="none"
                    stroke="#94A3B8"
                    strokeWidth="1.75"
                    markerEnd="url(#arrow-flow)"
                  />
                  {edge.label && edge.labelX !== undefined && edge.labelY !== undefined && (
                    <text
                      x={edge.labelX}
                      y={edge.labelY}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="600"
                      fill="#475569"
                    >
                      {edge.label}
                    </text>
                  )}
                </g>
              ))}

              {activePreset.nodes.map((node) =>
                renderShape(node, currentStep.nodeId === node.id)
              )}
            </svg>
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
                setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
              }}
              disabled={stepIdx >= steps.length - 1}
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

        {/* Right Zone: Control & Variable Deck */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Input Parameters */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <h4 className="text-sm font-semibold text-slate-900">입력값 조절하기</h4>
            {presetId === 'max' && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <label htmlFor="sim-a" className="font-medium text-slate-700">변수 A</label>
                    <span className="font-mono font-semibold text-sky-700 tabular-nums">{inputA}</span>
                  </div>
                  <input
                    id="sim-a"
                    type="range"
                    min={1}
                    max={99}
                    value={inputA}
                    onChange={(e) => setInputA(Number(e.target.value))}
                    className="w-full h-2.5 bg-slate-200 rounded-lg accent-sky-600 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <label htmlFor="sim-b" className="font-medium text-slate-700">변수 B</label>
                    <span className="font-mono font-semibold text-sky-700 tabular-nums">{inputB}</span>
                  </div>
                  <input
                    id="sim-b"
                    type="range"
                    min={1}
                    max={99}
                    value={inputB}
                    onChange={(e) => setInputB(Number(e.target.value))}
                    className="w-full h-2.5 bg-slate-200 rounded-lg accent-sky-600 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {presetId === 'vending' && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <label htmlFor="sim-money" className="font-medium text-slate-700">투입 금액</label>
                    <span className="font-mono font-semibold text-sky-700 tabular-nums">
                      {money.toLocaleString()}원
                    </span>
                  </div>
                  <input
                    id="sim-money"
                    type="range"
                    min={500}
                    max={3000}
                    step={100}
                    value={money}
                    onChange={(e) => setMoney(Number(e.target.value))}
                    className="w-full h-2.5 bg-slate-200 rounded-lg accent-sky-600 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <label htmlFor="sim-price" className="font-medium text-slate-700">음료 가격</label>
                    <span className="font-mono font-semibold text-sky-700 tabular-nums">
                      {price.toLocaleString()}원
                    </span>
                  </div>
                  <input
                    id="sim-price"
                    type="range"
                    min={800}
                    max={2500}
                    step={100}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full h-2.5 bg-slate-200 rounded-lg accent-sky-600 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {presetId === 'sum' && (
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-slate-700">목표 자연수 N</span>
                  <span className="font-mono font-semibold text-sky-700 tabular-nums">N = {targetN}</span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {[2, 3, 4, 5, 6].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setTargetN(n)}
                      className={`min-h-[44px] rounded-xl text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                        targetN === n
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Current Node Narrative */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 flex-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-700">
              {currentStep.nodeShape === 'decision' ? (
                <HelpCircle className="w-4 h-4 text-amber-600" />
              ) : (
                <ArrowRight className="w-4 h-4 text-sky-600" />
              )}
              <span>현재 기호: {currentStep.nodeLabel}</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-800 font-medium">
              {currentStep.description}
            </p>

            {/* Variable Memory Table */}
            <div className="pt-2">
              <div className="text-xs font-medium text-slate-500 mb-2">변수 메모리 상태</div>
              <div className="grid grid-cols-3 gap-2">
                {Object.entries(currentStep.vars).map(([k, v]) => (
                  <div
                    key={k}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-center"
                  >
                    <div className="text-xs text-slate-500">{k}</div>
                    <div className="text-base font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                      {typeof v === 'number' ? v.toLocaleString() : v}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {currentStep.output && (
              <div className="mt-3 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-sm font-semibold text-emerald-900">
                  출력 결과: {currentStep.output}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
