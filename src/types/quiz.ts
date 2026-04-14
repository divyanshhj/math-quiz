export type Operator = "+" | "-" | "*" | "/";

export type AnswerStatus = "correct" | "incorrect" | "timeout";
export type QuizPhase = "in-progress" | "finished";

export interface QuizConfig {
  id: string;
  minOperand: number;
  maxOperand: number;
  numQuestions: number;
  operators: Operator[];
  timerSeconds: number;
}

export interface Question {
  left: number;
  right: number;
  operator: Operator;
  correctAnswer: number;
}

export interface AnswerResult {
  question: Question;
  userAnswer: string | null;
  status: AnswerStatus;
}

export interface QuizState {
  config: QuizConfig;
  questions: Question[];
  currentIndex: number;
  results: AnswerResult[];
  phase: QuizPhase;
}

export interface QuizConfigFormProps {
  onSubmit: (config: QuizConfig) => void;
}

export interface QuizInstanceProps {
  config: QuizConfig;
  onRemove: () => void;
}

export interface QuizResultsProps {
  state: QuizState;
}

export interface TimerProps {
  seconds: number;
  isPaused: boolean;
  onTimeout: () => void;
}
