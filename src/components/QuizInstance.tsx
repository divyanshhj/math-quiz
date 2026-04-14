import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import QuizResults from "./QuizResults";
import Timer from "./Timer";
import type { QuizInstanceProps, QuizState } from "../types/quiz";
import { buildAnswerResult, buildInitialQuizState } from "../utils/quiz";

export default function QuizInstance({ config, onRemove }: QuizInstanceProps) {
  const [state, setState] = useState<QuizState>(() =>
    buildInitialQuizState(config),
  );
  const [input, setInput] = useState("");

  const question = state.questions[state.currentIndex];
  const result = state.results[state.currentIndex];
  const isAnswered = Boolean(result);

  const feedbackText = useMemo(() => {
    if (!result) return "";
    if (result.status === "correct") return "Correct";
    if (result.status === "timeout")
      return `Time Out (Ans: ${question.correctAnswer})`;
    return `Wrong (Ans: ${question.correctAnswer})`;
  }, [question.correctAnswer, result]);

  const submitAnswer = (answer: string | null, timedOut: boolean) => {
    setState((prev) => {
      if (prev.phase === "finished") return prev;
      if (prev.results[prev.currentIndex]) return prev;

      const currentQuestion = prev.questions[prev.currentIndex];
      const nextResults = [...prev.results];
      nextResults[prev.currentIndex] = buildAnswerResult(
        currentQuestion,
        answer,
        timedOut,
      );

      return { ...prev, results: nextResults };
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isAnswered) return;
    const answer = input.trim();
    submitAnswer(answer === "" ? null : answer, false);
  };

  const handleTimeout = () => {
    if (!isAnswered) submitAnswer(null, true);
  };

  const handleNext = () => {
    setInput("");
    setState((prev) => {
      const isLastQuestion = prev.currentIndex >= prev.questions.length - 1;
      return isLastQuestion
        ? { ...prev, phase: "finished" }
        : { ...prev, currentIndex: prev.currentIndex + 1 };
    });
  };

  return (
    <article className="relative h-full rounded-2xl border border-white/15 bg-white/10 p-5 shadow-xl shadow-slate-950/35 backdrop-blur">
      <button
        onClick={onRemove}
        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-rose-300/30 bg-rose-500/10 text-sm font-bold text-rose-200 transition hover:bg-rose-500/20"
        aria-label="Remove quiz"
      >
        x
      </button>

      <h3 className="mb-3 text-lg font-semibold text-white">Quiz Session</h3>

      {state.phase === "finished" ? (
        <QuizResults state={state} />
      ) : (
        <div>
          <p className="mb-2 text-sm text-slate-300">
            Question {state.currentIndex + 1} / {state.questions.length}
          </p>

          <Timer
            key={state.currentIndex}
            seconds={state.config.timerSeconds}
            isPaused={isAnswered}
            onTimeout={handleTimeout}
          />

          <h2 className="mb-3 rounded-xl bg-slate-900/50 p-3 text-center text-2xl font-bold tracking-wide text-white">
            {question.left} {question.operator} {question.right}
          </h2>

          <form onSubmit={handleSubmit}>
            <input
              type="number"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              disabled={isAnswered}
              placeholder="Type your answer"
              className="mb-2 w-full rounded-xl border border-white/15 bg-slate-900/70 p-2.5 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-sky-400/80 focus:shadow-[0_0_0_3px_rgba(56,189,248,0.2)] disabled:opacity-60"
            />

            {!isAnswered && (
              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 p-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-900/40 transition hover:brightness-110"
              >
                Submit
              </button>
            )}
          </form>

          {isAnswered && (
            <p className="mt-3 rounded-xl border border-white/10 bg-slate-900/40 p-2 text-sm text-slate-200">
              {feedbackText}
            </p>
          )}

          {isAnswered && (
            <button
              onClick={handleNext}
              className="mt-2 w-full rounded-xl border border-white/15 bg-white/10 p-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              {state.currentIndex < state.questions.length - 1
                ? "Next Question"
                : "See Results"}
            </button>
          )}
        </div>
      )}
    </article>
  );
}
