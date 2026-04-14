import type {
  AnswerResult,
  AnswerStatus,
  Operator,
  Question,
  QuizConfig,
  QuizState,
} from "../types/quiz";

const roundToTwo = (value: number) => Math.round(value * 100) / 100;

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const shuffle = <T>(items: T[]): T[] => {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = randomInt(0, index);
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
};

export function calculateAnswer(
  left: number,
  right: number,
  operator: Operator,
): number {
  switch (operator) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "*":
      return left * right;
    case "/":
      return right === 0 ? 0 : roundToTwo(left / right);
  }
}

export function generateQuestions(config: QuizConfig): Question[] {
  const allQuestions: Question[] = [];

  for (let left = config.minOperand; left <= config.maxOperand; left += 1) {
    for (let right = config.minOperand; right <= config.maxOperand; right += 1) {
      for (const operator of config.operators) {
        allQuestions.push({
          left,
          right,
          operator,
          correctAnswer: calculateAnswer(left, right, operator),
        });
      }
    }
  }

  return shuffle(allQuestions).slice(0, config.numQuestions);
}

export function getUniqueQuestionCapacity(
  minOperand: number,
  maxOperand: number,
  operatorCount: number,
): number {
  if (maxOperand < minOperand || operatorCount <= 0) return 0;
  const operandRangeSize = maxOperand - minOperand + 1;
  return operandRangeSize * operandRangeSize * operatorCount;
}

export function isCorrectAnswer(
  rawAnswer: string,
  question: Question,
): boolean {
  return Number(rawAnswer) === question.correctAnswer;
}

export function buildInitialQuizState(config: QuizConfig): QuizState {
  return {
    config,
    questions: generateQuestions(config),
    currentIndex: 0,
    results: [],
    phase: "in-progress",
  };
}

export function buildAnswerResult(
  question: Question,
  userAnswer: string | null,
  timedOut: boolean,
): AnswerResult {
  let status: AnswerStatus = "incorrect";

  if (timedOut) status = "timeout";
  else if (userAnswer !== null && isCorrectAnswer(userAnswer, question)) {
    status = "correct";
  }

  return { question, userAnswer, status };
}
