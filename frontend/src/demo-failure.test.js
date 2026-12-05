import { test, expect } from "vitest";

// Intentional failure, isolated from the release branch.
test("exam demonstration: reject an invalid release", () => {
  expect(1).toBe(2);
});
