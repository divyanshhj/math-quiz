import { useEffect, useState } from "react";

const CountdownTimer = ({
  seconds,
  onTimeout,
  isSubmitted,
}: {
  seconds: number;
  onTimeout: () => void;
  isSubmitted: boolean;
}) => {
  const [timeLeft, setTimeLeft] = useState(seconds);

  useEffect(() => {
    if (isSubmitted || timeLeft <= 0) return;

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
  }, [isSubmitted, onTimeout, timeLeft]);

  return (
    <div className="border rounded p-2 mb-2 bg-gray-50 inline-block">
      <span className="text-sm text-gray-600">Time Left: </span>
      <span
        className={`font-semibold ${timeLeft <= 3 && !isSubmitted ? "text-red-500" : "text-black"}`}
      >
        {timeLeft}s
      </span>
    </div>
  );
};

export default CountdownTimer;
