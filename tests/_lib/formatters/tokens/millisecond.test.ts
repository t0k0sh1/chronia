import { describe, it, expect } from "vitest";
import { format } from "../../../../src/format";

describe("format", () => {
  describe("happy path", () => {
    it("should format millisecond with 'S' token (tenths)", () => {
      // Arrange
      const date = new Date(2025, 0, 1, 0, 0, 0, 789);

      // Act
      const result = format(date, "S");

      // Assert
      expect(result).toBe("7");
    });

    it("should format millisecond with 'SS' token (hundredths)", () => {
      // Arrange
      const date = new Date(2025, 0, 1, 0, 0, 0, 789);

      // Act
      const result = format(date, "SS");

      // Assert
      expect(result).toBe("78");
    });

    it("should format millisecond with 'SSS' token (thousandths)", () => {
      // Arrange
      const date = new Date(2025, 0, 1, 0, 0, 0, 789);

      // Act
      const result = format(date, "SSS");

      // Assert
      expect(result).toBe("789");
    });

    it("should format small millisecond value with padding", () => {
      // Arrange
      const date = new Date(2025, 0, 1, 0, 0, 0, 45);

      // Act
      const resultS = format(date, "S");
      const resultSS = format(date, "SS");
      const resultSSS = format(date, "SSS");

      // Assert
      expect(resultS).toBe("0"); // Math.floor(45/100) = 0
      expect(resultSS).toBe("04"); // Math.floor(45/10) = 4, padded to 2 digits
      expect(resultSSS).toBe("045"); // 45 padded to 3 digits
    });
  });

  describe("edge cases", () => {
    it("should handle zero milliseconds", () => {
      // Arrange
      const date = new Date(2025, 0, 1, 0, 0, 0, 0);

      // Act
      const resultS = format(date, "S");
      const resultSS = format(date, "SS");
      const resultSSS = format(date, "SSS");

      // Assert
      expect(resultS).toBe("0");
      expect(resultSS).toBe("00");
      expect(resultSSS).toBe("000");
    });

    it("should handle single-digit milliseconds", () => {
      // Arrange
      const date = new Date(2025, 0, 1, 0, 0, 0, 7);

      // Act
      const resultS = format(date, "S");
      const resultSS = format(date, "SS");
      const resultSSS = format(date, "SSS");

      // Assert
      expect(resultS).toBe("0"); // Math.floor(7/100) = 0
      expect(resultSS).toBe("00"); // Math.floor(7/10) = 0, padded
      expect(resultSSS).toBe("007");
    });

    it("should handle maximum milliseconds (999)", () => {
      // Arrange
      const date = new Date(2025, 0, 1, 0, 0, 0, 999);

      // Act
      const resultS = format(date, "S");
      const resultSS = format(date, "SS");
      const resultSSS = format(date, "SSS");

      // Assert
      expect(resultS).toBe("9"); // Math.floor(999/100) = 9
      expect(resultSS).toBe("99"); // Math.floor(999/10) = 99
      expect(resultSSS).toBe("999");
    });
  });

  describe("unknown token handling", () => {
    it("should handle unknown token by defaulting to 'S' behavior", () => {
      // Arrange
      const date = new Date(2025, 0, 1, 0, 0, 0, 789);

      // Act
      const result = format(date, "SSSS");

      // Assert
      expect(result).toBe("7"); // Math.floor(789/100) = 7 (same as 'S' token)
    });
  });
});
