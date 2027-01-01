import assert from "node:assert/strict";
import { test } from "node:test";
import { CHALLENGE, LEVELS } from "./levels.ts";

for (const level of Object.values(LEVELS)) {
  test(`level ${level.number} spells with every letter it teaches and none it has not`, () => {
    const used = new Set<string>(level.words.join(""));
    assert.deepEqual(level.newLetters.filter((l) => !used.has(l)), []);
    assert.deepEqual([...used].filter((l) => !(level.pool as string[]).includes(l)), []);
  });
}

test("the challenge asks for all 24 letters", () => {
  assert.equal(new Set(CHALLENGE.words.join("")).size, CHALLENGE.pool.length);
});
