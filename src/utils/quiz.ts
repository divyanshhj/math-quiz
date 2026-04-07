import type { Operator, Question, QuizConfig } from "../types/quiz";

function getRandom(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function calculate(a: number, b: number, op: Operator): number {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      if (b === 0) return 0;
      return Math.round((a / b) * 100) / 100;
    default:
      return 0;
  }
}

function generateQuestions(config: QuizConfig): Question[] {
  return Array.from({ length: config.numQuestions }, () => {
    const a = getRandom(config.minOperand, config.maxOperand);
    const b = getRandom(config.minOperand, config.maxOperand);
    const operator =
      config.operators[Math.floor(Math.random() * config.operators.length)];

    return {
      a,
      b,
      operator,
      correctAnswer: calculate(a, b, operator),
    };
  });
}

function checkAnswer(answer: string, question: Question) {
  return Number(answer) === question.correctAnswer;
}

export { calculate, generateQuestions, checkAnswer };
