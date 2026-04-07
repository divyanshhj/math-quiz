import type { QuizResultsProps } from "../types/quiz";

export default function QuizResults({ quizState }: QuizResultsProps) {
  const { results } = quizState;

  const correctList = results.filter((r) => r.status === "correct");
  const wrongList = results.filter((r) => r.status === "incorrect");
  const timeoutList = results.filter((r) => r.status === "timeout");

  const total = results.length;
  const score = correctList.length;

  return (
    <div className="border rounded p-4 bg-white">
      <h2 className="text-lg font-semibold mb-3 text-center">Results</h2>

      <div className="border rounded p-3 mb-4 text-center bg-gray-50">
        <p className="text-sm text-gray-600">Final Score</p>
        <p className="text-xl font-semibold">
          {score} / {total}
        </p>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold mb-2">Correct Answers</h3>
        {correctList.length === 0 ? (
          <Empty />
        ) : (
          <ul className="space-y-1 max-h-40 overflow-y-auto">
            {correctList.map((r, i) => (
              <li key={i} className="border rounded p-2 text-sm">
                {r.question.a} {r.question.operator} {r.question.b} ={" "}
                {r.question.correctAnswer}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mb-4">
        <h3 className="font-semibold mb-2">Wrong Answers</h3>
        {wrongList.length === 0 ? (
          <Empty />
        ) : (
          <ul className="space-y-1 max-h-40 overflow-y-auto">
            {wrongList.map((r, i) => (
              <li key={i} className="border rounded p-2 text-sm">
                {r.question.a} {r.question.operator} {r.question.b} | Your:{" "}
                {r.userAnswer ?? "—"} | Ans: {r.question.correctAnswer}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h3 className="font-semibold mb-2">Timeout</h3>
        {timeoutList.length === 0 ? (
          <Empty />
        ) : (
          <ul className="space-y-1 max-h-40 overflow-y-auto">
            {timeoutList.map((r, i) => (
              <li key={i} className="border rounded p-2 text-sm">
                {r.question.a} {r.question.operator} {r.question.b} | Ans:{" "}
                {r.question.correctAnswer}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function Empty() {
  return (
    <p className="text-sm text-gray-400 text-center py-2">No data available</p>
  );
}
