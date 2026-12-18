import { afterAll, beforeAll, describe, it, expect, vi } from "vitest";
import { addWeeks } from "../src";

describe("addWeeks", () => {
  it.each([
    [1, new Date(2025, 0, 8, 10, 30)],
    [0, new Date(2025, 0, 1, 10, 30)],
    [-1, new Date(2024, 11, 25, 10, 30)],
    [9, new Date(2025, 2, 5, 10, 30)],
    [52, new Date(2025, 11, 31, 10, 30)],
  ])("adds %i weeks", (amount, expected) => {
    expect(addWeeks(new Date(2025, 0, 1, 10, 30), amount)).toEqual(expected);
  });

  it.each([
    [1.9, new Date(2025, 0, 8)],
    [-1.9, new Date(2024, 11, 25)],
  ])("truncates a fractional amount %d to whole weeks", (amount, expected) => {
    expect(addWeeks(new Date(2025, 0, 1), amount)).toEqual(expected);
  });

  it("keeps years 0-99", () => {
    const date = new Date(2000, 0, 1);
    date.setFullYear(50, 11, 29);
    const expected = new Date(2000, 0, 1);
    expected.setFullYear(51, 0, 5);
    expect(addWeeks(date, 1)).toEqual(expected);
  });

  it("accepts a timestamp and an ISO 8601 string", () => {
    expect(addWeeks(new Date(2025, 0, 1).getTime(), 1)).toEqual(
      new Date(2025, 0, 8),
    );
    expect(addWeeks("2025-01-01T00:00:00", 1)).toEqual(new Date(2025, 0, 8));
  });

  it("does not mutate the input", () => {
    const date = new Date(2025, 0, 1);
    addWeeks(date, 1);
    expect(date).toEqual(new Date(2025, 0, 1));
  });

  it.each([
    [new Date(NaN), 1],
    ["not-a-date", 1],
    [new Date(2025, 0, 1), NaN],
    [new Date(2025, 0, 1), Infinity],
    [new Date(2025, 0, 1), -Infinity],
  ])("returns Invalid Date for %s and %s", (date, amount) => {
    expect(addWeeks(date, amount).getTime()).toBeNaN();
  });
});

describe("addWeeks in a time zone with DST", () => {
  beforeAll(() => {
    vi.stubEnv("TZ", "America/Los_Angeles");
  });

  afterAll(() => {
    vi.unstubAllEnvs();
  });

  it("keeps the local time across a DST transition", () => {
    expect(addWeeks(new Date(2024, 2, 5, 12, 0), 1)).toEqual(
      new Date(2024, 2, 12, 12, 0),
    );
    expect(addWeeks(new Date(2024, 10, 1, 12, 0), 1)).toEqual(
      new Date(2024, 10, 8, 12, 0),
    );
  });
});
