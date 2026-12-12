import React from 'react';
import { ArrowRight, BookOpen, Check } from 'lucide-react';
import { ConceptBlock, LessonData } from '../types/curriculum';

interface ConceptStageProps {
  lesson: LessonData;
  onGoToSimulation: () => void;
}

const ConceptVisual: React.FC<{ type: ConceptBlock['visualType'] }> = ({ type }) => {
  if (!type) return null;

  if (type === 'algorithm-5-conditions') {
    const items = [
      { title: '입력 (Input)', desc: '외부에서 주어지는 0개 이상의 입력값' },
      { title: '출력 (Output)', desc: '수행 결과로 1개 이상의 출력 발생' },
      { title: '명확성 (Definiteness)', desc: '모든 명령이 모호하지 않고 뜻이 분명함' },
      { title: '유한성 (Finiteness)', desc: '정해진 단계를 거치면 반드시 종료됨' },
      { title: '효율성 (Effectiveness)', desc: '실제 실행 가능하고 자원을 아끼는 절차' },
    ];
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
        {items.map((item, idx) => (
          <div key={item.title} className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
            <div className="text-xs font-mono font-semibold text-sky-700 tabular-nums">
              조건 0{idx + 1}
            </div>
            <div className="text-sm font-semibold text-slate-900 mt-1">{item.title}</div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'flowchart-symbols') {
    const symbols = [
      {
        name: '단말 (시작 / 종료)',
        shape: (
          <svg viewBox="0 0 110 46" className="w-24 h-10 mx-auto">
            <rect x="7" y="6" width="96" height="34" rx="17" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          </svg>
        ),
        desc: '알고리즘의 시작과 끝 지점을 표시합니다.',
      },
      {
        name: '입출력 (입력 / 출력)',
        shape: (
          <svg viewBox="0 0 110 46" className="w-24 h-10 mx-auto">
            <polygon points="18,6 103,6 92,40 7,40" fill="#F8FAFC" stroke="#475569" strokeWidth="2" />
          </svg>
        ),
        desc: '값을 입력받거나 결과를 화면에 출력합니다.',
      },
      {
        name: '처리 (계산 / 대입)',
        shape: (
          <svg viewBox="0 0 110 46" className="w-24 h-10 mx-auto">
            <rect x="10" y="6" width="90" height="34" rx="4" fill="#F8FAFC" stroke="#475569" strokeWidth="2" />
          </svg>
        ),
        desc: '수식 계산, 변수 값 저장 등의 처리를 수행합니다.',
      },
      {
        name: '판단 (조건 분기)',
        shape: (
          <svg viewBox="0 0 110 54" className="w-24 h-12 mx-auto">
            <polygon points="55,4 102,27 55,50 8,27" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          </svg>
        ),
        desc: '조건의 참/거짓에 따라 흐름을 두 갈래로 나눕니다.',
      },
    ];

    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
        {symbols.map((sym) => (
          <div key={sym.name} className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center space-y-2">
            {sym.shape}
            <div className="text-sm font-semibold text-slate-900">{sym.name}</div>
            <p className="text-xs text-slate-600 leading-relaxed">{sym.desc}</p>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'control-structures') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
          <div className="text-sm font-semibold text-slate-900">1. 순차 구조</div>
          <svg viewBox="0 0 180 90" className="w-full h-20">
            <rect x="45" y="6" width="90" height="22" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
            <text x="90" y="21" textAnchor="middle" fontSize="10" fill="#1E293B">명령 A</text>
            <line x1="90" y1="28" x2="90" y2="48" stroke="#64748B" strokeWidth="1.5" />
            <rect x="45" y="48" width="90" height="22" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
            <text x="90" y="63" textAnchor="middle" fontSize="10" fill="#1E293B">명령 B</text>
          </svg>
          <p className="text-xs text-slate-600">위에서 아래로 한 단계씩 차례대로 실행합니다.</p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
          <div className="text-sm font-semibold text-slate-900">2. 선택 구조</div>
          <svg viewBox="0 0 180 90" className="w-full h-20">
            <polygon points="90,6 125,24 90,42 55,24" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
            <text x="90" y="27" textAnchor="middle" fontSize="9.5" fill="#78350F">조건?</text>
            <path d="M 55 24 L 35 24 L 35 54" fill="none" stroke="#64748B" strokeWidth="1.5" />
            <path d="M 125 24 L 145 24 L 145 54" fill="none" stroke="#64748B" strokeWidth="1.5" />
            <rect x="10" y="54" width="52" height="22" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
            <text x="36" y="69" textAnchor="middle" fontSize="9.5" fill="#1E293B">참 처리</text>
            <rect x="118" y="54" width="52" height="22" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
            <text x="144" y="69" textAnchor="middle" fontSize="9.5" fill="#1E293B">거짓 처리</text>
          </svg>
          <p className="text-xs text-slate-600">조건 판단에 따라 한쪽 경로를 선택해 실행합니다.</p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
          <div className="text-sm font-semibold text-slate-900">3. 반복 구조</div>
          <svg viewBox="0 0 180 90" className="w-full h-20">
            <polygon points="90,6 128,24 90,42 52,24" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
            <text x="90" y="27" textAnchor="middle" fontSize="9.5" fill="#0C4A6E">계속?</text>
            <line x1="90" y1="42" x2="90" y2="56" stroke="#64748B" strokeWidth="1.5" />
            <rect x="50" y="56" width="80" height="22" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
            <text x="90" y="71" textAnchor="middle" fontSize="9.5" fill="#1E293B">반복 명령</text>
            <path d="M 50 67 L 26 67 L 26 24 L 52 24" fill="none" stroke="#0284C7" strokeWidth="1.5" />
          </svg>
          <p className="text-xs text-slate-600">조건이 참인 동안 지정된 구간을 되풀이합니다.</p>
        </div>
      </div>
    );
  }

  if (type === 'search-comparison') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
          <div className="text-sm font-semibold text-slate-900">순차 탐색 흐름</div>
          <div className="flex items-center gap-1.5 font-mono text-xs tabular-nums">
            {[12, 5, 29, 18, 40].map((num, idx) => (
              <div
                key={num}
                className={`flex-1 py-2 rounded-lg border text-center ${
                  idx < 3
                    ? 'bg-sky-50 border-sky-300 text-sky-900 font-semibold'
                    : 'bg-white border-slate-200 text-slate-500'
                }`}
              >
                {num}
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-600">정렬 여부와 상관없이 왼쪽부터 한 칸씩 확인합니다.</p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
          <div className="text-sm font-semibold text-slate-900">이진 탐색 흐름 (정렬 필수)</div>
          <div className="flex items-center gap-1.5 font-mono text-xs tabular-nums">
            {[5, 12, 18, 29, 40].map((num, idx) => (
              <div
                key={num}
                className={`flex-1 py-2 rounded-lg border text-center ${
                  idx === 2
                    ? 'bg-amber-50 border-amber-400 text-amber-900 font-bold'
                    : idx < 2
                    ? 'bg-slate-100 border-slate-200 text-slate-400'
                    : 'bg-white border-slate-300 text-slate-900'
                }`}
              >
                {num}
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-600">중앙(18)과 비교해 필요 없는 절반을 한 번에 제외합니다.</p>
        </div>
      </div>
    );
  }

  if (type === 'sort-comparison') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
          <div className="text-sm font-semibold text-slate-900">선택 정렬 (앞에서부터 확정)</div>
          <p className="text-xs text-slate-600 leading-relaxed">
            [<strong>5</strong>, 2, 8, <strong>1</strong>] → 최솟값 1을 찾아 맨 앞 5와 교환 → [
            <strong className="text-emerald-700">1</strong>, 2, 8, 5]
          </p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
          <div className="text-sm font-semibold text-slate-900">버블 정렬 (뒤에서부터 확정)</div>
          <p className="text-xs text-slate-600 leading-relaxed">
            [5, 2, 8, 1] → 이웃 비교·교환 반복 → 가장 큰 8이 맨 뒤로 이동 → [2, 5, 1,{' '}
            <strong className="text-emerald-700">8</strong>]
          </p>
        </div>
      </div>
    );
  }

  if (type === 'complexity-table') {
    return (
      <div className="overflow-x-auto pt-2">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs text-slate-500">
              <th className="py-2 pr-4 font-semibold">시간 복잡도</th>
              <th className="py-2 pr-4 font-semibold">특징</th>
              <th className="py-2 font-semibold">N=1,000일 때 대략적 연산</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            <tr>
              <td className="py-2.5 pr-4 font-mono font-semibold text-emerald-700">O(1)</td>
              <td className="py-2.5 pr-4">크기와 무관하게 즉시 완료</td>
              <td className="py-2.5 font-mono tabular-nums">1회</td>
            </tr>
            <tr>
              <td className="py-2.5 pr-4 font-mono font-semibold text-sky-700">O(log N)</td>
              <td className="py-2.5 pr-4">매 단계 절반씩 감소 (이진 탐색)</td>
              <td className="py-2.5 font-mono tabular-nums">약 10회</td>
            </tr>
            <tr>
              <td className="py-2.5 pr-4 font-mono font-semibold text-blue-700">O(N)</td>
              <td className="py-2.5 pr-4">데이터 개수에 비례 (순차 탐색)</td>
              <td className="py-2.5 font-mono tabular-nums">1,000회</td>
            </tr>
            <tr>
              <td className="py-2.5 pr-4 font-mono font-semibold text-rose-700">O(N²)</td>
              <td className="py-2.5 pr-4">이중 반복 구조 (선택·버블 정렬)</td>
              <td className="py-2.5 font-mono tabular-nums">1,000,000회</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  return null;
};

export const ConceptStage: React.FC<ConceptStageProps> = ({ lesson, onGoToSimulation }) => {
  return (
    <div className="space-y-6">
      {/* Learning Objectives */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-sky-700">
          <BookOpen className="w-4 h-4" />
          <span>이번 차시 학습 목표</span>
        </div>
        <ul className="space-y-2">
          {lesson.learningObjectives.map((obj, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
              <Check className="w-4 h-4 text-sky-600 shrink-0 mt-1" />
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Concept Blocks */}
      {lesson.concepts.map((concept, idx) => (
        <article
          key={concept.id}
          className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
        >
          <div className="space-y-1.5">
            <div className="text-xs font-mono font-semibold text-slate-400 tabular-nums">
              0{idx + 1}
            </div>
            <h3 className="text-xl font-bold text-slate-900">{concept.title}</h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{concept.summary}</p>
          </div>

          <ul className="space-y-2 border-t border-slate-100 pt-4">
            {concept.points.map((pt, pIdx) => (
              <li
                key={pIdx}
                className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 leading-relaxed"
              >
                <span className="text-slate-400 font-mono text-xs mt-1.5 shrink-0">•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          {concept.example && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm">
              <div className="text-xs font-semibold text-sky-700 mb-1">{concept.example.label}</div>
              <div className="text-slate-800 leading-relaxed">{concept.example.content}</div>
            </div>
          )}

          {concept.visualType && <ConceptVisual type={concept.visualType} />}
        </article>
      ))}

      {/* Next Step CTA */}
      <div className="flex justify-end pt-1">
        <button
          type="button"
          onClick={onGoToSimulation}
          className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
        >
          <span>시뮬레이션으로 직접 체험하기</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
