import { QUIZ_PHASE, useQuiz } from "../hooks/useQuiz";
import QuizCard from "./QuizCard";
import QuizResults from "./QuizResults";
import type { QuizConfig } from "../types/quiz";

const QuizInstance = ({ config }: { config: QuizConfig }) => {
  const quiz = useQuiz(config);

  if (!quiz.state) return null;

  return (
    <div className="h-full">
      <h3>Quiz</h3>

      {quiz.state.phase === QUIZ_PHASE.IN_PROGRESS && (
        <QuizCard
          quizState={quiz.state}
          onAnswer={quiz.submitAnswer}
          onNext={quiz.nextQuestion}
        />
      )}

      {quiz.state.phase === QUIZ_PHASE.FINISHED && (
        <QuizResults quizState={quiz.state} />
      )}
    </div>
  );
};

export default QuizInstance;
