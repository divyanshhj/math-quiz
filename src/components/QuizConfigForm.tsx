import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  DEFAULT_QUIZ_DRAFT,
  OPERATOR_OPTIONS,
  QUIZ_LIMITS,
} from "../constants/quiz";
import type { Operator, QuizConfigFormProps } from "../types/quiz";
import { getUniqueQuestionCapacity } from "../utils/quiz";

type DraftConfig = Omit<Parameters<QuizConfigFormProps["onSubmit"]>[0], "id">;
type FormErrors = Partial<Record<keyof DraftConfig | "operators", string>>;

const NUMBER_FIELDS: Array<{
  key: keyof Pick<
    DraftConfig,
    "minOperand" | "maxOperand" | "numQuestions" | "timerSeconds"
  >;
  label: string;
  min: number;
  max: number;
}> = [
  {
    key: "minOperand",
    label: "Min Operand",
    min: QUIZ_LIMITS.minOperandFloor,
    max: QUIZ_LIMITS.maxOperandCeil,
  },
  {
    key: "maxOperand",
    label: "Max Operand",
    min: QUIZ_LIMITS.minOperandFloor,
    max: QUIZ_LIMITS.maxOperandCeil,
  },
  {
    key: "numQuestions",
    label: "Questions",
    min: QUIZ_LIMITS.questionMin,
    max: QUIZ_LIMITS.questionMax,
  },
  {
    key: "timerSeconds",
    label: "Timer (sec)",
    min: QUIZ_LIMITS.timerMin,
    max: QUIZ_LIMITS.timerMax,
  },
];

export default function QuizConfigForm({ onSubmit }: QuizConfigFormProps) {
  const [draft, setDraft] = useState<DraftConfig>(DEFAULT_QUIZ_DRAFT);
  const [errors, setErrors] = useState<FormErrors>({});

  const isSubmitDisabled = useMemo(
    () => draft.operators.length === 0,
    [draft.operators.length],
  );

  const updateNumberField = (
    key: keyof Pick<
      DraftConfig,
      "minOperand" | "maxOperand" | "numQuestions" | "timerSeconds"
    >,
    value: number,
  ) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const toggleOperator = (operator: Operator) => {
    setDraft((prev) => ({
      ...prev,
      operators: prev.operators.includes(operator)
        ? prev.operators.filter((item) => item !== operator)
        : [...prev.operators, operator],
    }));
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (draft.minOperand >= draft.maxOperand) {
      nextErrors.minOperand = "Min operand must be less than max operand.";
    }
    if (
      draft.numQuestions < QUIZ_LIMITS.questionMin ||
      draft.numQuestions > QUIZ_LIMITS.questionMax
    ) {
      nextErrors.numQuestions = `Questions must be between ${QUIZ_LIMITS.questionMin} and ${QUIZ_LIMITS.questionMax}.`;
    }
    if (
      draft.timerSeconds < QUIZ_LIMITS.timerMin ||
      draft.timerSeconds > QUIZ_LIMITS.timerMax
    ) {
      nextErrors.timerSeconds = `Timer must be between ${QUIZ_LIMITS.timerMin} and ${QUIZ_LIMITS.timerMax} seconds.`;
    }
    if (draft.operators.length === 0) {
      nextErrors.operators = "Select at least one operator.";
    }
    const uniqueCapacity = getUniqueQuestionCapacity(
      draft.minOperand,
      draft.maxOperand,
      draft.operators.length,
    );
    if (draft.numQuestions > uniqueCapacity) {
      nextErrors.numQuestions = `Only ${uniqueCapacity} unique questions possible for current range and operators.`;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    onSubmit({ ...draft, id: crypto.randomUUID() });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 rounded-2xl border border-white/15 bg-white/10 p-5 shadow-2xl shadow-slate-950/40 backdrop-blur"
    >
      <h2 className="mb-1 text-lg font-semibold text-white">Quiz Settings</h2>
      <p className="mb-4 text-sm text-slate-300">
        Choose number range, timer, and operators.
      </p>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
        {NUMBER_FIELDS.map((field) => (
          <div key={field.key}>
            <label
              htmlFor={field.key}
              className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-300"
            >
              {field.label}
            </label>
            <input
              id={field.key}
              type="number"
              min={field.min}
              max={field.max}
              value={draft[field.key]}
              onChange={(event) =>
                updateNumberField(field.key, Number(event.target.value))
              }
              className="w-full rounded-xl border border-white/15 bg-slate-900/70 p-2.5 text-slate-100 outline-none ring-0 transition placeholder:text-slate-500 focus:border-sky-400/80 focus:shadow-[0_0_0_3px_rgba(56,189,248,0.2)]"
            />
            {errors[field.key] && (
              <p className="mt-1 text-xs text-rose-300">{errors[field.key]}</p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-3">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-300">
          Operators
        </p>
        <div className="flex flex-wrap gap-2">
          {OPERATOR_OPTIONS.map((operator) => {
            const active = draft.operators.includes(operator);
            return (
              <button
                type="button"
                key={operator}
                onClick={() => toggleOperator(operator)}
                className={`rounded-xl border px-3 py-1.5 text-sm font-medium transition ${
                  active
                    ? "border-sky-400/70 bg-sky-500/20 text-sky-100 shadow-[0_0_0_2px_rgba(56,189,248,0.15)]"
                    : "border-white/15 bg-slate-900/50 text-slate-300 hover:border-slate-400 hover:text-white"
                }`}
              >
                {operator}
              </button>
            );
          })}
        </div>
        {errors.operators && (
          <p className="mt-1 text-xs text-rose-300">{errors.operators}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitDisabled}
        className="mt-5 w-full rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 p-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-900/40 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Start Quiz
      </button>
    </form>
  );
}
