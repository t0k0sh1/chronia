import { describe, it, expect } from "vitest";
import { isSameWeek } from "../src";
import type { WeekStartsOn } from "../src";

describe("isSameWeek", () => {
  it("returns true for dates in the same week (Sunday start by default)", () => {
    expect(
      isSameWeek(new Date(2024, 5, 16), new Date(2024, 5, 22, 23, 59, 59, 999)),
    ).toBe(true);
  });

  it("returns false across a week boundary", () => {
    expect(isSameWeek(new Date(2024, 5, 22), new Date(2024, 5, 23))).toBe(
      false,
    );
  });

  it("returns false for the same weekday in another year", () => {
    expect(isSameWeek(new Date(2024, 5, 19), new Date(2023, 5, 21))).toBe(
      false,
    );
  });

  it.each([
    [0, false],
    [1, true],
  ] as [WeekStartsOn, boolean][])(
    "uses weekStartsOn %i",
    (weekStartsOn, expected) => {
      expect(
        isSameWeek(new Date(2024, 5, 22), new Date(2024, 5, 23), {
          weekStartsOn,
        }),
      ).toBe(expected);
    },
  );

  it("handles a week spanning two years", () => {
    expect(isSameWeek(new Date(2024, 11, 31), new Date(2025, 0, 4))).toBe(true);
  });

  it.each([
    [new Date(NaN), new Date(2024, 5, 16)],
    [new Date(2024, 5, 16), NaN],
  ])("returns false for invalid dates %s and %s", (left, right) => {
    expect(isSameWeek(left, right)).toBe(false);
  });

  it.each([[7], [null]])(
    "returns false for an invalid weekStartsOn %s",
    (weekStartsOn) => {
      expect(
        isSameWeek(new Date(2024, 5, 16), new Date(2024, 5, 16), {
          weekStartsOn: weekStartsOn as WeekStartsOn,
        }),
      ).toBe(false);
    },
  );
});
