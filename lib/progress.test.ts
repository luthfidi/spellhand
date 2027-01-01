import assert from "node:assert/strict";
import { test } from "node:test";
import { parseBest, parseLetters, withBest, withLetter } from "./progress.ts";

test("collects each matched letter once, in order", () => {
  assert.equal(withLetter(withLetter(withLetter(null, "C"), "A"), "C"), "AC");
  assert.deepEqual(parseLetters("A?Z!C"), ["A", "C"]);
});

test("keeps the best result of a level", () => {
  const first = withBest(null, 1, 90);
  assert.deepEqual(parseBest(withBest(first, 1, 40)), { 1: 90 });
  assert.deepEqual(parseBest(withBest(first, "challenge", 85)), { 1: 90, challenge: 85 });
});

test("survives storage that someone or something else wrote", () => {
  for (const junk of ["", "null", "[", "7", '{"1":"x","2":900}']) assert.deepEqual(parseBest(junk), {});
});
