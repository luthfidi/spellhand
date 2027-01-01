import type { Check, Hint } from "./rules.ts";

/** How long a correct shape must be held, and how fast a wrong one loses it. */
const HOLD_MS = 600;
const DECAY_MS = 1600;
/** Shortest time a hint stays up before another may replace it. */
const HINT_MS = 700;
/** The tracker drops single frames; only a longer gap means the hand left. */
const GONE_MS = 500;
/** Longest step a single frame may count for, after a stall or a hidden tab. */
const MAX_STEP_MS = 200;

export interface Coach {
  /** A hand is in view. */
  hand: boolean;
  /** The one thing to fix next. */
  hint: Hint | null;
  /** 0 to 1. At 1 the letter is matched. */
  held: number;
  at: number;
  hintAt: number;
  handAt: number;
}

export const IDLE: Coach = { hand: false, hint: null, held: 0, at: 0, hintAt: 0, handAt: -Infinity };

/** Turns noisy per-frame checks into one calm instruction and a hold timer. */
export function coach(prev: Coach, checks: readonly Check[] | null, now: number): Coach {
  if (!checks) {
    return now - prev.handAt < GONE_MS
      ? { ...prev, at: now }
      : { ...IDLE, at: now, handAt: prev.handAt };
  }

  const step = Math.min(now - prev.at, MAX_STEP_MS);
  const failing = checks.filter((c) => !c.ok);
  const next: Coach = { ...prev, hand: true, at: now, handAt: now };

  if (failing.length === 0) {
    return { ...next, hint: null, held: Math.min(1, prev.held + step / HOLD_MS) };
  }

  next.held = Math.max(0, prev.held - step / DECAY_MS);
  const keep =
    prev.hint !== null &&
    (now - prev.hintAt < HINT_MS || failing.some((c) => c.hint === prev.hint));
  return keep ? next : { ...next, hint: failing[0].hint, hintAt: now };
}
