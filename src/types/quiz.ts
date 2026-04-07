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

export interface QuizCardProps {
  quizState: QuizState;
  onAnswer: (answer: string | null, timedOut: boolean) => void;
  onNext: () => void;
}

export interface QuizResultsProps {
  quizState: QuizState;
}
