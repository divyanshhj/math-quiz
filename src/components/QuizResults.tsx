import type { QuizResultsProps } from "../types/quiz";

const QuizResults = ({ quizState }: QuizResultsProps) => {
  const { results } = quizState;

  const { correctList, wrongList, timeoutList } = results.reduce(
    (acc, result) => {
      if (result.status === "correct") acc.correctList.push(result);
      else if (result.status === "incorrect") acc.wrongList.push(result);
      else acc.timeoutList.push(result);
      return acc;
    },
    {
      correctList: [] as typeof results,
      wrongList: [] as typeof results,
      timeoutList: [] as typeof results,
    },
  );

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
            {correctList.map((result, index) => (
              <li key={index} className="border rounded p-2 text-sm">
                {result.question.operand1} {result.question.operator}{" "}
                {result.question.operand2} = {result.question.correctAnswer}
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
            {wrongList.map((result, index) => (
              <li key={index} className="border rounded p-2 text-sm">
                {result.question.operand1} {result.question.operator}{" "}
                {result.question.operand2} | Your: {result.userAnswer ?? "—"} |
                Ans: {result.question.correctAnswer}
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
            {timeoutList.map((result, index) => (
              <li key={index} className="border rounded p-2 text-sm">
                {result.question.operand1} {result.question.operator}{" "}
                {result.question.operand2} | Ans:{" "}
                {result.question.correctAnswer}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

const Empty = () => {
  return (
    <p className="text-sm text-gray-400 text-center py-2">No data available</p>
  );
};

export default QuizResults;
