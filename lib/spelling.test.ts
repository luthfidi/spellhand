import assert from "node:assert/strict";
import { test } from "node:test";
import { START, accuracy, isFinished, isSpelled, step } from "./spelling.ts";

const words = ["CAB", "BE"];

test("walks every letter, then every word", () => {
  let s = START;
  for (let i = 0; i < 3; i++) s = step(s, words, true);
  assert.ok(isSpelled(s, words));
  s = step(s, words, true);
  assert.deepEqual([s.word, s.letter], [1, 0]);
  for (let i = 0; i < 3; i++) s = step(s, words, true);
  assert.ok(isFinished(s, words));
  assert.equal(accuracy(s, words), 100);
});

test("remembers which letters were skipped", () => {
  let s = step(START, words, false);
  s = step(step(s, words, true), words, false);
  assert.deepEqual(s.skipped, ["C", "B"]);
  assert.equal(accuracy(s, words), 60);
});
