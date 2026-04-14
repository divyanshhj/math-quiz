import { useState } from "react";
import type {
  Operator,
  QuizConfigFormProps,
} from "../types/quiz";

const AVAILABLE_OPERATORS: Operator[] = ["+", "-", "*", "/"];

export default function QuizConfigForm({ onSubmit }: QuizConfigFormProps) {
  const [min, setMin] = useState<number>(1);
  const [max, setMax] = useState<number>(10);
  const [count, setCount] = useState<number>(5);
  const [timer, setTimer] = useState<number>(20);
  const [operators, setOperators] = useState<Operator[]>(["+"]);

  const [errors, setErrors] = useState<Record<string, string>>({});

  function toggleOperator(op: Operator) {
    setOperators((prev) =>
      prev.includes(op) ? prev.filter((o) => o !== op) : [...prev, op],
    );
  }

  function validate() {
    const err: Record<string, string> = {};

    if (min >= max) err.min = "Min should be less than Max";
    if (count < 1) err.count = "At least 1 question required";
    if (timer < 5) err.timer = "Timer must be ≥ 5 sec";
    if (operators.length === 0) err.op = "Select at least one operator";

    setErrors(err);
    return Object.keys(err).length === 0;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!validate()) return;

    onSubmit({
      id: crypto.randomUUID(),
      minOperand: min,
      maxOperand: max,
      numQuestions: count,
      operators,
      timerSeconds: timer,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="border rounded p-4 mb-4 bg-white">
      <h2 className="text-lg font-semibold mb-3">Quiz Settings</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div>
          <label htmlFor="min" className="text-sm mb-1 block">
            Min
          </label>
          <input
            type="number"
            id="min"
            value={min}
            onChange={(e) => setMin(Number(e.target.value))}
            placeholder="Min number"
            className="border rounded p-2 w-full"
          />
          {errors.min && <p className="text-sm text-red-500">{errors.min}</p>}
        </div>

        <div>
          <label htmlFor="max" className="text-sm mb-1 block">
            Max
          </label>
          <input
            type="number"
            id="max"
            value={max}
            onChange={(e) => setMax(Number(e.target.value))}
            placeholder="Max number"
            className="border rounded p-2 w-full"
          />
        </div>

        <div>
          <label htmlFor="count" className="text-sm mb-1 block">
            Questions
          </label>
          <input
            type="number"
            id="count"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            placeholder="Number of questions"
            className="border rounded p-2 w-full"
          />
          {errors.count && (
            <p className="text-sm text-red-500">{errors.count}</p>
          )}
        </div>

        <div>
          <label htmlFor="timer" className="text-sm mb-1 block">
            Timer (sec)
          </label>
          <input
            type="number"
            id="timer"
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
          {AVAILABLE_OPERATORS.map((op) => (
            <button
              type="button"
              key={op}
              onClick={() => toggleOperator(op)}
              className={`border rounded px-3 py-1 ${
                operators.includes(op) ? "bg-gray-200" : "bg-white"
              }`}
            >
              {op}
            </button>
          ))}
        </div>

        {errors.op && <p className="text-sm text-red-500">{errors.op}</p>}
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
}
