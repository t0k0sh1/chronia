import { describe, it, expect } from "vitest";
import { isLeapYear } from "../src";

function atYear(year: number): Date {
  const date = new Date(2000, 5, 15);
  date.setFullYear(year, 5, 15);
  return date;
}

describe("isLeapYear", () => {
  it.each([
    [2024, true],
    [2023, false],
    [2000, true],
    [1900, false],
    [2100, false],
    [2400, true],
  ])("returns whether %i is a leap year", (year, expected) => {
    expect(isLeapYear(new Date(year, 5, 15))).toBe(expected);
  });

  it.each([
    [0, true],
    [4, true],
    [1, false],
    [100, false],
    [-1, false],
    [-4, true],
  ])("returns whether year %i is a leap year", (year, expected) => {
    expect(isLeapYear(atYear(year))).toBe(expected);
  });

  it("uses the local year of the date", () => {
    expect(isLeapYear(new Date(2024, 11, 31, 23, 59, 59, 999))).toBe(true);
    expect(isLeapYear(new Date(2025, 0, 1, 0, 0, 0, 0))).toBe(false);
  });

  it("treats a number as a timestamp, not a year", () => {
    expect(isLeapYear(new Date(2024, 5, 15).getTime())).toBe(true);
    expect(isLeapYear(2024)).toBe(false);
  });

  it("accepts an ISO 8601 string", () => {
    expect(isLeapYear("2024-06-15T12:00:00")).toBe(true);
  });

  it.each([[new Date(NaN)], [NaN], [Infinity], [-Infinity], ["not-a-date"]])(
    "returns false for invalid input %s",
    (input) => {
      expect(isLeapYear(input)).toBe(false);
    },
  );
});
