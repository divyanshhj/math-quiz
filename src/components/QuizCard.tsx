import { useState } from "react";
import type { QuizCardProps } from "../types/quiz";
import Timer from "./Timer";

const QuizCard = ({ quizState, onAnswer, onNext }: QuizCardProps) => {
  const { currentIndex, questions, config } = quizState;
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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    onAnswer(input, false);
  };

  const handleTimeout = () => {
    if (!submitted) {
      setSubmitted(true);
      onAnswer(null, true);
    }
  };

  return (
    <div className="border rounded p-4 mb-4 bg-white">
      <p className="text-sm text-gray-600 mb-2">
        Question {currentIndex + 1} / {questions.length}
      </p>

      <Timer
        key={currentIndex}
        seconds={config.timerSeconds}
        onTimeout={handleTimeout}
        isSubmitted={submitted}
      />

      <h2 className="text-lg font-semibold mb-3">
        {question.operand1} {question.operator} {question.operand2}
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
};

export default QuizCard;
