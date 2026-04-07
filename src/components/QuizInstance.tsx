import { useQuiz } from "../hooks/useQuiz";
import QuizCard from "./QuizCard";
import QuizResults from "./QuizResults";
import type { QuizConfig } from "../types/quiz";

export default function QuizInstance({ config }: { config: QuizConfig }) {
  const quiz = useQuiz(config);

  if (!quiz.state) return null;
  
  console.log("quiz state", quiz.state);
  return (
    <div className="h-full">
      <h3>Quiz</h3>

      {quiz.state.phase === "in-progress" && (
        <QuizCard
          quizState={quiz.state}
          onAnswer={quiz.submitAnswer}
          onNext={quiz.nextQuestion}
        />
      )}

      {quiz.state.phase === "finished" && (
        <QuizResults quizState={quiz.state} />
      )}
    </div>
  );
}
