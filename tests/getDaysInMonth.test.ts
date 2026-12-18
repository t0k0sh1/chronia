import { describe, it, expect } from "vitest";
import { getDaysInMonth } from "../src";

function atYear(year: number, month: number, day: number): Date {
  const date = new Date(2000, month, day);
  date.setFullYear(year, month, day);
  return date;
}

describe("getDaysInMonth", () => {
  it.each([
    [0, 31],
    [1, 28],
    [2, 31],
    [3, 30],
    [4, 31],
    [5, 30],
    [6, 31],
    [7, 31],
    [8, 30],
    [9, 31],
    [10, 30],
    [11, 31],
  ])("returns the days of month index %i in 2023", (month, expected) => {
    expect(getDaysInMonth(new Date(2023, month, 15))).toBe(expected);
  });

  it.each([
    [2024, 29],
    [2000, 29],
    [1900, 28],
    [2100, 28],
  ])("returns the days of February %i", (year, expected) => {
    expect(getDaysInMonth(new Date(year, 1, 1))).toBe(expected);
  });

  it.each([
    [0, 29],
    [4, 29],
    [1, 28],
    [100, 28],
    [-4, 29],
  ])("returns the days of February in year %i", (year, expected) => {
    expect(getDaysInMonth(atYear(year, 1, 10))).toBe(expected);
  });

  it("uses the local month of the date", () => {
    expect(getDaysInMonth(new Date(2024, 1, 29, 23, 59, 59, 999))).toBe(29);
    expect(getDaysInMonth(new Date(2024, 2, 1, 0, 0, 0, 0))).toBe(31);
  });

  it("accepts a timestamp", () => {
    expect(getDaysInMonth(new Date(2024, 1, 10).getTime())).toBe(29);
  });

  it("accepts an ISO 8601 string", () => {
    expect(getDaysInMonth("2024-02-10T12:00:00")).toBe(29);
  });

  it.each([[new Date(NaN)], [NaN], [Infinity], [-Infinity], ["not-a-date"]])(
    "returns NaN for invalid input %s",
    (input) => {
      expect(getDaysInMonth(input)).toBeNaN();
    },
  );
});
