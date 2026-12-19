import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import { diffHours } from "../src/diffHours";

describe("diffHours", () => {
  it("calculates difference in complete hours", () => {
    const date1 = new Date(2024, 5, 15, 14, 59, 59); // June 15, 2024 14:59:59
    const date2 = new Date(2024, 5, 15, 12, 0, 0); // June 15, 2024 12:00:00
    expect(diffHours(date1, date2)).toBe(2);
  });

  it("returns 0 for same hour", () => {
    const date1 = new Date(2024, 5, 15, 14, 0, 0); // June 15, 2024 14:00:00
    const date2 = new Date(2024, 5, 15, 14, 59, 59); // June 15, 2024 14:59:59
    expect(diffHours(date1, date2)).toBe(0);
  });

  it("ignores minutes, seconds, and milliseconds", () => {
    const date1 = new Date(2024, 5, 15, 14, 59, 59, 999); // June 15, 2024 14:59:59.999
    const date2 = new Date(2024, 5, 15, 14, 0, 0, 0); // June 15, 2024 14:00:00.000
    expect(diffHours(date1, date2)).toBe(0);
  });

  it("handles day boundaries", () => {
    const date1 = new Date(2024, 5, 16, 2, 0); // June 16, 2024 02:00
    const date2 = new Date(2024, 5, 15, 23, 0); // June 15, 2024 23:00
    expect(diffHours(date1, date2)).toBe(3);
  });

  it("returns negative value when dateLeft is before dateRight", () => {
    const date1 = new Date(2024, 5, 15, 10, 30); // June 15, 2024 10:30
    const date2 = new Date(2024, 5, 15, 14, 30); // June 15, 2024 14:30
    expect(diffHours(date1, date2)).toBe(-4);
  });

  it("handles 24-hour differences correctly", () => {
    const testCases = [
      {
        date1: new Date(2024, 5, 15, 0, 30),
        date2: new Date(2024, 5, 15, 23, 30),
        expected: -23,
      },
      {
        date1: new Date(2024, 5, 16, 0, 0),
        date2: new Date(2024, 5, 15, 0, 0),
        expected: 24,
      },
      {
        date1: new Date(2024, 5, 15, 12, 0),
        date2: new Date(2024, 5, 15, 6, 0),
        expected: 6,
      },
    ];

    testCases.forEach(({ date1, date2, expected }) => {
      expect(diffHours(date1, date2)).toBe(expected);
    });
  });

  it("works across all hours of the day", () => {
    for (let hour = 0; hour < 24; hour++) {
      const date1 = new Date(2024, 5, 15, hour, 30);
      const date2 = new Date(2024, 5, 15, 0, 30);
      expect(diffHours(date1, date2)).toBe(hour);
    }
  });

  it("handles month boundaries", () => {
    const date1 = new Date(2024, 6, 1, 1, 0); // July 1, 2024 01:00
    const date2 = new Date(2024, 5, 30, 22, 0); // June 30, 2024 22:00
    expect(diffHours(date1, date2)).toBe(3);
  });

  it("handles year boundaries", () => {
    const date1 = new Date(2024, 0, 1, 2, 0); // January 1, 2024 02:00
    const date2 = new Date(2023, 11, 31, 20, 0); // December 31, 2023 20:00
    expect(diffHours(date1, date2)).toBe(6);
  });

  it("calculates large hour differences", () => {
    const date1 = new Date(2024, 5, 20, 14, 0); // June 20, 2024 14:00
    const date2 = new Date(2024, 5, 15, 14, 0); // June 15, 2024 14:00
    expect(diffHours(date1, date2)).toBe(120); // 5 days * 24 hours
  });

  it("handles edge cases within hours", () => {
    // Test that minute/second differences within the same hour don't affect result
    const startOfHour = new Date(2024, 5, 15, 14, 0, 0);
    const midHour = new Date(2024, 5, 15, 14, 30, 0);
    const endOfHour = new Date(2024, 5, 15, 14, 59, 59);

    expect(diffHours(midHour, startOfHour)).toBe(0);
    expect(diffHours(endOfHour, startOfHour)).toBe(0);
    expect(diffHours(endOfHour, midHour)).toBe(0);
  });

  describe("invalid inputs", () => {
    it("returns NaN when the first date is invalid", () => {
      const invalidDate = new Date("invalid");
      const validDate = new Date(2024, 5, 15, 14, 30);
      expect(diffHours(invalidDate, validDate)).toBe(NaN);
    });

    it("returns NaN when the second date is invalid", () => {
      const validDate = new Date(2024, 5, 15, 14, 30);
      const invalidDate = new Date("invalid");
      expect(diffHours(validDate, invalidDate)).toBe(NaN);
    });

    it("returns NaN when both dates are invalid", () => {
      const invalidDate1 = new Date("invalid");
      const invalidDate2 = new Date("also invalid");
      expect(diffHours(invalidDate1, invalidDate2)).toBe(NaN);
    });

    it("returns NaN when dateLeft is NaN", () => {
      const validDate = new Date(2024, 5, 15, 14, 30);
      expect(diffHours(NaN, validDate)).toBe(NaN);
    });

    it("returns NaN when dateRight is NaN", () => {
      const validDate = new Date(2024, 5, 15, 14, 30);
      expect(diffHours(validDate, NaN)).toBe(NaN);
    });

    it("returns NaN when both dates are NaN", () => {
      expect(diffHours(NaN, NaN)).toBe(NaN);
    });

    it("returns NaN when dateLeft is Infinity", () => {
      const validDate = new Date(2024, 5, 15, 14, 30);
      expect(diffHours(Infinity, validDate)).toBe(NaN);
    });

    it("returns NaN when dateRight is Infinity", () => {
      const validDate = new Date(2024, 5, 15, 14, 30);
      expect(diffHours(validDate, Infinity)).toBe(NaN);
    });

    it("returns NaN when dateLeft is -Infinity", () => {
      const validDate = new Date(2024, 5, 15, 14, 30);
      expect(diffHours(-Infinity, validDate)).toBe(NaN);
    });

    it("returns NaN when dateRight is -Infinity", () => {
      const validDate = new Date(2024, 5, 15, 14, 30);
      expect(diffHours(validDate, -Infinity)).toBe(NaN);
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

describe("diffHours - years 0-99", () => {
  it("counts hours across years 0-99", () => {
    expect(diffHours(atYear(100, 0, 1), atYear(99, 11, 31, 23))).toBe(1);
  });
});

describe("diffHours around a DST transition", () => {
  beforeAll(() => {
    vi.stubEnv("TZ", "America/New_York");
  });

  afterAll(() => {
    vi.unstubAllEnvs();
  });

  it("counts the hour between the two occurrences of a repeated hour", () => {
    expect(
      diffHours(
        new Date("2024-11-03T06:30:00Z"),
        new Date("2024-11-03T05:30:00Z"),
      ),
    ).toBe(1);
  });
});

describe("diffHours around a 30-minute DST transition", () => {
  beforeAll(() => {
    vi.stubEnv("TZ", "Australia/Lord_Howe");
  });

  afterAll(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("counts the repeated half hour as one hour in either order", () => {
    const repeatedHalfHour = new Date("2024-04-06T15:15:00Z");
    const nextHour = new Date("2024-04-06T15:45:00Z");
    expect(diffHours(nextHour, repeatedHalfHour)).toBe(1);
    expect(diffHours(repeatedHalfHour, nextHour)).toBe(-1);
  });

  it("counts the extra repeated half hour across a whole year", () => {
    const start = new Date("2024-01-01T00:00:00Z");
    const end = new Date("2025-01-01T00:00:00Z");
    expect(diffHours(end, start)).toBe(366 * 24 + 1);
    vi.stubGlobal("Temporal", undefined);
    expect(diffHours(end, start)).toBe(366 * 24 + 1);
    vi.unstubAllGlobals();
  });

  it("counts the same hours with a Temporal that has no getTimeZoneTransition", () => {
    vi.stubGlobal("Temporal", {
      Now: { timeZone: () => "Australia/Lord_Howe" },
      ZonedDateTime: { prototype: {} },
    });
    expect(
      diffHours(
        new Date("2025-01-01T00:00:00Z"),
        new Date("2024-01-01T00:00:00Z"),
      ),
    ).toBe(366 * 24 + 1);
    vi.unstubAllGlobals();
  });
});

describe("diffHours around a DST transition at 45 minutes past the hour", () => {
  beforeAll(() => {
    vi.stubEnv("TZ", "Pacific/Chatham");
  });

  afterAll(() => {
    vi.unstubAllEnvs();
  });

  it("counts the 15-minute local hour after the clocks spring forward", () => {
    const shortHour = new Date("2024-09-28T14:05:00Z");
    const nextHour = new Date("2024-09-28T14:15:30Z");
    expect(diffHours(nextHour, shortHour)).toBe(1);
    expect(diffHours(shortHour, nextHour)).toBe(-1);
  });

  it("counts three local hour starts within two elapsed hours", () => {
    expect(
      diffHours(
        new Date("2024-09-28T15:15:00Z"),
        new Date("2024-09-28T13:15:00Z"),
      ),
    ).toBe(3);
  });
});
