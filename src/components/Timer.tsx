import { useEffect, useState } from "react";
import type { TimerProps } from "../types/quiz";

export default function CountdownTimer({
  seconds,
  onTimeout,
  isPaused,
}: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(seconds);

  useEffect(() => {
    setTimeLeft(seconds);
  }, [seconds]);

  useEffect(() => {
    if (isPaused || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused, onTimeout, timeLeft]);

  return (
    <div className="border rounded p-2 mb-2 bg-gray-50 inline-block">
      <span className="text-sm text-gray-600">Time Left: </span>
      <span
        className={`font-semibold ${timeLeft <= 3 && !isPaused ? "text-red-500" : "text-black"}`}
      >
        {timeLeft}s
      </span>
    </div>
  );
}
