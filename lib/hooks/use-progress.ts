"use client";

import { parseBest, parseLetters, withBest, withLetter, type Round } from "@/lib/progress";
import type { LetterCode } from "@/lib/letters";
import { useStored } from "./use-stored";

/** What this device remembers: the letters matched so far and the best result per level. */
export function useProgress() {
  const [letters, setLetters] = useStored("spellhand:letters");
  const [best, setBest] = useStored("spellhand:best");
  return {
    letters: parseLetters(letters),
    best: parseBest(best),
    learn: (code: LetterCode) => setLetters((stored) => withLetter(stored, code)),
    finish: (round: Round, pct: number) => setBest((stored) => withBest(stored, round, pct)),
  };
}
