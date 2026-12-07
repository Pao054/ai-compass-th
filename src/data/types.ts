export type LevelId =
  | 'foundation'
  | 'practitioner'
  | 'technical'
  | 'harness'
  | 'frontier'
  | 'safety';

export type SimulatorType =
  | 'ai-layers'
  | 'tokenizer'
  | 'temperature'
  | 'prompt-builder'
  | 'agent-loop'
  | 'rag-pipeline'
  | 'harness-workbench'
  | 'evals-judge'
  | 'gradient-descent'
  | 'attention-heatmap';

export interface ContentBlock {
  type: 'paragraph' | 'bullets' | 'comparison' | 'callout' | 'example';
  title?: string;
  body?: string;
  items?: { label: string; detail: string }[];
  columns?: {
    headers: [string, string, string];
    rows: [string, string, string][];
  };
  variant?: 'tip' | 'warning' | 'insight';
  code?: string;
  caption?: string;
}

export interface LessonSection {
  heading: string;
  blocks: ContentBlock[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonModule {
  id: string;
  code: string;
  trackId: LevelId;
  title: string;
  subtitle: string;
  durationMin: number;
  levelLabel: string;
  keyTakeaways: string[];
  simulator?: SimulatorType;
  sections: LessonSection[];
  quiz: QuizQuestion[];
}

export interface LearningTrack {
  id: LevelId;
  number: string;
  title: string;
  englishTitle: string;
  description: string;
  audience: string;
  accentColor: 'terracotta' | 'teal' | 'amber' | 'ink';
}

export interface GlossaryTerm {
  term: string;
  thaiName: string;
  category:
    | 'พื้นฐาน AI'
    | 'LLM & Inference'
    | 'การใช้งาน & Agents'
    | 'Harness & Evals'
    | 'ความปลอดภัย & Frontier';
  shortDef: string;
  analogy?: string;
  relatedModuleId?: string;
}
