/** The 24 letters signed with a still hand. J and Z are drawn in the air. */
export type LetterCode =
  | "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I"
  | "K" | "L" | "M" | "N" | "O" | "P" | "Q" | "R" | "S"
  | "T" | "U" | "V" | "W" | "X" | "Y";

/** Which level introduces each letter, in alphabetical order. */
const LEVEL: Record<LetterCode, 1 | 2 | 3 | 4> = {
  A: 1, B: 1, C: 1, D: 2, E: 1, F: 2, G: 3, H: 3, I: 2,
  K: 2, L: 1, M: 3, N: 3, O: 1, P: 4, Q: 4, R: 2, S: 2,
  T: 2, U: 1, V: 1, W: 1, X: 3, Y: 1,
};

export const LETTERS = (Object.keys(LEVEL) as LetterCode[]).map((code) => ({
  code,
  level: LEVEL[code],
}));

export const isLetter = (value: string): value is LetterCode => value in LEVEL;

export const practiceHref = (code: LetterCode) => `/practice/${code.toLowerCase()}`;
