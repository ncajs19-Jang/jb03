export type LessonId = 'lesson-1' | 'lesson-2' | 'lesson-3' | 'lesson-4' | 'lesson-5';

export type StageId = 'concept' | 'simulation' | 'quiz' | 'summary';

export interface ConceptBlock {
  id: string;
  title: string;
  summary: string;
  points: string[];
  example?: {
    label: string;
    content: string;
  };
  visualType?:
    | 'algorithm-5-conditions'
    | 'flowchart-symbols'
    | 'control-structures'
    | 'search-comparison'
    | 'sort-comparison'
    | 'complexity-table';
}

export interface QuizQuestion {
  id: string;
  question: string;
  codeSnippet?: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface SummarySection {
  keyTakeaways: {
    term: string;
    description: string;
  }[];
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  misconceptions: {
    myth: string;
    truth: string;
  }[];
  selfCheckItems: string[];
}

export interface LessonData {
  id: LessonId;
  order: number;
  shortTitle: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  learningObjectives: string[];
  concepts: ConceptBlock[];
  simulationTitle: string;
  simulationDescription: string;
  quiz: [QuizQuestion, QuizQuestion, QuizQuestion, QuizQuestion, QuizQuestion];
  summary: SummarySection;
}

export interface QuizAttemptRecord {
  selectedAnswers: (number | null)[];
  isSubmitted: boolean;
  lastScore: number | null;
  bestScore: number | null;
  attemptsCount: number;
  lastUpdatedAt: string | null;
}

export interface LessonProgress {
  completedStages: StageId[];
  quiz: QuizAttemptRecord;
}

export interface LearningProgressStore {
  version: number;
  activeLessonId: LessonId;
  activeStageId: StageId;
  lessons: Record<LessonId, LessonProgress>;
}
