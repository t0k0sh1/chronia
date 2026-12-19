import { afterAll, beforeAll, describe, it, expect, vi } from "vitest";
import { endOfWeek } from "../src";
import type { WeekStartsOn } from "../src";

describe("endOfWeek", () => {
  it("defaults to weeks starting on Sunday", () => {
    expect(endOfWeek(new Date(2024, 5, 19, 14, 30))).toEqual(
      new Date(2024, 5, 22, 23, 59, 59, 999),
    );
  });

  it.each([
    [0, new Date(2024, 5, 22, 23, 59, 59, 999)],
    [1, new Date(2024, 5, 23, 23, 59, 59, 999)],
    [3, new Date(2024, 5, 25, 23, 59, 59, 999)],
    [4, new Date(2024, 5, 19, 23, 59, 59, 999)],
    [6, new Date(2024, 5, 21, 23, 59, 59, 999)],
  ] as [WeekStartsOn, Date][])(
    "returns the end of the week for weekStartsOn %i",
    (weekStartsOn, expected) => {
      expect(
        endOfWeek(new Date(2024, 5, 19, 14, 30), { weekStartsOn }),
      ).toEqual(expected);
    },
  );

  it("crosses month and year boundaries", () => {
    expect(endOfWeek(new Date(2024, 11, 30))).toEqual(
      new Date(2025, 0, 4, 23, 59, 59, 999),
    );
  });

  it("keeps years 0-99", () => {
    const date = new Date(2000, 0, 1);
    date.setFullYear(50, 5, 15);
    const expected = new Date(2000, 0, 1);
    expected.setFullYear(50, 5, 18);
    expected.setHours(23, 59, 59, 999);
    expect(endOfWeek(date)).toEqual(expected);
  });

  it("accepts a timestamp and an ISO 8601 string", () => {
    expect(endOfWeek(new Date(2024, 5, 19).getTime())).toEqual(
      new Date(2024, 5, 22, 23, 59, 59, 999),
    );
    expect(endOfWeek("2024-06-19T12:00:00")).toEqual(
      new Date(2024, 5, 22, 23, 59, 59, 999),
    );
  });

  it.each([[new Date(NaN)], [NaN], [Infinity], ["not-a-date"]])(
    "returns Invalid Date for invalid date %s",
    (date) => {
      expect(endOfWeek(date).getTime()).toBeNaN();
    },
  );

  it.each([[7], [-1], [1.5], [NaN], ["1"], [null]])(
    "returns Invalid Date for invalid weekStartsOn %s",
    (weekStartsOn) => {
      expect(
        endOfWeek(new Date(2024, 5, 19), {
          weekStartsOn: weekStartsOn as WeekStartsOn,
        }).getTime(),
      ).toBeNaN();
    },
  );
});

describe("endOfWeek in a time zone with DST", () => {
  beforeAll(() => {
    vi.stubEnv("TZ", "America/Los_Angeles");
  });

  afterAll(() => {
    vi.unstubAllEnvs();
  });

  it("returns the last local moment of the week across a DST transition", () => {
    expect(endOfWeek(new Date(2024, 2, 10, 12))).toEqual(
      new Date(2024, 2, 16, 23, 59, 59, 999),
    );
    expect(endOfWeek(new Date(2024, 10, 3, 12))).toEqual(
      new Date(2024, 10, 9, 23, 59, 59, 999),
    );
  });
});
