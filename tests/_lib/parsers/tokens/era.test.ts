import { describe, it, expect } from "vitest";
import { parseEra } from "../../../../src/_lib/parsers/tokens/era";
import { DateComponents, Locale } from "../../../../src/types";

describe("parseEra", () => {
  const EMPTY_MONTHS = [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
  ] as const;
  const EMPTY_WEEKDAYS = ["", "", "", "", "", "", ""] as const;

  const createDateComponents = (): DateComponents => ({
    year: 100,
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

  const mockLocale: Locale = {
    era: {
      narrow: ["B", "A"],
      abbr: ["BC", "AD"],
      wide: ["Before Christ", "Anno Domini"],
    },
    month: {
      narrow: EMPTY_MONTHS,
      abbr: EMPTY_MONTHS,
      wide: EMPTY_MONTHS,
    },
    weekday: {
      narrow: EMPTY_WEEKDAYS,
      abbr: EMPTY_WEEKDAYS,
      wide: EMPTY_WEEKDAYS,
    },
    dayPeriod: {
      narrow: ["", ""],
      abbr: ["", ""],
      wide: ["", ""],
    },
  };

  describe("happy path", () => {
    it("should parse AD (standard uppercase)", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("AD", 0, "G", undefined, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(2);
      expect(dateComponents.isBC).toBeUndefined();
    });

    it("should parse CE (Common Era)", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("CE", 0, "G", undefined, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(2);
      expect(dateComponents.isBC).toBeUndefined();
    });

    it("should parse BC (standard uppercase)", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("BC", 0, "G", undefined, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(2);
      expect(dateComponents.isBC).toBe(true);
    });

    it("should parse BCE (Before Common Era)", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("BCE", 0, "G", undefined, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(3);
      expect(dateComponents.isBC).toBe(true);
    });

    it("should parse localized narrow 'A' for AD", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("A", 0, "G", mockLocale, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(1);
      expect(dateComponents.isBC).toBeUndefined();
    });

    it("should parse localized narrow 'B' for BC", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("B", 0, "G", mockLocale, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(1);
      expect(dateComponents.isBC).toBe(true);
    });

    it("should parse localized abbreviated 'AD'", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("AD", 0, "G", mockLocale, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(2);
      expect(dateComponents.isBC).toBeUndefined();
    });

    it("should parse localized abbreviated 'BC'", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("BC", 0, "G", mockLocale, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(2);
      expect(dateComponents.isBC).toBe(true);
    });

    it("should parse localized wide 'Anno Domini' for AD", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra(
        "Anno Domini",
        0,
        "G",
        mockLocale,
        dateComponents,
      );

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(11);
      expect(dateComponents.isBC).toBeUndefined();
    });

    it("should parse localized wide 'Before Christ' for BC", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra(
        "Before Christ",
        0,
        "G",
        mockLocale,
        dateComponents,
      );

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(13);
      expect(dateComponents.isBC).toBe(true);
    });

    it("should parse at different position in string", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("abcADdef", 3, "G", undefined, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(5);
      expect(dateComponents.isBC).toBeUndefined();
    });
  });

  describe("edge cases", () => {
    it("should parse case-insensitive 'ad' (lowercase)", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("ad", 0, "G", undefined, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(2);
      expect(dateComponents.isBC).toBeUndefined();
    });

    it("should parse case-insensitive 'bc' (lowercase)", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("bc", 0, "G", undefined, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(2);
      expect(dateComponents.isBC).toBe(true);
    });

    it("should parse case-insensitive 'Ad' (mixed case)", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("Ad", 0, "G", undefined, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(2);
      expect(dateComponents.isBC).toBeUndefined();
    });

    it("should parse case-insensitive 'Bc' (mixed case)", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("Bc", 0, "G", undefined, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(2);
      expect(dateComponents.isBC).toBe(true);
    });

    it("should parse single letter 'A' for AD", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("A", 0, "G", undefined, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(1);
      expect(dateComponents.isBC).toBeUndefined();
    });

    it("should parse single letter 'B' for BC", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("B", 0, "G", undefined, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(1);
      expect(dateComponents.isBC).toBe(true);
    });

    it("should prefer longer matches (BC over B)", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act - When both "BC" and "B" could match, should prefer "BC"
      const result = parseEra("BC", 0, "G", undefined, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(2); // Should consume both characters
      expect(dateComponents.isBC).toBe(true);
    });

    it("should prefer longer matches (BCE over BC)", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("BCE", 0, "G", undefined, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(3); // Should consume all three characters
      expect(dateComponents.isBC).toBe(true);
    });

    it("should handle end of string correctly", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("BC", 0, "G", undefined, dateComponents);

      // Assert
      expect(result).not.toBeNull();
      expect(result!.position).toBe(2);
      expect(dateComponents.isBC).toBe(true);
    });

    it("should return null when position is at end of string", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("AD", 2, "G", undefined, dateComponents);

      // Assert
      expect(result).toBeNull(); // No characters left to parse
    });
  });

  describe("invalid inputs", () => {
    it("should return null for unrecognized input 'XD'", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("XD", 0, "G", undefined, dateComponents);

      // Assert
      expect(result).toBeNull();
    });

    it("should return null for numeric input '123'", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("123", 0, "G", undefined, dateComponents);

      // Assert
      expect(result).toBeNull();
    });

    it("should return null for empty string", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("", 0, "G", undefined, dateComponents);

      // Assert
      expect(result).toBeNull();
    });

    it("should return null for invalid letter 'Z'", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("Z", 0, "G", undefined, dateComponents);

      // Assert
      expect(result).toBeNull();
    });

    it("should return null when no match found with localization", () => {
      // Arrange
      const dateComponents = createDateComponents();

      // Act
      const result = parseEra("XYZ", 0, "G", mockLocale, dateComponents);

      // Assert
      expect(result).toBeNull();
    });
  });
});
