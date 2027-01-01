import { LETTERS, type LetterCode } from "./letters.ts";

/** Stored as the letters themselves ("ACE"), so it stays readable and mergeable. */
export function parseLetters(stored: string | null): LetterCode[] {
  return LETTERS.map((l) => l.code).filter((code) => stored?.includes(code));
}

export const withLetter = (stored: string | null, code: LetterCode): string =>
  parseLetters(`${stored ?? ""}${code}`).join("");

export type Round = 1 | 2 | 3 | 4 | "challenge";
export type Best = Partial<Record<Round, number>>;

/** Best result per level, in whole percent. Anything unreadable counts as none. */
export function parseBest(stored: string | null): Best {
  try {
    const value: unknown = JSON.parse(stored ?? "{}");
    if (typeof value !== "object" || value === null) return {};
    return Object.fromEntries(
      Object.entries(value).filter(([, pct]) => typeof pct === "number" && pct >= 0 && pct <= 100),
    );
  } catch {
    return {};
  }
}

export function withBest(stored: string | null, round: Round, pct: number): string {
  const best = parseBest(stored);
  return JSON.stringify({ ...best, [round]: Math.max(pct, best[round] ?? 0) });
}
