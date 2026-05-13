import test from "node:test";
import assert from "node:assert/strict";
import { normalizeTask, completeTask } from "../src/domain.js";

test("normalizes valid task", () => {
  const result = normalizeTask({ title: "Prepare demo", tags: ["api", "judge"] });
  assert.equal(result.ok, true);
  assert.deepEqual(result.task.tags, ["api", "judge"]);
});

test("rejects weak title", () => {
  assert.equal(normalizeTask({ title: "x" }).ok, false);
});

test("completes task immutably", () => {
  assert.equal(completeTask({ title: "Prepare demo", done: false }).task.done, true);
});
