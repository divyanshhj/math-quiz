import type { QUIZ_PHASE } from "../hooks/useQuiz";

export type Operator = "+" | "-" | "*" | "/";

export interface Question {
  operand1: number;
  operand2: number;
  operator: Operator;
  correctAnswer: number;
}

export interface QuizConfig {
  id: string;
  minOperand: number;
  maxOperand: number;
  questionsCount: number;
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
  phase: (typeof QUIZ_PHASE)[keyof typeof QUIZ_PHASE];
}

export interface QuizCardProps {
  quizState: QuizState;
  onAnswer: (answer: string | null, timedOut: boolean) => void;
  onNext: () => void;
}

export interface QuizResultsProps {
  quizState: QuizState;
}
