import { afterAll, beforeAll, describe, it, expect, vi } from "vitest";
import { createFormatter, format, type Locale } from "../src";
import { ja } from "../src/i18n";

function utc(
  year: number,
  month: number,
  day: number,
  hours = 0,
  minutes = 0,
  seconds = 0,
  ms = 0,
): Date {
  const date = new Date(0);
  date.setUTCFullYear(year, month, day);
  date.setUTCHours(hours, minutes, seconds, ms);
  return date;
}

const pattern = "yyyy-MM-dd HH:mm:ss.SSS EEE DDD";

describe("format with timeZone", () => {
  beforeAll(() => {
    vi.stubEnv("TZ", "Pacific/Kiritimati");
  });

  afterAll(() => {
    vi.unstubAllEnvs();
  });

  it.each([
    ["Asia/Tokyo", "2024-01-15 14:30:45.123 Mon 015"],
    ["America/New_York", "2024-01-15 00:30:45.123 Mon 015"],
    ["America/Los_Angeles", "2024-01-14 21:30:45.123 Sun 014"],
    ["UTC", "2024-01-15 05:30:45.123 Mon 015"],
  ])("writes the wall-clock time in %s", (timeZone, expected) => {
    expect(
      format(utc(2024, 0, 15, 5, 30, 45, 123), pattern, { timeZone }),
    ).toBe(expected);
  });

  it.each([
    [utc(2024, 2, 10, 6, 59, 59), "2024-03-10 01:59:59"],
    [utc(2024, 2, 10, 7, 0, 0), "2024-03-10 03:00:00"],
    [utc(2024, 10, 3, 5, 30), "2024-11-03 01:30:00"],
    [utc(2024, 10, 3, 6, 30), "2024-11-03 01:30:00"],
  ])("follows DST transitions in America/New_York for %s", (date, expected) => {
    expect(
      format(date, "yyyy-MM-dd HH:mm:ss", { timeZone: "America/New_York" }),
    ).toBe(expected);
  });

  it("moves to the next year in the target time zone", () => {
    expect(
      format(utc(2024, 11, 31, 20), "yyyy-MM-dd DDD EEEE", {
        timeZone: "Asia/Tokyo",
      }),
    ).toBe("2025-01-01 001 Wednesday");
  });

  it("writes years 0-99 and BC years", () => {
    expect(
      format(utc(50, 5, 15, 12), "yyyy-MM-dd G", { timeZone: "UTC" }),
    ).toBe("0050-06-15 AD");
    expect(
      format(utc(-99, 0, 1, 12), "yyyy-MM-dd G", { timeZone: "UTC" }),
    ).toBe("0100-01-01 BC");
    expect(
      format(utc(1, 0, 1), "yyyy-MM-dd G", {
        timeZone: "America/Los_Angeles",
      }),
    ).toBe("0001-12-31 BC");
  });

  it("writes 12-hour time with the day period", () => {
    expect(
      format(utc(2024, 0, 15, 5), "h:mm a", { timeZone: "Asia/Tokyo" }),
    ).toBe("2:00 PM");
    expect(
      format(utc(2024, 0, 15, 5), "h:mm a", { timeZone: "America/New_York" }),
    ).toBe("12:00 AM");
  });

  it("combines timeZone with a locale", () => {
    expect(
      format(utc(2024, 0, 15, 5, 30), "yyyy'年'M'月'd'日' EEEE", {
        locale: ja,
        timeZone: "Asia/Tokyo",
      }),
    ).toBe("2024年1月15日 月曜日");
  });

  it("uses the runtime time zone when timeZone is omitted", () => {
    const date = new Date(2024, 0, 15, 14, 30);
    expect(format(date, "yyyy-MM-dd HH:mm", {})).toBe("2024-01-15 14:30");
    expect(format(date, "MMMM", { locale: ja })).toBe("1月");
    expect(format(date, "MMMM", ja)).toBe("1月");
  });

  it.each([["ja"], ["Asia/Tokyo"], [true], [1]])(
    "ignores a non-object third argument %s from JavaScript",
    (value) => {
      const date = new Date(2024, 0, 15, 14, 30);
      const localeOrOptions = value as unknown as Locale;
      expect(format(date, "HH:mm MMMM", localeOrOptions)).toBe("14:30 January");
      expect(createFormatter("HH:mm MMMM", localeOrOptions)(date)).toBe(
        "14:30 January",
      );
    },
  );

  it("treats an empty object as no options", () => {
    const date = new Date(2024, 0, 15, 14, 30);
    expect(format(date, "HH:mm MMMM", {})).toBe("14:30 January");
    expect(createFormatter("HH:mm MMMM", {})(date)).toBe("14:30 January");
  });

  it("reads locale and options keys that are inherited or non-enumerable", () => {
    const date = new Date(Date.UTC(2024, 0, 15, 5, 30));
    const inheritedLocale = Object.create(ja) as Locale;
    expect(format(date, "MMMM", inheritedLocale)).toBe("1月");

    class TokyoOptions {
      get timeZone() {
        return "Asia/Tokyo";
      }
    }
    expect(format(date, "HH:mm", new TokyoOptions())).toBe("14:30");

    const hiddenLocale = Object.defineProperty({}, "month", {
      value: ja.month,
    }) as Locale;
    expect(format(date, "MMMM", hiddenLocale)).toBe("1月");
  });

  it("treats an object without locale or timeZone keys as a locale", () => {
    const partialLocale = { weekday: ja.weekday } as unknown as Locale;
    expect(format(new Date(2024, 0, 15), "EEEE", partialLocale)).toBe("月曜日");
  });

  it("reuses a time zone across calls and after many other zones", () => {
    const date = utc(2024, 0, 15, 5, 30);
    expect(format(date, "HH:mm", { timeZone: "Asia/Tokyo" })).toBe("14:30");
    // 81 distinct names, more than the cache holds
    for (let hours = -13; hours <= 13; hours++) {
      const name = `Etc/GMT${hours < 0 ? "-" : "+"}${Math.abs(hours)}`;
      for (const timeZone of [name, name.toLowerCase(), name.toUpperCase()]) {
        format(date, "HH:mm", { timeZone });
      }
    }
    expect(format(date, "HH:mm", { timeZone: "Asia/Tokyo" })).toBe("14:30");
    expect(format(date, "HH:mm", { timeZone: "America/New_York" })).toBe(
      "00:30",
    );
  });

  it.each([["Invalid/Zone"], ["+09:00"], [""], [1 as unknown as string]])(
    "returns Invalid Date for the time zone %s",
    (timeZone) => {
      expect(format(utc(2024, 0, 15), "yyyy-MM-dd", { timeZone })).toBe(
        "Invalid Date",
      );
    },
  );
});

describe("createFormatter with timeZone", () => {
  it("formats each date in the time zone", () => {
    const formatTokyo = createFormatter("yyyy-MM-dd HH:mm", {
      timeZone: "Asia/Tokyo",
    });
    expect(formatTokyo(utc(2024, 0, 15, 5, 30))).toBe("2024-01-15 14:30");
    expect(formatTokyo(utc(2024, 6, 1, 15))).toBe("2024-07-02 00:00");
    expect(formatTokyo(new Date(NaN))).toBe("Invalid Date");
  });

  it("accepts a locale with a time zone", () => {
    const formatJa = createFormatter("M'月'd'日'(E)", {
      locale: ja,
      timeZone: "America/New_York",
    });
    expect(formatJa(utc(2024, 0, 15, 3))).toBe("1月14日(日)");
  });

  it.each([["Invalid/Zone"], ["+09:00"], [""]])(
    "throws TypeError for the time zone %s",
    (timeZone) => {
      expect(() => createFormatter("yyyy", { timeZone })).toThrow(TypeError);
    },
  );
});
