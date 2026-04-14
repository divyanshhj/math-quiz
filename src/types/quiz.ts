export type Operator = "+" | "-" | "*" | "/";

export interface Question {
  a: number;
  b: number;
  operator: Operator;
  correctAnswer: number;
}

export interface QuizConfig {
  id: string;
  minOperand: number;
  maxOperand: number;
  numQuestions: number;
  operators: Operator[];
  timerSeconds: number;
}

export type Status = "correct" | "incorrect" | "timeout";

export interface QuestionResult {
  question: Question;
  userAnswer: string | null;
  status: Status;
}

export interface QuizState {
  config: QuizConfig;
  questions: Question[];
  currentIndex: number;
  results: QuestionResult[];
  phase: "in-progress" | "finished";
}

export interface QuizResultsProps {
  quizState: QuizState;
}

export interface QuizConfigFormProps {
  onSubmit: (config: QuizConfig) => void;
}

export interface QuizInstanceProps {
  config: QuizConfig;
  onRemove: () => void;
}

export interface TimerProps {
  seconds: number;
  onTimeout: () => void;
  isPaused: boolean;
}
