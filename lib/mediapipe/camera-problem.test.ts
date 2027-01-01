import assert from "node:assert/strict";
import { test } from "node:test";
import { cameraProblem } from "./camera-problem.ts";

test("names what went wrong, so the screen can say how to fix it", () => {
  const of = (name: string) => cameraProblem(new DOMException("", name));
  assert.equal(of("NotAllowedError"), "denied");
  assert.equal(of("NotFoundError"), "missing");
  assert.equal(of("OverconstrainedError"), "missing");
  assert.equal(of("NotReadableError"), "busy");
  assert.equal(of("NotSupportedError"), "unsupported");
  assert.equal(cameraProblem(new TypeError("Failed to fetch")), "failed");
  assert.equal(cameraProblem("?"), "failed");
});
