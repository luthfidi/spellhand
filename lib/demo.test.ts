import assert from "node:assert/strict";
import { test } from "node:test";
import { DEMO_SETTLED_MS, DEMO_WORD, demoHand } from "./demo.ts";
import type { LetterCode } from "./letters.ts";
import { checkLetter } from "./recognition/rules.ts";

const passes = (index: number, ms: number) =>
  checkLetter(DEMO_WORD[index] as LetterCode, demoHand(index, ms), 1).every((c) => c.ok);

test("the homepage demo starts wrong and ends right, by the real rules", () => {
  for (let i = 0; i < DEMO_WORD.length; i++) {
    assert.ok(!passes(i, 0), `${DEMO_WORD[i]} starts wrong`);
    assert.ok(passes(i, DEMO_SETTLED_MS), `${DEMO_WORD[i]} ends right`);
  }
});
