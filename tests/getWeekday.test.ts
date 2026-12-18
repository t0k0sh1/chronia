import { describe, it, expect } from "vitest";
import { getWeekday } from "../src";

describe("getWeekday", () => {
  it.each([
    [16, 0],
    [17, 1],
    [18, 2],
    [19, 3],
    [20, 4],
    [21, 5],
    [22, 6],
  ])("returns the weekday of 2024-06-%i as %i", (day, expected) => {
    expect(getWeekday(new Date(2024, 5, day))).toBe(expected);
  });

  it("uses the local date", () => {
    expect(getWeekday(new Date(2024, 5, 22, 23, 59, 59, 999))).toBe(6);
    expect(getWeekday(new Date(2024, 5, 23, 0, 0, 0, 0))).toBe(0);
  });

  it("handles years 0-99", () => {
    const date = new Date(2000, 0, 1);
    date.setFullYear(1, 0, 1);
    expect(getWeekday(date)).toBe(1);
  });

  it("accepts a timestamp", () => {
    expect(getWeekday(new Date(2024, 0, 1).getTime())).toBe(1);
  });

  it("accepts an ISO 8601 string", () => {
    expect(getWeekday("2024-01-01T12:00:00")).toBe(1);
  });

  it.each([[new Date(NaN)], [NaN], [Infinity], [-Infinity], ["not-a-date"]])(
    "returns NaN for invalid input %s",
    (input) => {
      expect(getWeekday(input)).toBeNaN();
    },
  );
});
