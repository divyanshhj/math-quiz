import { useState } from "react";
import type { QuizCardProps } from "../types/quiz";
import Timer from "./Timer";

export default function QuizCard({
  quizState,
  onAnswer,
  onNext,
}: QuizCardProps) {
  const { currentIndex, questions, results, config } = quizState;
  const question = questions[currentIndex];

  const [input, setInput] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const resetStates = () => {
    setInput("");
    setSubmitted(false);
  };

  const handleNext = () => {
    resetStates();
    onNext();
  };

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    onAnswer(input, false);
  }

  function handleTimeout() {
    if (!submitted) {
      setSubmitted(true);
      onAnswer(null, true);
    }
  }

  const lastResult = results[results.length - 1];

  return (
    <div className="border rounded p-4 mb-4 bg-white">
      <p className="text-sm text-gray-600 mb-2">
        Question {currentIndex + 1} / {questions.length}
      </p>

      <Timer
        key={currentIndex}
        seconds={config.timerSeconds}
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

      {submitted && lastResult && (
        <p className="mt-2 text-sm">
          {lastResult.status === "correct"
            ? "Correct"
            : lastResult.status === "timeout"
              ? `Time Out (Ans: ${question.correctAnswer})`
              : `Wrong (Ans: ${question.correctAnswer})`}
        </p>
      )}

      {submitted && (
        <button
          onClick={() => handleNext()}
          className="border rounded p-2 w-full mt-2 bg-gray-100"
        >
          {currentIndex < questions.length - 1
            ? "Next Question"
            : "See Results"}
        </button>
      )}
    </div>
  );
}
