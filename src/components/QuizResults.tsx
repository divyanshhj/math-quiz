import type { QuizResultsProps } from "../types/quiz";

export default function QuizResults({ state }: QuizResultsProps) {
  const correct = state.results.filter((item) => item.status === "correct");
  const incorrect = state.results.filter((item) => item.status === "incorrect");
  const timeout = state.results.filter((item) => item.status === "timeout");

  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
      <h2 className="mb-3 text-center text-lg font-semibold text-white">
        Results
      </h2>

      <div className="mb-4 rounded-xl border border-emerald-300/20 bg-emerald-500/10 p-3 text-center">
        <p className="text-xs font-medium uppercase tracking-wide text-emerald-200/90">
          Final Score
        </p>
        <p className="text-2xl font-bold text-emerald-100">
          {correct.length} / {state.results.length}
        </p>
      </div>

      <ResultGroup
        title="Correct Answers"
        rows={correct.map(
          (item) =>
            `${item.question.left} ${item.question.operator} ${item.question.right} = ${item.question.correctAnswer}`,
        )}
      />
      <ResultGroup
        title="Wrong Answers"
        rows={incorrect.map(
          (item) =>
            `${item.question.left} ${item.question.operator} ${item.question.right} | Your: ${item.userAnswer ?? "-"} | Ans: ${item.question.correctAnswer}`,
        )}
      />
      <ResultGroup
        title="Timeout"
        rows={timeout.map(
          (item) =>
            `${item.question.left} ${item.question.operator} ${item.question.right} | Ans: ${item.question.correctAnswer}`,
        )}
      />
    </section>
  );
}

function ResultGroup({ title, rows }: { title: string; rows: string[] }) {
  return (
    <div className="mb-4 last:mb-0">
      <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-300">
        {title}
      </h3>
      {rows.length === 0 ? (
        <p className="py-2 text-center text-sm text-slate-500">
          No data available
        </p>
      ) : (
        <ul className="max-h-40 space-y-1 overflow-y-auto">
          {rows.map((row, index) => (
            <li
              key={`${title}-${index}`}
              className="rounded-lg border border-white/10 bg-white/5 p-2 text-sm text-slate-200"
            >
              {row}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
