import { afterAll, beforeAll, describe, it, expect, vi } from "vitest";
import { format } from "../../../../src/format";

describe("format", () => {
  describe("happy path", () => {
    it("should format day of year with 'D' token (no padding)", () => {
      // Arrange
      const date = new Date(2025, 0, 15); // Jan 15 = day 15

      // Act
      const result = format(date, "D");

      // Assert
      expect(result).toBe("15");
    });

    it("should format day of year with 'DD' token (zero-padded to 2 digits)", () => {
      // Arrange
      const date = new Date(2025, 0, 15);

      // Act
      const result = format(date, "DD");

      // Assert
      expect(result).toBe("15");
    });

    it("should format day of year with 'DDD' token (zero-padded to 3 digits)", () => {
      // Arrange
      const date = new Date(2025, 0, 15);

      // Act
      const result = format(date, "DDD");

      // Assert
      expect(result).toBe("015");
    });

    it("should format mid-year day correctly", () => {
      // Arrange
      const date = new Date(2025, 6, 1); // July 1

      // Act
      const result = format(date, "D");

      // Assert
      expect(result).toBe("182");
    });
  });

  describe("edge cases", () => {
    it("should handle first day of year (Jan 1)", () => {
      // Arrange
      const date = new Date(2025, 0, 1);

      // Act
      const resultD = format(date, "D");
      const resultDD = format(date, "DD");
      const resultDDD = format(date, "DDD");

      // Assert
      expect(resultD).toBe("1");
      expect(resultDD).toBe("01");
      expect(resultDDD).toBe("001");
    });

    it("should handle last day of non-leap year (Dec 31)", () => {
      // Arrange
      const date = new Date(2025, 11, 31);

      // Act
      const resultD = format(date, "D");
      const resultDDD = format(date, "DDD");

      // Assert
      expect(resultD).toBe("365");
      expect(resultDDD).toBe("365");
    });

    it("should handle leap year February 29th", () => {
      // Arrange
      const date = new Date(2024, 1, 29); // Feb 29, 2024 (leap year)

      // Act
      const result = format(date, "D");

      // Assert
      expect(result).toBe("60");
    });

    it("should handle last day of leap year (Dec 31)", () => {
      // Arrange
      const date = new Date(2024, 11, 31);

      // Act
      const result = format(date, "D");

      // Assert
      expect(result).toBe("366");
    });

    it("should use default format for unknown token", () => {
      // Arrange
      const date = new Date(2025, 0, 15);

      // Act
      const result = format(date, "DDDD");

      // Assert
      expect(result).toBe("15");
    });
  });
});

describe("format in a time zone with DST", () => {
  beforeAll(() => {
    vi.stubEnv("TZ", "America/Los_Angeles");
  });

  afterAll(() => {
    vi.unstubAllEnvs();
  });

  it.each([
    [2024, 6, 1, 0, 0, "183"],
    [2024, 6, 1, 0, 59, "183"],
    [2024, 6, 1, 23, 59, "183"],
    [2024, 2, 10, 0, 0, "070"],
    [2024, 2, 10, 3, 0, "070"],
    [2024, 10, 3, 23, 59, "308"],
    [2024, 11, 31, 23, 59, "366"],
  ])(
    "formats %i-%i-%i %i:%i as %s",
    (year, month, day, hours, minutes, expected) => {
      const date = new Date(year, month, day, hours, minutes);
      expect(format(date, "DDD")).toBe(expected);
    },
  );
});
