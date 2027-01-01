import type { LetterCode } from "../letters.ts";
import { readPose, type Finger, type Landmark, type Part, type Pose } from "./pose.ts";

/**
 * One function per letter. Each splits the handshape into small yes/no checks,
 * and every check names the fingers it is about and what to do when it fails.
 * That is what lets the app point at the finger that is wrong.
 *
 * The numbers come from measuring real hands, see rules.test.ts.
 */
export interface Check {
  ok: boolean;
  /** Fingers drawn grey while this check fails. */
  parts: readonly Part[];
  /** Key under `hints` in the message files. */
  hint: Hint;
}

export type Hint =
  | `${"straighten" | "fold" | "bend" | "open"}_${Finger}`
  | ThumbHint
  | "point_up"
  | "point_sideways"
  | "point_down"
  | "together"
  | "apart"
  | "spread_three"
  | "cross"
  | "tips_to_thumb"
  | "tips_off_thumb";

type ThumbHint =
  | "thumb_beside"
  | "thumb_across_palm"
  | "thumb_opposite"
  | "thumb_to_middle"
  | "thumb_under_tips"
  | "thumb_to_index"
  | "thumb_along_index"
  | "thumb_in"
  | "thumb_between"
  | "thumb_out"
  | "thumb_under_three"
  | "thumb_under_two"
  | "thumb_over_front"
  | "thumb_poke";

const FINGERS = ["index", "middle", "ring", "pinky"] as const;

const check = (ok: boolean, hint: Hint, ...parts: Part[]): Check => ({ ok, hint, parts });

const straight = (p: Pose, f: Finger) =>
  check(p.curl(f) < 40 && p.reach(f) > 1.3, `straighten_${f}`, f);

const folded = (p: Pose, f: Finger, limit = 1.35) => check(p.reach(f) < limit, `fold_${f}`, f);

/** Neither straight nor folded away; the hint depends on which side it misses. */
const curved = (p: Pose, f: Finger, minReach: number, bent = p.curl(f) > 24) =>
  check(bent && p.reach(f) > minReach, bent ? `open_${f}` : `bend_${f}`, f);

const thumb = (ok: boolean, hint: ThumbHint, ...more: Part[]) => check(ok, hint, "thumb", ...more);

const SPREAD = 0.36;

