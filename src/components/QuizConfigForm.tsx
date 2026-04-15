import { useState } from "react";
import type { QuizConfig, Operator } from "../types/quiz";

const DEFAULT_MIN_OPERAND = 1;
const DEFAULT_MAX_OPERAND = 10;
const DEFAULT_NUM_QUESTIONS = 5;
const DEFAULT_TIMER_SECONDS = 20;
const DEFAULT_OPERATORS: Operator[] = ["+"];
const AVAILABLE_OPERATORS: Operator[] = ["+", "-", "*", "/"];

const QuizConfigForm = ({
  onSubmit,
}: {
  onSubmit: (config: QuizConfig) => void;
}) => {
  const [minOperand, setMinOperand] = useState<number>(DEFAULT_MIN_OPERAND);
  const [maxOperand, setMaxOperand] = useState<number>(DEFAULT_MAX_OPERAND);
  const [questionsCount, setQuestionsCount] = useState<number>(
    DEFAULT_NUM_QUESTIONS,
  );
  const [timer, setTimer] = useState<number>(DEFAULT_TIMER_SECONDS);
  const [operators, setOperators] = useState<Operator[]>(DEFAULT_OPERATORS);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const toggleOperator = (selectedOperator: Operator) => {
    setOperators((prev) =>
      prev.includes(selectedOperator)
        ? prev.filter((operator) => operator !== selectedOperator)
        : [...prev, selectedOperator],
    );
  };

  const validate = () => {
    const err: Record<string, string> = {};

    if (minOperand >= maxOperand)
      err.minOperand = "Min operand should be less than Max operand";
    if (questionsCount < 1) err.questionsCount = "At least 1 question required";
    if (timer < 5) err.timer = "Timer must be ≥ 5 sec";
    if (operators.length === 0) err.operators = "Select at least one operator";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;

    onSubmit({
      id: crypto.randomUUID(),
      minOperand: minOperand,
      maxOperand: maxOperand,
      questionsCount: questionsCount,
      operators,
      timerSeconds: timer,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="border rounded p-4 mb-4 bg-white">
      <h2 className="text-lg font-semibold mb-3">Quiz Settings</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div>
          <label className="text-sm mb-1 block">Min</label>
          <input
            type="number"
            value={minOperand}
            onChange={(e) => setMinOperand(Number(e.target.value))}
            placeholder="Min number"
            className="border rounded p-2 w-full"
          />
          {errors.minOperand && (
            <p className="text-sm text-red-500">{errors.minOperand}</p>
          )}
        </div>

        <div>
          <label className="text-sm mb-1 block">Max</label>
          <input
            type="number"
            value={maxOperand}
            onChange={(e) => setMaxOperand(Number(e.target.value))}
            placeholder="Max number"
            className="border rounded p-2 w-full"
          />
          {errors.maxOperand && (
            <p className="text-sm text-red-500">{errors.maxOperand}</p>
          )}
        </div>

        <div>
          <label className="text-sm mb-1 block">Questions</label>
          <input
            type="number"
            value={questionsCount}
            onChange={(e) => setQuestionsCount(Number(e.target.value))}
            placeholder="Number of questions"
            className="border rounded p-2 w-full"
          />
          {errors.questionsCount && (
            <p className="text-sm text-red-500">{errors.questionsCount}</p>
          )}
        </div>

        <div>
          <label className="text-sm mb-1 block">Timer (sec)</label>
          <input
            type="number"
            value={timer}
            onChange={(e) => setTimer(Number(e.target.value))}
            placeholder="Timer (seconds)"
            className="border rounded p-2 w-full"
          />
          {errors.timer && (
            <p className="text-sm text-red-500">{errors.timer}</p>
          )}
        </div>
      </div>

      <div className="mt-3">
        <p className="text-sm mb-1">Operators:</p>

        <div className="flex flex-wrap gap-2">
          {AVAILABLE_OPERATORS.map((operator) => (
            <button
              type="button"
              key={operator}
              onClick={() => toggleOperator(operator as Operator)}
              className={`border rounded px-3 py-1 ${
                operators.includes(operator as Operator)
                  ? "bg-gray-200"
                  : "bg-white"
              }`}
            >
              {operator}
            </button>
          ))}
        </div>

        {errors.operators && (
          <p className="text-sm text-red-500">{errors.operators}</p>
        )}
      </div>

      <div className="flex justify-center">
        <button
          type="submit"
          className="max-w-50 mt-2 border rounded p-2 w-full bg-gray-100 hover:bg-gray-200"
        >
          Start Quiz
        </button>
      </div>
    </form>
  );
};

export default QuizConfigForm;
