import type { QuizResultsProps } from "../types/quiz";

export default function QuizResults({ quizState }: QuizResultsProps) {
  const { results } = quizState;

  const correct = results.filter((r) => r.status === "correct");
  const wrong = results.filter((r) => r.status === "incorrect");
  const timeout = results.filter((r) => r.status === "timeout");

  const renderList = (items: string[]) =>
    items.length === 0 ? (
      <p className="text-sm text-gray-400 text-center py-2">No data available</p>
    ) : (
      <ul className="space-y-1 max-h-40 overflow-y-auto">
        {items.map((item, index) => (
          <li key={index} className="border rounded p-2 text-sm">
            {item}
          </li>
        ))}
      </ul>
    );

  return (
    <div className="border rounded p-4 bg-white">
      <h2 className="text-lg font-semibold mb-3 text-center">Results</h2>

      <div className="border rounded p-3 mb-4 text-center bg-gray-50">
        <p className="text-sm text-gray-600">Final Score</p>
        <p className="text-xl font-semibold">
          {correct.length} / {results.length}
        </p>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold mb-2">Correct Answers</h3>
        {renderList(
          correct.map(
            (r) =>
              `${r.question.a} ${r.question.operator} ${r.question.b} = ${r.question.correctAnswer}`,
          ),
        )}
      </div>

      <div className="mb-4">
        <h3 className="font-semibold mb-2">Wrong Answers</h3>
        {renderList(
          wrong.map(
            (r) =>
              `${r.question.a} ${r.question.operator} ${r.question.b} | Your: ${r.userAnswer ?? "—"} | Ans: ${r.question.correctAnswer}`,
          ),
        )}
      </div>

      <div>
        <h3 className="font-semibold mb-2">Timeout</h3>
        {renderList(
          timeout.map(
            (r) =>
              `${r.question.a} ${r.question.operator} ${r.question.b} | Ans: ${r.question.correctAnswer}`,
          ),
        )}
      </div>
    </div>
  );
}
