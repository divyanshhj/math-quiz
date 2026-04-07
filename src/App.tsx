import { useState } from "react";
import QuizConfigForm from "./components/QuizConfigForm";
import QuizInstance from "./components/QuizInstance";
import type { QuizConfig } from "./types/quiz";

export default function App() {
  const [quizzes, setQuizzes] = useState<QuizConfig[]>([]);

  const handleAddQuiz = (config: QuizConfig) => {
    setQuizzes((prev) => [...prev, config]);
  };

  console.log("quizzes", quizzes);

  return (
    <div className="p-5">
      <h1 className="mb-5 text-center">Math Quiz</h1>

      <QuizConfigForm onSubmit={handleAddQuiz} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quizzes.map((config) => (
          <QuizInstance key={config.id} config={config} />
        ))}
      </div>
    </div>
  );
}
