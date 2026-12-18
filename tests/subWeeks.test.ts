import { describe, it, expect } from "vitest";
import { subWeeks } from "../src";

describe("subWeeks", () => {
  it.each([
    [1, new Date(2024, 11, 25, 10, 30)],
    [0, new Date(2025, 0, 1, 10, 30)],
    [-1, new Date(2025, 0, 8, 10, 30)],
  ])("subtracts %i weeks", (amount, expected) => {
    expect(subWeeks(new Date(2025, 0, 1, 10, 30), amount)).toEqual(expected);
  });

  it.each([
    [1.9, new Date(2024, 11, 25)],
    [-1.9, new Date(2025, 0, 8)],
  ])("truncates a fractional amount %d to whole weeks", (amount, expected) => {
    expect(subWeeks(new Date(2025, 0, 1), amount)).toEqual(expected);
  });

  it.each([
    [new Date(NaN), 1],
    ["not-a-date", 1],
    [new Date(2025, 0, 1), NaN],
    [new Date(2025, 0, 1), Infinity],
    [new Date(2025, 0, 1), -Infinity],
  ])("returns Invalid Date for %s and %s", (date, amount) => {
    expect(subWeeks(date, amount).getTime()).toBeNaN();
  });
});
