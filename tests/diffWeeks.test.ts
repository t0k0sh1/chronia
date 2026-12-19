import { afterAll, beforeAll, describe, it, expect, vi } from "vitest";
import { diffWeeks } from "../src";
import type { WeekStartsOn } from "../src";

describe("diffWeeks", () => {
  it("counts week boundaries crossed, not elapsed 7-day periods", () => {
    expect(diffWeeks(new Date(2024, 5, 23), new Date(2024, 5, 22))).toBe(1);
    expect(diffWeeks(new Date(2024, 5, 22), new Date(2024, 5, 16))).toBe(0);
    expect(
      diffWeeks(new Date(2024, 5, 29, 23, 59), new Date(2024, 5, 16)),
    ).toBe(1);
  });

  it("returns a negative value when dateLeft is earlier", () => {
    expect(diffWeeks(new Date(2024, 5, 16), new Date(2024, 6, 1))).toBe(-2);
  });

  it.each([
    [0, 1],
    [1, 0],
  ] as [WeekStartsOn, number][])(
    "uses weekStartsOn %i",
    (weekStartsOn, expected) => {
      expect(
        diffWeeks(new Date(2024, 5, 23), new Date(2024, 5, 22), {
          weekStartsOn,
        }),
      ).toBe(expected);
    },
  );

  it("counts across year boundaries", () => {
    expect(diffWeeks(new Date(2025, 0, 5), new Date(2024, 11, 28))).toBe(2);
    expect(diffWeeks(new Date(2025, 11, 31), new Date(2025, 0, 1))).toBe(52);
  });

  it("counts across years 0-99", () => {
    const left = new Date(2000, 0, 1);
    left.setFullYear(100, 0, 1);
    const right = new Date(2000, 0, 1);
    right.setFullYear(99, 11, 24);
    expect(diffWeeks(left, right)).toBe(1);
  });

  it("accepts timestamps and ISO 8601 strings", () => {
    expect(
      diffWeeks(new Date(2024, 5, 23).getTime(), "2024-06-22T12:00:00"),
    ).toBe(1);
  });

  it.each([
    [new Date(NaN), new Date(2024, 5, 16)],
    [new Date(2024, 5, 16), NaN],
    ["not-a-date", new Date(2024, 5, 16)],
  ])("returns NaN for invalid dates %s and %s", (left, right) => {
    expect(diffWeeks(left, right)).toBeNaN();
  });

  it.each([[7], [-1], [1.5], [NaN], ["1"], [null]])(
    "returns NaN for invalid weekStartsOn %s",
    (weekStartsOn) => {
      expect(
        diffWeeks(new Date(2024, 5, 23), new Date(2024, 5, 16), {
          weekStartsOn: weekStartsOn as WeekStartsOn,
        }),
      ).toBeNaN();
    },
  );
});

describe("diffWeeks in a time zone with DST", () => {
  beforeAll(() => {
    vi.stubEnv("TZ", "America/Los_Angeles");
  });

  afterAll(() => {
    vi.unstubAllEnvs();
  });

  it("counts whole weeks across DST transitions", () => {
    expect(diffWeeks(new Date(2024, 2, 10, 0, 30), new Date(2024, 2, 9))).toBe(
      1,
    );
    expect(diffWeeks(new Date(2024, 10, 3), new Date(2024, 9, 27))).toBe(1);
    expect(diffWeeks(new Date(2024, 11, 29), new Date(2024, 0, 7))).toBe(51);
  });
});
