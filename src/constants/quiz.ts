import type { Operator } from "../types/quiz";

export const OPERATOR_OPTIONS: readonly Operator[] = ["+", "-", "*", "/"];

export const QUIZ_LIMITS = {
  minOperandFloor: 0,
  maxOperandCeil: 100,
  questionMin: 1,
  questionMax: 50,
  timerMin: 5,
  timerMax: 120,
} as const;

export const DEFAULT_QUIZ_DRAFT = {
  minOperand: 1,
  maxOperand: 10,
  numQuestions: 5,
  timerSeconds: 20,
  operators: ["+"] as Operator[],
};
