import type { Operator, Question, QuizConfig } from "../types/quiz";

const getRandom = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const calculationMap: Record<Operator, (a: number, b: number) => number> = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => (b === 0 ? 0 : Math.round((a / b) * 100) / 100),
};

const calculate = (operand1: number, operand2: number, operator: Operator) => {
  return calculationMap[operator]?.(operand1, operand2) ?? 0;
};

const generateQuestions = (config: QuizConfig): Question[] => {
  return Array.from({ length: config.questionsCount }, () => {
    const operand1 = getRandom(config.minOperand, config.maxOperand);
    const operand2 = getRandom(config.minOperand, config.maxOperand);
    const operator =
      config.operators[Math.floor(Math.random() * config.operators.length)];

    return {
      operand1,
      operand2,
      operator,
      correctAnswer: calculate(operand1, operand2, operator),
    };
  });
};

const checkAnswer = (answer: string, question: Question) => {
  return Number(answer) === question.correctAnswer;
};

export { calculate, generateQuestions, checkAnswer };
