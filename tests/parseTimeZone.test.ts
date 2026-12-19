import { afterAll, beforeAll, describe, it, expect, vi } from "vitest";
import { createParser, parse } from "../src";

function utc(
  year: number,
  month: number,
  day: number,
  hours = 0,
  minutes = 0,
  seconds = 0,
  ms = 0,
): number {
  const date = new Date(0);
  date.setUTCFullYear(year, month, day);
  date.setUTCHours(hours, minutes, seconds, ms);
  return date.getTime();
}

const pattern = "yyyy-MM-dd HH:mm";

describe("parse with timeZone", () => {
  beforeAll(() => {
    vi.stubEnv("TZ", "America/Los_Angeles");
  });

  afterAll(() => {
    vi.unstubAllEnvs();
  });

  it.each([
    ["2024-01-15 14:30", "Asia/Tokyo", utc(2024, 0, 15, 5, 30)],
    ["2024-01-15 00:30", "America/New_York", utc(2024, 0, 15, 5, 30)],
    ["2024-01-15 05:30", "UTC", utc(2024, 0, 15, 5, 30)],
  ])("reads %s as wall-clock time in %s", (input, timeZone, expected) => {
    expect(parse(input, pattern, { timeZone }).getTime()).toBe(expected);
  });

  it.each([
    ["2024-03-10 02:30", "America/New_York", utc(2024, 2, 10, 7, 30)],
    ["2024-10-06 02:15", "Australia/Lord_Howe", utc(2024, 9, 5, 15, 45)],
  ])(
    "shifts %s in a DST gap in %s forward by the gap length",
    (input, timeZone, expected) => {
      expect(parse(input, pattern, { timeZone }).getTime()).toBe(expected);
    },
  );

  it.each([
    ["2024-11-03 01:30", "America/New_York", utc(2024, 10, 3, 5, 30)],
    ["2024-04-07 01:45", "Australia/Lord_Howe", utc(2024, 3, 6, 14, 45)],
  ])(
    "resolves %s in a DST overlap in %s to the earlier instant",
    (input, timeZone, expected) => {
      expect(parse(input, pattern, { timeZone }).getTime()).toBe(expected);
    },
  );

  it("reads the time right after an overlap with the later offset", () => {
    expect(
      parse("2024-11-03 02:00", pattern, {
        timeZone: "America/New_York",
      }).getTime(),
    ).toBe(utc(2024, 10, 3, 7, 0));
  });

  it("takes missing components from referenceDate in the time zone", () => {
    const referenceDate = new Date(utc(2024, 0, 15, 20, 0));
    expect(
      parse("14:30", "HH:mm", {
        timeZone: "Asia/Tokyo",
        referenceDate,
      }).getTime(),
    ).toBe(utc(2024, 0, 16, 5, 30));
  });

  it("reads seconds, milliseconds and 12-hour time", () => {
    expect(
      parse("2024-01-15 02:30:45.123 PM", "yyyy-MM-dd hh:mm:ss.SSS a", {
        timeZone: "Asia/Tokyo",
      }).getTime(),
    ).toBe(utc(2024, 0, 15, 5, 30, 45, 123));
  });

  it("reads years 0-99 and BC years", () => {
    expect(
      parse("0050-06-15 12:00", pattern, { timeZone: "UTC" }).getTime(),
    ).toBe(utc(50, 5, 15, 12));
    expect(
      parse("0100-01-01 BC", "yyyy-MM-dd G", { timeZone: "UTC" }).getTime(),
    ).toBe(utc(-99, 0, 1));
  });

  it("validates the day against the parsed month and year", () => {
    expect(
      parse("2023-02-29", "yyyy-MM-dd", { timeZone: "UTC" }).getTime(),
    ).toBeNaN();
    expect(
      parse("2023", "yyyy", {
        timeZone: "UTC",
        referenceDate: new Date(utc(2024, 1, 29, 12)),
      }).getTime(),
    ).toBe(utc(2023, 1, 28));
  });

  it("returns Invalid Date when parsing fails", () => {
    expect(
      parse("2024-13-01 00:00", pattern, { timeZone: "UTC" }).getTime(),
    ).toBeNaN();
  });

  it("uses the runtime time zone when timeZone is omitted", () => {
    expect(parse("2024-01-15 14:30", pattern)).toEqual(
      new Date(2024, 0, 15, 14, 30),
    );
  });

  it.each([["Invalid/Zone"], ["+09:00"], [""], [1 as unknown as string]])(
    "returns Invalid Date for the time zone %s",
    (timeZone) => {
      expect(
        parse("2024-01-15 14:30", pattern, { timeZone }).getTime(),
      ).toBeNaN();
    },
  );
});

describe("createParser with timeZone", () => {
  it("parses each string in the default time zone", () => {
    const parseTokyo = createParser(pattern, { timeZone: "Asia/Tokyo" });
    expect(parseTokyo("2024-01-15 14:30").getTime()).toBe(
      utc(2024, 0, 15, 5, 30),
    );
    expect(parseTokyo("2024-07-02 00:00").getTime()).toBe(
      utc(2024, 6, 1, 15, 0),
    );
  });

  it("lets a call override the default time zone", () => {
    const parseTokyo = createParser(pattern, { timeZone: "Asia/Tokyo" });
    expect(
      parseTokyo("2024-01-15 00:30", {
        timeZone: "America/New_York",
      }).getTime(),
    ).toBe(utc(2024, 0, 15, 5, 30));
    expect(
      parseTokyo("2024-01-15 00:30", { timeZone: "Invalid/Zone" }).getTime(),
    ).toBeNaN();
  });

  it.each([["Invalid/Zone"], ["+09:00"], [""]])(
    "throws TypeError for the default time zone %s",
    (timeZone) => {
      expect(() => createParser(pattern, { timeZone })).toThrow(TypeError);
    },
  );

  it.each([
    ["275760-09-13 AD 09:00", "Asia/Tokyo", 8.64e15],
    ["275760-09-13 AD 09:01", "Asia/Tokyo", NaN],
    ["271822-04-19 BC 19:00", "Etc/GMT+5", -8.64e15],
    ["271822-04-19 BC 18:59", "Etc/GMT+5", NaN],
  ])(
    "reads %s in %s at the edge of the Date range",
    (input, timeZone, expected) => {
      expect(parse(input, "y-MM-dd G HH:mm", { timeZone }).getTime()).toBe(
        expected,
      );
    },
  );
});
