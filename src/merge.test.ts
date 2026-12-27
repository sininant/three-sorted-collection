import assert from "node:assert/strict";
import { test } from "node:test";
import { merge } from "./merge.ts";

test("merges three collections in ascending order", () => {
  const result = merge([1, 6, 9], [2, 4, 8], [10, 7, 3]);
  assert.deepEqual(result, [1, 2, 3, 4, 6, 7, 8, 9, 10]);
});

test("handles duplicate values", () => {
    const result = merge([1,2],[2,3],[4,3]);
    assert.deepEqual(result, [1,2,2,3,3,4]);
});

test("handles empty values", () => {
    const result = merge([],[],[5]);
    assert.deepEqual(result,[5]);
});

test("the input collection doesn't changed", () => {
    let first = [1,2,3];
    let second = [2,3,4];
    let third = [5,4,3];
    merge(first,second,third);
    assert.deepEqual(first,[1,2,3]);
    assert.deepEqual(second,[2,3,4]);
    assert.deepEqual(third,[5,4,3]);
});