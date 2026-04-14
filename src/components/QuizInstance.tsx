import { useState } from "react";
import type { FormEvent } from "react";
import QuizResults from "./QuizResults";
import Timer from "./Timer";
import { checkAnswer, generateQuestions } from "../utils/quiz";
import type { QuestionResult, QuizInstanceProps, QuizState } from "../types/quiz";

export default function QuizInstance({ config, onRemove }: QuizInstanceProps) {
  const [state, setState] = useState<QuizState>(() => ({
    config,
    questions: generateQuestions(config),
    currentIndex: 0,
    results: [],
    phase: "in-progress",
  }));
  const [input, setInput] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const question = state.questions[state.currentIndex];
  const currentResult = state.results[state.currentIndex];
  const isLastQuestion = state.currentIndex === state.questions.length - 1;

  const submitAnswer = (answer: string | null, timedOut: boolean) => {
    setState((prev) => {
      if (prev.phase === "finished") return prev;
      if (prev.results[prev.currentIndex]) return prev;

      const currentQuestion = prev.questions[prev.currentIndex];
      let status: QuestionResult["status"] = "incorrect";

      if (timedOut) status = "timeout";
      else if (answer !== null && checkAnswer(answer, currentQuestion)) {
        status = "correct";
      }

      const results = [...prev.results];
      results[prev.currentIndex] = {
        question: currentQuestion,
        userAnswer: answer,
        status,
      };

      return { ...prev, results };
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    const value = input.trim();
    submitAnswer(value === "" ? null : value, false);
  };

  const handleTimeout = () => {
    if (!submitted) {
      setSubmitted(true);
      submitAnswer(null, true);
    }
  };

  const handleNext = () => {
    setInput("");
    setSubmitted(false);
    setState((prev) =>
      prev.currentIndex === prev.questions.length - 1
        ? { ...prev, phase: "finished" }
        : { ...prev, currentIndex: prev.currentIndex + 1 },
    );
  };

  return (
    <div className="h-full relative">
      <button
        onClick={onRemove}
        className="absolute top-0 right-0 text-red-500"
      >
        ✕
      </button>
      <h3>Quiz</h3>

      {state.phase === "in-progress" && (
        <div className="border rounded p-4 mb-4 bg-white">
          <p className="text-sm text-gray-600 mb-2">
            Question {state.currentIndex + 1} / {state.questions.length}
          </p>

          <Timer
            key={state.currentIndex}
            seconds={state.config.timerSeconds}
            onTimeout={handleTimeout}
            isPaused={submitted}
          />

          <h2 className="text-lg font-semibold mb-3">
            {question.a} {question.operator} {question.b}
          </h2>

          <form onSubmit={handleSubmit}>
            <input
              type="number"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={submitted}
              className="border rounded p-2 w-full mb-2"
            />
            {!submitted && (
              <button
                type="submit"
                className="border rounded p-2 w-full bg-gray-100"
              >
                Submit
              </button>
            )}
          </form>

          {submitted && currentResult && (
            <p className="mt-2 text-sm">
              {currentResult.status === "correct"
                ? "Correct"
                : currentResult.status === "timeout"
                  ? `Time Out (Ans: ${question.correctAnswer})`
                  : `Wrong (Ans: ${question.correctAnswer})`}
            </p>
          )}

          {submitted && (
            <button
              onClick={handleNext}
              className="border rounded p-2 w-full mt-2 bg-gray-100"
            >
              {isLastQuestion ? "See Results" : "Next Question"}
            </button>
          )}
        </div>
      )}

      {state.phase === "finished" && <QuizResults quizState={state} />}
    </div>
  );
}
