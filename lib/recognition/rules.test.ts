import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { LETTERS, type LetterCode } from "../letters.ts";
import { readPose, type Landmark } from "./pose.ts";
import { RULES } from "./rules.ts";

/**
 * Real hands: MediaPipe landmarks from three public datasets, every n-th
 * sample of the half that was kept aside while the rules were tuned. Each row
 * is [letter, frame aspect, 21 x/y/z triples in thousandths].
 *
 * huggingface.co/datasets: sid220/asl-now-fingerspelling (MIT),
 * EitanG98/asl_letters (Unlicense), ronibandini/AmericanSignLanguage (MIT).
 */
type Row = [LetterCode, number, number[]];

const read = (path: string) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const rows: Row[] = read("./rules.fixture.json");

function points(flat: number[], mirror = false): Landmark[] {
  return Array.from({ length: 21 }, (_, i) => {
    const [x, y, z] = flat.slice(i * 3, i * 3 + 3).map((v) => v / 1000);
    return { x: mirror ? 1 - x : x, y, z };
  });
}

const samples = rows.map(([letter, aspect, flat]) => ({
  letter,
  pose: readPose(points(flat), aspect),
  mirrored: readPose(points(flat, true), aspect),
}));

const accepts = (letter: LetterCode, pose: (typeof samples)[number]["pose"]) =>
  RULES[letter](pose).every((check) => check.ok);

const share = (list: boolean[]) => list.filter(Boolean).length / list.length;

test("accepts at least 85% of correct signs", () => {
  assert.ok(share(samples.map((s) => accepts(s.letter, s.pose))) >= 0.85);
});

// One contributor to the webcam set signed T for M, so M scores lower than it
// should: those rows are rejected, correctly.
const FLOOR: Partial<Record<LetterCode, number>> = { M: 0.4 };

for (const { code } of LETTERS) {
  test(`${code} accepts most correct signs and few others`, () => {
    const own = samples.filter((s) => s.letter === code);
    const other = samples.filter((s) => s.letter !== code);
    assert.ok(share(own.map((s) => accepts(code, s.pose))) >= (FLOOR[code] ?? 0.6), "own");
    assert.ok(share(other.map((s) => accepts(code, s.pose))) <= 0.06, "others");
  });
}

test("a left hand reads the same as a right hand", () => {
  for (const s of samples) {
    assert.deepEqual(RULES[s.letter](s.mirrored), RULES[s.letter](s.pose));
  }
});

test("every hint is written in both languages", () => {
  const used = new Set(
    LETTERS.flatMap(({ code }) => samples.flatMap((s) => RULES[code](s.pose).map((c) => c.hint))),
  );
  for (const locale of ["en", "id"]) {
    const { hints } = read(`../i18n/messages/${locale}.json`);
    assert.deepEqual([...used].filter((key) => !hints?.[key]), [], locale);
  }
});
