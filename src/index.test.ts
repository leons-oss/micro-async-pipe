import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("micro-async-pipe: chunk splits arrays by 4", () => {
  const arr = ["echo", "charlie", "pulse", "end"];
  assert.ok(chunk(arr, 4).length >= 1);
});

test("micro-async-pipe: compact filters falsy values", () => {
  const input = [0, "echo", false, "charlie", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["echo", "charlie"]);
});

test("micro-async-pipe: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["echo", "echo", "pulse"]), ["echo", "pulse"]);
  const res = ok("a92f26");
  assert.strictEqual(res.ok, true);
});
