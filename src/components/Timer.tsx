import { useEffect, useState } from "react";
import type { TimerProps } from "../types/quiz";

export default function Timer({ seconds, isPaused, onTimeout }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(seconds);

  useEffect(() => {
    setTimeLeft(seconds);
  }, [seconds]);

  useEffect(() => {
    if (isPaused || timeLeft <= 0) return;

    const id = window.setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          window.clearInterval(id);
          onTimeout();
          return 0;
        }
        return previous - 1;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [isPaused, onTimeout, timeLeft]);

  const isCritical = timeLeft <= 3 && !isPaused;

  return (
    <div className="mb-3 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/50 px-3 py-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
        Time Left
      </span>
      <span
        className={
          isCritical
            ? "text-sm font-bold text-rose-300"
            : "text-sm font-semibold text-slate-100"
        }
      >
        {timeLeft}s
      </span>
    </div>
  );
}
