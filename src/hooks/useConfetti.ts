"use client";

import type { ConfettiPiece } from "@/types";
import { ANIMATION_DURATIONS, CONFETTI_COLORS } from "@/utils/constants";
import { useCallback, useState } from "react";

export interface UseConfettiReturn {
  confetti: ConfettiPiece[];
  triggerConfetti: () => void;
  clearConfetti: () => void;
}

export const useConfetti = (): UseConfettiReturn => {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  const triggerConfetti = useCallback((): void => {
    const newConfetti: ConfettiPiece[] = [];

    for (let i = 0; i < 50; i++) {
      newConfetti.push({
        id: Math.random(),
        left: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 3 + Math.random() * 2,
        color:
          CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      });
    }

    setConfetti(newConfetti);
    setTimeout(() => setConfetti([]), ANIMATION_DURATIONS.CONFETTI);
  }, []);

  const clearConfetti = useCallback((): void => {
    setConfetti([]);
  }, []);

  return {
    confetti,
    triggerConfetti,
    clearConfetti,
  };
};
