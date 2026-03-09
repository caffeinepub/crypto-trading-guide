import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "crypto_guide_completed_steps";

export function useProgress() {
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const arr = JSON.parse(stored) as number[];
        return new Set(arr);
      }
    } catch {
      // ignore
    }
    return new Set<number>();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...completedSteps]));
    } catch {
      // ignore
    }
  }, [completedSteps]);

  const toggleStep = useCallback((stepId: number) => {
    setCompletedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(stepId)) {
        next.delete(stepId);
      } else {
        next.add(stepId);
      }
      return next;
    });
  }, []);

  const markComplete = useCallback((stepId: number) => {
    setCompletedSteps((prev) => {
      if (prev.has(stepId)) return prev;
      const next = new Set(prev);
      next.add(stepId);
      return next;
    });
  }, []);

  const isCompleted = useCallback(
    (stepId: number) => completedSteps.has(stepId),
    [completedSteps],
  );

  return { completedSteps, toggleStep, markComplete, isCompleted };
}
