import { useCallback, useState } from "react";
import QuizConfigForm from "./components/QuizConfigForm";
import QuizInstance from "./components/QuizInstance";
import type { QuizConfig } from "./types/quiz";

export default function App() {
  const [sessions, setSessions] = useState<QuizConfig[]>([]);

  const addSession = useCallback((config: QuizConfig) => {
    setSessions((prev) => [config, ...prev]);
  }, []);

  const removeSession = useCallback((id: string) => {
    setSessions((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Math Quiz
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          Create multiple quiz sessions with custom rules and timers.
        </p>
      </header>

      <QuizConfigForm onSubmit={addSession} />

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {sessions.map((config) => (
          <QuizInstance
            key={config.id}
            config={config}
            onRemove={() => removeSession(config.id)}
          />
        ))}
      </section>
      {sessions.length === 0 && (
        <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-6 text-center text-slate-300 backdrop-blur">
          No active quizzes yet. Configure settings above and start one.
        </div>
      )}
    </main>
  );
}
