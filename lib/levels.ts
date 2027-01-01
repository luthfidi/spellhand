import { LETTERS, type LetterCode } from "./letters.ts";

export type LevelNumber = 1 | 2 | 3 | 4;

export interface LevelDef {
  number: LevelNumber;
  /** Cumulative letter pool: every letter playable at this level (inclusive of prior levels). */
  pool: LetterCode[];
  /** Letters NEWLY introduced in this level. */
  newLetters: LetterCode[];
  /** Curated word list. Every letter in every word is in the pool. */
  words: string[];
}

function poolUpTo(level: LevelNumber): LetterCode[] {
  return LETTERS.filter((l) => l.level <= level).map((l) => l.code);
}
function lettersFor(level: LevelNumber): LetterCode[] {
  return LETTERS.filter((l) => l.level === level).map((l) => l.code);
}

export const LEVELS: Record<LevelNumber, LevelDef> = {
  1: {
    number: 1,
    pool: poolUpTo(1),
    newLetters: lettersFor(1),
    words: ["ACE", "YOU", "COW", "OWL", "CAVE", "CLUB"],
  },
  2: {
    number: 2,
    pool: poolUpTo(2),
    newLetters: lettersFor(2),
    words: ["DICE", "FACE", "KITE", "FAST", "RIDE", "STAR"],
  },
  3: {
    number: 3,
    pool: poolUpTo(3),
    newLetters: lettersFor(3),
    words: ["GAME", "MAN", "MIX", "HUG", "NICE", "THINK"],
  },
  4: {
    number: 4,
    pool: poolUpTo(4),
    newLetters: lettersFor(4),
    words: ["POP", "CUP", "MAP", "QUARK", "QUIET", "HAPPY"],
  },
};

export const LEVEL_NUMBERS: LevelNumber[] = [1, 2, 3, 4];

export function levelFromParam(raw: string): LevelDef | null {
  const n = Number(raw);
  if (n === 1 || n === 2 || n === 3 || n === 4) return LEVELS[n];
  return null;
}

/** The exam: all 24 letters from memory, no reference picture. */
export const CHALLENGE = {
  /** Share of letters that must be signed, not skipped, to earn the certificate. */
  passPct: 80,
  pool: LETTERS.map((l) => l.code),
  words: [
    "ALPHABET",
    "QUICKLY",
    "NIGHT",
    "WOLF",
    "MAX",
    "RUSH",
    "SPEND",
    "DREAM",
    "WAVE",
    "FACT",
  ],
} as const;
