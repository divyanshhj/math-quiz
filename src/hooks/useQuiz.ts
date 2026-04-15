import { useState } from "react";
import { generateQuestions } from "../utils/quiz";
import type { QuizConfig, QuizState, QuestionResult } from "../types/quiz";

export const QUIZ_PHASE = {
  IN_PROGRESS: "in-progress",
  FINISHED: "finished",
  IDLE: "idle",
} as const;

export const useQuiz = (config: QuizConfig | null) => {
  const [state, setState] = useState<QuizState | null>(() => {
    if (!config) return null;

    return {
      config,
      questions: generateQuestions(config),
      currentIndex: 0,
      results: [],
      phase: QUIZ_PHASE.IN_PROGRESS,
    };
  });

  const submitAnswer = (answer: string | null, timedOut: boolean) => {
    setState((prev: QuizState | null) => {
      if (!prev) return prev;
      if (prev.phase === QUIZ_PHASE.FINISHED) return prev;

      if (prev.results[prev.currentIndex]) return prev;

      const question = prev.questions[prev.currentIndex];
      let status: QuestionResult["status"] = "incorrect";

      if (timedOut) {
        status = "timeout";
      } else if (answer !== null && Number(answer) === question.correctAnswer) {
        status = "correct";
      }

      const newResult: QuestionResult = {
        question,
        userAnswer: answer,
        status,
      };

      const updatedResults = [...prev.results];
      updatedResults[prev.currentIndex] = newResult;

      return {
        ...prev,
        results: updatedResults,
      };
    });
  };

  const nextQuestion = () => {
    setState((prev) => {
      if (!prev) return prev;

      if (prev.currentIndex === prev.questions.length - 1) {
        return { ...prev, phase: QUIZ_PHASE.FINISHED };
      }

      return {
        ...prev,
        currentIndex: prev.currentIndex + 1,
      };
    });
  };

  return {
    state,
    submitAnswer,
    nextQuestion,
  };
};
