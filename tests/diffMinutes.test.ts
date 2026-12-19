import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import { diffMinutes } from "../src/diffMinutes";

describe("diffMinutes", () => {
  it("calculates difference in complete minutes", () => {
    const date1 = new Date(2024, 5, 15, 14, 30, 59); // June 15, 2024 14:30:59
    const date2 = new Date(2024, 5, 15, 14, 28, 0); // June 15, 2024 14:28:00
    expect(diffMinutes(date1, date2)).toBe(2);
  });

  it("returns 0 for same minute", () => {
    const date1 = new Date(2024, 5, 15, 14, 30, 0); // June 15, 2024 14:30:00
    const date2 = new Date(2024, 5, 15, 14, 30, 59); // June 15, 2024 14:30:59
    expect(diffMinutes(date1, date2)).toBe(0);
  });

  it("ignores seconds and milliseconds", () => {
    const date1 = new Date(2024, 5, 15, 14, 30, 59, 999); // June 15, 2024 14:30:59.999
    const date2 = new Date(2024, 5, 15, 14, 30, 0, 0); // June 15, 2024 14:30:00.000
    expect(diffMinutes(date1, date2)).toBe(0);
  });

  it("handles hour boundaries", () => {
    const date1 = new Date(2024, 5, 15, 15, 0); // June 15, 2024 15:00
    const date2 = new Date(2024, 5, 15, 14, 45); // June 15, 2024 14:45
    expect(diffMinutes(date1, date2)).toBe(15);
  });

  it("returns negative value when dateLeft is before dateRight", () => {
    const date1 = new Date(2024, 5, 15, 14, 25); // June 15, 2024 14:25
    const date2 = new Date(2024, 5, 15, 14, 30); // June 15, 2024 14:30
    expect(diffMinutes(date1, date2)).toBe(-5);
  });

  it("handles 60-minute differences correctly", () => {
    const testCases = [
      {
        date1: new Date(2024, 5, 15, 14, 0),
        date2: new Date(2024, 5, 15, 13, 0),
        expected: 60,
      },
      {
        date1: new Date(2024, 5, 15, 14, 30),
        date2: new Date(2024, 5, 15, 14, 0),
        expected: 30,
      },
      {
        date1: new Date(2024, 5, 15, 15, 15),
        date2: new Date(2024, 5, 15, 14, 45),
        expected: 30,
      },
    ];

    testCases.forEach(({ date1, date2, expected }) => {
      expect(diffMinutes(date1, date2)).toBe(expected);
    });
  });

  it("works across all minutes of an hour", () => {
    for (let minute = 0; minute < 60; minute++) {
      const date1 = new Date(2024, 5, 15, 14, minute, 30);
      const date2 = new Date(2024, 5, 15, 14, 0, 30);
      expect(diffMinutes(date1, date2)).toBe(minute);
    }
  });

  it("handles day boundaries", () => {
    const date1 = new Date(2024, 5, 16, 0, 30); // June 16, 2024 00:30
    const date2 = new Date(2024, 5, 15, 23, 45); // June 15, 2024 23:45
    expect(diffMinutes(date1, date2)).toBe(45);
  });

  it("handles month boundaries", () => {
    const date1 = new Date(2024, 6, 1, 0, 15); // July 1, 2024 00:15
    const date2 = new Date(2024, 5, 30, 23, 50); // June 30, 2024 23:50
    expect(diffMinutes(date1, date2)).toBe(25);
  });

  it("handles year boundaries", () => {
    const date1 = new Date(2024, 0, 1, 0, 10); // January 1, 2024 00:10
    const date2 = new Date(2023, 11, 31, 23, 50); // December 31, 2023 23:50
    expect(diffMinutes(date1, date2)).toBe(20);
  });

  it("calculates large minute differences", () => {
    const date1 = new Date(2024, 5, 15, 16, 0); // June 15, 2024 16:00
    const date2 = new Date(2024, 5, 15, 14, 0); // June 15, 2024 14:00
    expect(diffMinutes(date1, date2)).toBe(120); // 2 hours * 60 minutes
  });

  it("handles edge cases within minutes", () => {
    // Test that second/millisecond differences within the same minute don't affect result
    const startOfMinute = new Date(2024, 5, 15, 14, 30, 0, 0);
    const midMinute = new Date(2024, 5, 15, 14, 30, 30, 0);
    const endOfMinute = new Date(2024, 5, 15, 14, 30, 59, 999);

    expect(diffMinutes(midMinute, startOfMinute)).toBe(0);
    expect(diffMinutes(endOfMinute, startOfMinute)).toBe(0);
    expect(diffMinutes(endOfMinute, midMinute)).toBe(0);
  });

  describe("invalid inputs", () => {
    it("returns NaN when the first date is invalid", () => {
      const invalidDate = new Date("invalid");
      const validDate = new Date(2024, 5, 15, 14, 30);
      expect(diffMinutes(invalidDate, validDate)).toBe(NaN);
    });

    it("returns NaN when the second date is invalid", () => {
      const validDate = new Date(2024, 5, 15, 14, 30);
      const invalidDate = new Date("invalid");
      expect(diffMinutes(validDate, invalidDate)).toBe(NaN);
    });

    it("returns NaN when both dates are invalid", () => {
      const invalidDate1 = new Date("invalid");
      const invalidDate2 = new Date("also invalid");
      expect(diffMinutes(invalidDate1, invalidDate2)).toBe(NaN);
    });

    it("returns NaN when dateLeft is NaN", () => {
      const validDate = new Date(2024, 5, 15, 14, 30);
      expect(diffMinutes(NaN, validDate)).toBe(NaN);
    });

    it("returns NaN when dateRight is NaN", () => {
      const validDate = new Date(2024, 5, 15, 14, 30);
      expect(diffMinutes(validDate, NaN)).toBe(NaN);
    });

    it("returns NaN when both dates are NaN", () => {
      expect(diffMinutes(NaN, NaN)).toBe(NaN);
    });

    it("returns NaN when dateLeft is Infinity", () => {
      const validDate = new Date(2024, 5, 15, 14, 30);
      expect(diffMinutes(Infinity, validDate)).toBe(NaN);
    });

    it("returns NaN when dateRight is Infinity", () => {
      const validDate = new Date(2024, 5, 15, 14, 30);
      expect(diffMinutes(validDate, Infinity)).toBe(NaN);
    });

    it("returns NaN when dateLeft is -Infinity", () => {
      const validDate = new Date(2024, 5, 15, 14, 30);
      expect(diffMinutes(-Infinity, validDate)).toBe(NaN);
    });

    it("returns NaN when dateRight is -Infinity", () => {
      const validDate = new Date(2024, 5, 15, 14, 30);
      expect(diffMinutes(validDate, -Infinity)).toBe(NaN);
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

describe("diffMinutes - years 0-99", () => {
  it("counts minutes across years 0-99", () => {
    expect(diffMinutes(atYear(100, 0, 1), atYear(99, 11, 31, 23, 59))).toBe(1);
  });
});

describe("diffMinutes around a local mean time change of seconds", () => {
  const offsetChange = new Date("1879-12-31T14:11:20Z").getTime();

  beforeAll(() => {
    vi.stubEnv("TZ", "Pacific/Port_Moresby");
  });

  afterAll(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("counts the 8-second local minute after the clocks fall back", () => {
    const shortMinute = new Date(offsetChange + 2_000);
    const nextMinute = new Date(offsetChange + 10_000);
    expect(diffMinutes(nextMinute, shortMinute)).toBe(1);
    expect(diffMinutes(shortMinute, nextMinute)).toBe(-1);
  });

  it("counts the extra short minute across a whole year", () => {
    const start = new Date(1879, 5, 1);
    const end = new Date(1880, 5, 1);
    expect(diffMinutes(end, start)).toBe(366 * 24 * 60 + 1);
    vi.stubGlobal("Temporal", undefined);
    expect(diffMinutes(end, start)).toBe(366 * 24 * 60 + 1);
    vi.unstubAllGlobals();
  });
});
