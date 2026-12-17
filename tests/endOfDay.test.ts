import { describe, it, expect } from "vitest";
import { endOfDay } from "../src/endOfDay";

describe("endOfDay", () => {
  describe("happy path", () => {
    it("should return end of day (23:59:59.999) for the same date", () => {
      // Arrange
      const date = new Date(2024, 5, 15, 14, 30, 45, 123);

      // Act
      const result = endOfDay(date);

      // Assert
      expect(result.getTime()).toBe(
        new Date(2024, 5, 15, 23, 59, 59, 999).getTime(),
      );
    });

    it("should handle noon time", () => {
      // Arrange
      const date = new Date(2024, 5, 15, 12, 0, 0, 0);

      // Act
      const result = endOfDay(date);

      // Assert
      expect(result.getTime()).toBe(
        new Date(2024, 5, 15, 23, 59, 59, 999).getTime(),
      );
    });

    it("should handle evening time", () => {
      // Arrange
      const date = new Date(2024, 5, 15, 18, 45, 30, 500);

      // Act
      const result = endOfDay(date);

      // Assert
      expect(result.getTime()).toBe(
        new Date(2024, 5, 15, 23, 59, 59, 999).getTime(),
      );
    });
  });

  describe("edge cases", () => {
    it("should handle end of day - no change", () => {
      // Arrange
      const date = new Date(2024, 5, 15, 23, 59, 59, 999);

      // Act
      const result = endOfDay(date);

      // Assert
      expect(result.getTime()).toBe(date.getTime());
    });

    it("should handle midnight (start of day)", () => {
      // Arrange
      const date = new Date(2024, 5, 15, 0, 0, 0, 0);

      // Act
      const result = endOfDay(date);

      // Assert
      expect(result.getTime()).toBe(
        new Date(2024, 5, 15, 23, 59, 59, 999).getTime(),
      );
    });

    it("should handle first day of year (January 1st)", () => {
      // Arrange
      const date = new Date(2024, 0, 1, 12, 0, 0, 0);

      // Act
      const result = endOfDay(date);

      // Assert
      expect(result.getTime()).toBe(
        new Date(2024, 0, 1, 23, 59, 59, 999).getTime(),
      );
    });

    it("should handle last day of year (December 31st)", () => {
      // Arrange
      const date = new Date(2024, 11, 31, 14, 30, 0, 0);

      // Act
      const result = endOfDay(date);

      // Assert
      expect(result.getTime()).toBe(
        new Date(2024, 11, 31, 23, 59, 59, 999).getTime(),
      );
    });

    it("should handle leap year February 29th", () => {
      // Arrange
      const date = new Date(2024, 1, 29, 14, 30, 45, 123);

      // Act
      const result = endOfDay(date);

      // Assert
      expect(result.getTime()).toBe(
        new Date(2024, 1, 29, 23, 59, 59, 999).getTime(),
      );
    });

    it("should not modify original Date object", () => {
      // Arrange
      const originalDate = new Date(2024, 5, 15, 14, 30, 45, 123);
      const originalTime = originalDate.getTime();

      // Act
      endOfDay(originalDate);

      // Assert
      expect(originalDate.getTime()).toBe(originalTime);
    });

    it("should return new Date object, not reference to input", () => {
      // Arrange
      const originalDate = new Date(2024, 5, 15, 14, 30, 45, 123);

      // Act
      const result = endOfDay(originalDate);

      // Assert
      expect(result).not.toBe(originalDate);
      expect(result).toBeInstanceOf(Date);
    });

    it("should handle DST transition dates correctly", () => {
      // Arrange - US DST "fall back" transition (first Sunday in November 2024)
      // November 3, 2024 at 2:00 AM clocks moved back to 1:00 AM
      const dstTransitionDate = new Date(2024, 10, 3, 14, 30, 45, 123);

      // Act
      const result = endOfDay(dstTransitionDate);

      // Assert - Should return end of day (23:59:59.999) in local time
      expect(result.getFullYear()).toBe(2024);
      expect(result.getMonth()).toBe(10); // November
      expect(result.getDate()).toBe(3);
      expect(result.getHours()).toBe(23);
      expect(result.getMinutes()).toBe(59);
      expect(result.getSeconds()).toBe(59);
      expect(result.getMilliseconds()).toBe(999);
    });
  });

  describe("invalid inputs", () => {
    it("should return Invalid Date when Date is invalid", () => {
      // Arrange
      const invalidDate = new Date("invalid");

      // Act
      const result = endOfDay(invalidDate);

      // Assert
      expect(Number.isNaN(result.getTime())).toBe(true);
    });

    it("should return Invalid Date when input is NaN", () => {
      // Act
      const result = endOfDay(NaN as any);

      // Assert
      expect(Number.isNaN(result.getTime())).toBe(true);
    });

    it("should return Invalid Date when input is Infinity", () => {
      // Arrange & Act
      const resultPositive = endOfDay(Infinity as any);
      const resultNegative = endOfDay(-Infinity as any);

      // Assert
      expect(Number.isNaN(resultPositive.getTime())).toBe(true);
      expect(Number.isNaN(resultNegative.getTime())).toBe(true);
    });
  });
});

function atYear(
  year: number,
  month: number,
  day: number,
  hours = 0,
  minutes = 0,
  seconds = 0,
  ms = 0,
): Date {
  const date = new Date(2000, month, day, hours, minutes, seconds, ms);
  date.setFullYear(year, month, day);
  return date;
}

describe("endOfDay - years 0-99", () => {
  it("keeps years 0-99", () => {
    expect(endOfDay(atYear(50, 5, 15, 10, 20, 30, 400))).toEqual(
      atYear(50, 5, 15, 23, 59, 59, 999),
    );
  });
});
