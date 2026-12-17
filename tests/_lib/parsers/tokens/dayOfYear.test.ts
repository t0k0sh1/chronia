import { describe, it, expect } from "vitest";
import {
  parseDayOfYear,
  resolveDayOfYear,
} from "../../../../src/_lib/parsers/tokens/dayOfYear";
import { DateComponents } from "../../../../src/types";

describe("parseDayOfYear", () => {
  const createDateComponents = (): DateComponents => ({
    year: 2024,
    month: 0,
    day: 1,
    hours: 0,
    minutes: 0,
    seconds: 0,
    milliseconds: 0,
    isPM: false,
    hours12: null,
    _dayParsed: false,
  });

  describe("valid inputs", () => {
    it.each([
      ["1", 0, "D", 1, 1],
      ["15", 0, "D", 15, 2],
      ["365", 0, "D", 365, 3],
      ["15x", 0, "D", 15, 2],
      ["15", 0, "DD", 15, 2],
      ["032", 0, "DDD", 32, 3],
      ["366", 0, "DDD", 366, 3],
      ["1234", 0, "DDD", 123, 3],
      ["0001", 0, "DDDD", 1, 4],
      ["abc100def", 3, "DDD", 100, 6],
    ])(
      "parses %s at %i with token %s as day %i",
      (input, position, token, expectedDayOfYear, expectedPosition) => {
        const dateComponents = createDateComponents();

        const result = parseDayOfYear(
          input,
          position,
          token,
          undefined,
          dateComponents,
        );

        expect(result).toEqual({ position: expectedPosition });
        expect(dateComponents.dayOfYear).toBe(expectedDayOfYear);
      },
    );
  });

  describe("invalid inputs", () => {
    it.each([
      ["0", "D"],
      ["367", "D"],
      ["999", "D"],
      ["abc", "D"],
      ["", "D"],
      ["1", "DD"],
      ["a1", "DD"],
      ["123", "DD"],
      ["1", "DDD"],
      ["12", "DDD"],
      ["a12", "DDD"],
    ])("returns null for %s with token %s", (input, token) => {
      const dateComponents = createDateComponents();

      expect(
        parseDayOfYear(input, 0, token, undefined, dateComponents),
      ).toBeNull();
      expect(dateComponents.dayOfYear).toBeUndefined();
    });
  });
});

describe("resolveDayOfYear", () => {
  it.each([
    [2024, 1, 0, 1],
    [2024, 31, 0, 31],
    [2024, 32, 1, 1],
    [2024, 60, 1, 29],
    [2023, 60, 2, 1],
    [2000, 60, 1, 29],
    [1900, 60, 2, 1],
    [2024, 91, 2, 31],
    [2024, 99, 3, 8],
    [2024, 100, 3, 9],
    [2024, 121, 3, 30],
    [2024, 123, 4, 2],
    [2024, 305, 9, 31],
    [2024, 365, 11, 30],
    [2024, 366, 11, 31],
    [2023, 365, 11, 31],
  ])(
    "resolves day %i of %i to month %i day %i",
    (year, dayOfYear, month, day) => {
      expect(resolveDayOfYear(year, dayOfYear)).toEqual({ month, day });
    },
  );

  it.each([2023, 1900])(
    "returns null for day 366 of non-leap year %i",
    (year) => {
      expect(resolveDayOfYear(year, 366)).toBeNull();
    },
  );
});
