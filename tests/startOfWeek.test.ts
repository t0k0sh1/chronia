import { afterAll, beforeAll, describe, it, expect, vi } from "vitest";
import { startOfWeek } from "../src";
import type { WeekStartsOn } from "../src";

describe("startOfWeek", () => {
  it("defaults to weeks starting on Sunday", () => {
    expect(startOfWeek(new Date(2024, 5, 19, 14, 30))).toEqual(
      new Date(2024, 5, 16),
    );
    expect(startOfWeek(new Date(2024, 5, 19), {})).toEqual(
      new Date(2024, 5, 16),
    );
  });

  it.each([
    [0, new Date(2024, 5, 16)],
    [1, new Date(2024, 5, 17)],
    [2, new Date(2024, 5, 18)],
    [3, new Date(2024, 5, 19)],
    [4, new Date(2024, 5, 13)],
    [5, new Date(2024, 5, 14)],
    [6, new Date(2024, 5, 15)],
  ] as [WeekStartsOn, Date][])(
    "returns the start of the week for weekStartsOn %i",
    (weekStartsOn, expected) => {
      expect(
        startOfWeek(new Date(2024, 5, 19, 14, 30, 45, 123), { weekStartsOn }),
      ).toEqual(expected);
    },
  );

  it("returns the same day at midnight when the date is the first day", () => {
    expect(startOfWeek(new Date(2024, 5, 16, 23, 59, 59, 999))).toEqual(
      new Date(2024, 5, 16),
    );
  });

  it("crosses month and year boundaries", () => {
    expect(startOfWeek(new Date(2025, 0, 1))).toEqual(new Date(2024, 11, 29));
  });

  it("keeps years 0-99", () => {
    const date = new Date(2000, 0, 1);
    date.setFullYear(50, 5, 15);
    const expected = new Date(2000, 0, 1);
    expected.setFullYear(50, 5, 12);
    expect(startOfWeek(date)).toEqual(expected);
  });

  it("accepts a timestamp and an ISO 8601 string", () => {
    expect(startOfWeek(new Date(2024, 5, 19).getTime())).toEqual(
      new Date(2024, 5, 16),
    );
    expect(startOfWeek("2024-06-19T12:00:00")).toEqual(new Date(2024, 5, 16));
  });

  it("does not mutate the input", () => {
    const date = new Date(2024, 5, 19, 14, 30);
    startOfWeek(date);
    expect(date).toEqual(new Date(2024, 5, 19, 14, 30));
  });

  it.each([[new Date(NaN)], [NaN], [Infinity], ["not-a-date"]])(
    "returns Invalid Date for invalid date %s",
    (date) => {
      expect(startOfWeek(date).getTime()).toBeNaN();
    },
  );

  it.each([[7], [-1], [1.5], [NaN], ["1"], [null]])(
    "returns Invalid Date for invalid weekStartsOn %s",
    (weekStartsOn) => {
      expect(
        startOfWeek(new Date(2024, 5, 19), {
          weekStartsOn: weekStartsOn as WeekStartsOn,
        }).getTime(),
      ).toBeNaN();
    },
  );
});

describe("startOfWeek in a time zone with DST", () => {
  beforeAll(() => {
    vi.stubEnv("TZ", "America/Los_Angeles");
  });

  afterAll(() => {
    vi.unstubAllEnvs();
  });

  it("returns local midnight of the first day across a DST transition", () => {
    expect(startOfWeek(new Date(2024, 2, 13, 12))).toEqual(
      new Date(2024, 2, 10),
    );
    expect(startOfWeek(new Date(2024, 10, 6, 12))).toEqual(
      new Date(2024, 10, 3),
    );
  });
});

describe("startOfWeek in a time zone where DST starts at midnight", () => {
  beforeAll(() => {
    vi.stubEnv("TZ", "America/Santiago");
  });

  afterAll(() => {
    vi.unstubAllEnvs();
  });

  it("returns midnight of the first day when the input day has no midnight", () => {
    // DST started at 00:00 on 2024-09-08, so that day begins at 01:00
    expect(startOfWeek(new Date(2024, 8, 8, 12), { weekStartsOn: 1 })).toEqual(
      new Date(2024, 8, 2),
    );
  });

  it("returns the first moment of a first day that has no midnight", () => {
    const result = startOfWeek(new Date(2024, 8, 10, 12));
    expect(result.getDate()).toBe(8);
    expect(result.getHours()).toBe(1);
  });
});