export const RULES: Record<LetterCode, (p: Pose) => Check[]> = {
  // A fist with the thumb resting against the side of the index finger.
  A: (p) => [
    folded(p, "index", 1.1),
    folded(p, "middle", 1.1),
    folded(p, "ring", 1.1),
    folded(p, "pinky", 1.1),
    thumb(p.thumbTo("ring", "middle") > 0.56 && p.thumbTo("index", "middle") < 0.6, "thumb_beside"),
  ],
  // Four fingers up, thumb folded over the palm.
  B: (p) => [
    straight(p, "index"),
    straight(p, "middle"),
    straight(p, "ring"),
    straight(p, "pinky"),
    thumb(p.thumbTo("middle", "knuckle") < 0.75, "thumb_across_palm"),
  ],
  // Fingers and thumb curve towards each other without touching.
  C: (p) => {
    // Seen from the front a curved finger looks almost straight, so the four
    // fingers are judged together.
    const bent = FINGERS.reduce((sum, f) => sum + p.curl(f), 0) / 4 > 22;
    return [
      ...FINGERS.map((f) => curved(p, f, 1.3, bent)),
      thumb(p.thumbTo("middle", "knuckle") > 0.5, "thumb_opposite"),
      check(p.gap("thumb", "index") > 0.44, "tips_off_thumb", "thumb", "index"),
    ];
  },
  // Index up; the other fingertips come down to meet the thumb.
  D: (p) => [
    straight(p, "index"),
    folded(p, "middle", 1.6),
    folded(p, "ring", 1.6),
    folded(p, "pinky", 1.7),
    thumb(p.gap("thumb", "middle") < 0.48, "thumb_to_middle"),
    check(p.indexAim > 35, "point_up", "index"),
  ],
  // Fingertips fold down onto the thumb.
  E: (p) => [
    folded(p, "index", 1.3),
    folded(p, "middle", 1.25),
    folded(p, "ring", 1.25),
    folded(p, "pinky", 1.3),
    thumb(p.gap("thumb", "middle") < 0.45 && p.thumbTo("middle", "middle") > 0.44, "thumb_under_tips"),
  ],
  // Thumb and index make a ring; three fingers stand up.
  F: (p) => [
    check(p.gap("thumb", "index") < 0.42, "thumb_to_index", "thumb", "index"),
    straight(p, "middle"),
    straight(p, "ring"),
    straight(p, "pinky"),
  ],
  // Index points sideways with the thumb alongside.
  G: (p) => [
    straight(p, "index"),
    folded(p, "middle", 1.45),
    folded(p, "ring", 1.45),
    folded(p, "pinky", 1.45),
    thumb(p.thumbTo("index", "middle") < 0.85, "thumb_along_index"),
    check(p.indexAim < 50 && p.indexAim > -12, "point_sideways", "index"),
  ],
  // Index and middle point sideways, side by side.
  H: (p) => [
    straight(p, "index"),
    straight(p, "middle"),
    folded(p, "ring", 1.4),
    folded(p, "pinky", 1.4),
    check(p.gap("index", "middle") < 0.45, "together", "index", "middle"),
    check(p.indexAim < 42, "point_sideways", "index", "middle"),
  ],
  // Only the pinky stands.
  I: (p) => [
    folded(p, "index"),
    folded(p, "middle"),
    folded(p, "ring"),
    straight(p, "pinky"),
    thumb(p.gap("thumb", "middle") < 0.82, "thumb_in"),
  ],
  // Index and middle up and apart, thumb resting between them.
  K: (p) => [
    straight(p, "index"),
    straight(p, "middle"),
    folded(p, "ring"),
    folded(p, "pinky"),
    check(p.gap("index", "middle") > SPREAD, "apart", "index", "middle"),
    thumb(p.thumbTo("index", "middle") < 0.52, "thumb_between"),
    check(p.indexAim > 35, "point_up", "index"),
  ],
  // Index up, thumb out: a right angle.
  L: (p) => [
    straight(p, "index"),
    folded(p, "middle"),
    folded(p, "ring"),
    folded(p, "pinky"),
    thumb(p.gap("thumb", "middle") > 0.65 && p.thumbTo("index", "middle") > 0.7, "thumb_out"),
  ],
  // Three fingers fold over the thumb.
  M: (p) => [
    folded(p, "index"),
    folded(p, "middle"),
    folded(p, "ring"),
    folded(p, "pinky", 1.1),
    thumb(
      p.thumbBend > 140 && p.thumbTo("ring", "middle") < 0.62 && p.thumbTo("index", "middle") > 0.26,
      "thumb_under_three",
    ),
    check(p.reach("middle") - p.reach("ring") < 0.2, "thumb_under_three", "ring"),
  ],
  // Two fingers fold over the thumb; the ring finger folds deeper than they do.
  N: (p) => [
    folded(p, "index", 1.45),
    folded(p, "middle", 1.4),
    folded(p, "ring", 1.1),
    folded(p, "pinky", 1.1),
    thumb(p.thumbBend > 135 && p.thumbTo("ring", "middle") < 0.34 && p.thumbTo("index", "middle") > 0.22, "thumb_under_two"),
    check(p.reach("middle") - p.reach("ring") > 0.14, "thumb_under_two", "middle", "ring"),
  ],
  // Every fingertip curves round to the thumb.
  O: (p) => [
    curved(p, "index", 1.05),
    curved(p, "middle", 1.1),
    curved(p, "ring", 1.05),
    curved(p, "pinky", 1.05),
    check(p.gap("thumb", "index") < 0.44 && p.gap("thumb", "middle") < 0.52, "tips_to_thumb", "thumb", "index", "middle"),
  ],
  // K, turned to point at the floor.
  P: (p) => [
    straight(p, "index"),
    check(p.curl("middle") < 105, "open_middle", "middle"),
    folded(p, "ring", 1.45),
    folded(p, "pinky", 1.45),
    check(p.gap("index", "middle") > 0.5, "apart", "index", "middle"),
    thumb(p.thumbTo("middle", "middle") < 0.66, "thumb_between"),
    check(p.indexAim < 35, "point_down", "index"),
  ],
  // G, turned to point at the floor.
  Q: (p) => [
    straight(p, "index"),
    folded(p, "middle", 1.5),
    folded(p, "ring", 1.45),
    folded(p, "pinky", 1.45),
    thumb(p.thumbTo("index", "middle") < 0.9, "thumb_along_index"),
    check(p.indexAim < -10, "point_down", "index", "thumb"),
  ],
  // Index and middle crossed.
  R: (p) => [
    straight(p, "index"),
    straight(p, "middle"),
    folded(p, "ring"),
    folded(p, "pinky"),
    check(p.uncrossed < 0.1 || p.gap("index", "middle") < 0.13, "cross", "index", "middle"),
    check(p.indexAim > 35, "point_up", "index", "middle"),
  ],
  // A tight fist with the thumb wrapped over the front.
  S: (p) => [
    folded(p, "index", 1.1),
    folded(p, "middle", 1.1),
    folded(p, "ring", 1.05),
    folded(p, "pinky", 1.1),
    thumb(
      p.thumbBend < 156 && p.thumbTo("middle", "middle") < 0.48 && p.thumbTo("ring", "middle") < 0.64,
      "thumb_over_front",
    ),
  ],
  // The thumb pokes up between index and middle.
  T: (p) => [
    folded(p, "index", 1.5),
    folded(p, "middle", 1.1),
    folded(p, "ring", 1.1),
    folded(p, "pinky", 1.1),
    thumb(p.thumbTo("index", "middle") < 0.3 && p.thumbTo("middle", "middle") < 0.34 && p.thumbBend > 145, "thumb_poke"),
  ],
  // Index and middle up, touching.
  U: (p) => [
    straight(p, "index"),
    straight(p, "middle"),
    folded(p, "ring"),
    folded(p, "pinky"),
    check(p.gap("index", "middle") < SPREAD && p.uncrossed > 0.07, "together", "index", "middle"),
    check(p.indexAim > 35, "point_up", "index", "middle"),
  ],
  // Index and middle up, apart.
  V: (p) => [
    straight(p, "index"),
    straight(p, "middle"),
    folded(p, "ring"),
    folded(p, "pinky"),
    check(p.gap("index", "middle") > SPREAD, "apart", "index", "middle"),
    thumb(p.thumbTo("index", "middle") > 0.45, "thumb_in"),
    check(p.indexAim > 35, "point_up", "index", "middle"),
  ],
  // Three fingers up and apart.
  W: (p) => [
    straight(p, "index"),
    straight(p, "middle"),
    straight(p, "ring"),
    folded(p, "pinky", 1.4),
    check((p.gap("index", "middle") + p.gap("middle", "ring")) / 2 > 0.3, "spread_three", "index", "middle", "ring"),
  ],
  // The index finger bends into a hook.
  X: (p) => [
    check(p.curl("index") > 26, "bend_index", "index"),
    check(p.reach("index") > 1.15, "open_index", "index"),
    folded(p, "middle", 1.2),
    folded(p, "ring", 1.2),
    folded(p, "pinky", 1.2),
    thumb(p.thumbTo("index", "middle") > 0.36, "thumb_in"),
    check(p.indexAim > 0, "point_up", "index"),
  ],
  // Thumb and pinky out, the rest folded.
  Y: (p) => [
    folded(p, "index"),
    folded(p, "middle"),
    folded(p, "ring"),
    straight(p, "pinky"),
    thumb(p.gap("thumb", "middle") > 0.82, "thumb_out"),
  ],
};

export const checkLetter = (letter: LetterCode, points: Landmark[], aspect: number): Check[] =>
  RULES[letter](readPose(points, aspect));

/** Share of checks that pass, 0 to 1. */
export const accuracy = (checks: readonly Check[] | null): number =>
  checks ? checks.filter((c) => c.ok).length / checks.length : 0;
