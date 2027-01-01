import type { LetterCode } from "./letters";

/** Where someone is in a list of words, and which letters they passed on. */
export interface Spelling {
  word: number;
  letter: number;
  skipped: LetterCode[];
}

type Words = readonly string[];

export const START: Spelling = { word: 0, letter: 0, skipped: [] };

export const isFinished = (s: Spelling, words: Words) => s.word >= words.length;

/** Every letter of the current word is behind us. */
export const isSpelled = (s: Spelling, words: Words) =>
  !isFinished(s, words) && s.letter >= words[s.word].length;

/** On to the next letter, or from a spelled word to the next word. */
export function step(s: Spelling, words: Words, matched: boolean): Spelling {
  if (isFinished(s, words)) return s;
  if (isSpelled(s, words)) return { ...s, word: s.word + 1, letter: 0 };
  return {
    ...s,
    letter: s.letter + 1,
    skipped: matched ? s.skipped : [...s.skipped, words[s.word][s.letter] as LetterCode],
  };
}

/** Share of letters signed rather than skipped, in whole percent. */
export function accuracy(s: Spelling, words: Words): number {
  const total = words.join("").length;
  return Math.round(((total - s.skipped.length) / total) * 100);
}
