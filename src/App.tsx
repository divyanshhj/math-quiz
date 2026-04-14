import { useCallback, useState } from "react";
import QuizConfigForm from "./components/QuizConfigForm";
import QuizInstance from "./components/QuizInstance";
import type { QuizConfig } from "./types/quiz";

export default function App() {
  const [quizzes, setQuizzes] = useState<QuizConfig[]>([]);

  const handleAddQuiz = useCallback((config: QuizConfig) => {
    setQuizzes((prev) => [...prev, config]);
  }, []);

  const handleRemoveQuiz = useCallback((id: string) => {
    setQuizzes((prev) => prev.filter((quiz) => quiz.id !== id));
  }, []);

  return (
    <main className="p-5">
      <h1 className="mb-5 text-center">Math Quiz</h1>

      <QuizConfigForm onSubmit={handleAddQuiz} />

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {quizzes.map((config) => (
          <QuizInstance
            key={config.id}
            config={config}
            onRemove={() => handleRemoveQuiz(config.id)}
          />
        ))}
      </section>
    </main>
  );
}
