import assert from "node:assert/strict";
import { test } from "node:test";
import { coach, IDLE, type Coach } from "./coach.ts";
import type { Check, Hint } from "./rules.ts";

const bad = (...hints: Hint[]): Check[] => hints.map((hint) => ({ ok: false, hint, parts: [] }));
const good: Check[] = [{ ok: true, hint: "apart", parts: [] }];

/** Feed [checks, duration in ms] pairs at 25 frames a second. */
function play(steps: [Check[] | null, number][], from: Coach = IDLE): Coach {
  let now = from.at;
  return steps.reduce((state, [checks, ms]) => {
    for (const end = now + ms; now < end; ) state = coach(state, checks, (now += 40));
    return state;
  }, from);
}

test("locks after the shape is held, not on a lucky frame", () => {
  assert.ok(play([[good, 200]]).held < 1);
  assert.equal(play([[good, 800]]).held, 1);
});

test("one bad frame does not throw the hold away", () => {
  const state = play([[good, 400], [bad("apart"), 40]]);
  assert.ok(state.held > 0.5);
});

test("keeps a hint until it is fixed, even if another check also fails", () => {
  const first = play([[bad("bend_index"), 1000]]);
  const second = play([[bad("fold_ring", "bend_index"), 1000]], first);
  assert.equal(second.hint, "bend_index");
});

test("does not flip between hints faster than they can be read", () => {
  const first = play([[bad("bend_index"), 80]]);
  assert.equal(play([[bad("fold_ring"), 80]], first).hint, "bend_index");
  assert.equal(play([[bad("fold_ring"), 1200]], first).hint, "fold_ring");
});

test("a dropped frame is not a hand leaving", () => {
  const state = play([[good, 400], [null, 80]]);
  assert.ok(state.hand && state.held > 0.5);
  const gone = play([[null, 1000]], state);
  assert.deepEqual([gone.hand, gone.held, gone.hint], [false, 0, null]);
});

test("a long pause between frames does not complete a hold", () => {
  const state = coach(play([[good, 80]]), good, 60_000);
  assert.ok(state.held < 1);
});
