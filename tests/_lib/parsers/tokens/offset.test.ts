import { afterAll, beforeAll, describe, it, expect, vi } from "vitest";
import { createParser, format, parse } from "../../../../src";

const utc = (...args: [number, number, number, number?, number?]) =>
  Date.UTC(...args);

describe("parse offset tokens", () => {
  beforeAll(() => {
    vi.stubEnv("TZ", "America/Los_Angeles");
  });

  afterAll(() => {
    vi.unstubAllEnvs();
  });

  it.each([
    ["X", "+09"],
    ["XX", "+0900"],
    ["XXX", "+09:00"],
    ["x", "+09"],
    ["xx", "+0900"],
    ["xxx", "+09:00"],
  ])("reads %s as the offset of the instant", (token, offsetText) => {
    expect(
      parse(
        `2024-01-15 14:30${offsetText}`,
        `yyyy-MM-dd HH:mm${token}`,
      ).getTime(),
    ).toBe(utc(2024, 0, 15, 5, 30));
  });

  it.each([
    ["X", "+0530", utc(2024, 0, 15, 6, 30)],
    ["x", "+0530", utc(2024, 0, 15, 6, 30)],
    ["X", "-0330", utc(2024, 0, 15, 15, 30)],
    ["xxx", "-03:30", utc(2024, 0, 15, 15, 30)],
  ])("reads %s with minutes from %s", (token, offsetText, expected) => {
    expect(
      parse(
        `2024-01-15 12:00${offsetText}`,
        `yyyy-MM-dd HH:mm${token}`,
      ).getTime(),
    ).toBe(expected);
  });

  it.each(["X", "XX", "XXX"])("reads Z as UTC with %s", (token) => {
    expect(
      parse("2024-01-15 14:30Z", `yyyy-MM-dd HH:mm${token}`).getTime(),
    ).toBe(utc(2024, 0, 15, 14, 30));
  });

  it.each(["x", "xx", "xxx"])("rejects Z with %s", (token) => {
    expect(
      parse("2024-01-15 14:30Z", `yyyy-MM-dd HH:mm${token}`).getTime(),
    ).toBeNaN();
  });

  it("reads -00:00 as UTC", () => {
    expect(
      parse("2024-01-15 14:30-00:00", "yyyy-MM-dd HH:mmxxx").getTime(),
    ).toBe(utc(2024, 0, 15, 14, 30));
  });

  it.each([
    ["XXX", "+0900"],
    ["XX", "+09:00"],
    ["XX", "+09"],
    ["X", "+09:00"],
    ["XXX", "+09"],
    ["XXX", "09:00"],
    ["XXX", "+9:00"],
    ["XXX", "+09:"],
    ["XXX", ""],
  ])("rejects %s with %s", (token, offsetText) => {
    expect(
      parse(
        `2024-01-15 14:30${offsetText}`,
        `yyyy-MM-dd HH:mm${token}`,
      ).getTime(),
    ).toBeNaN();
  });

  it.each([
    ["+23:59", utc(2024, 0, 14, 14, 31)],
    ["+24:00", NaN],
    ["+09:59", utc(2024, 0, 15, 4, 31)],
    ["+09:60", NaN],
  ])("accepts offsets up to 23:59 (%s)", (offsetText, expected) => {
    expect(
      parse(`2024-01-15 14:30${offsetText}`, "yyyy-MM-dd HH:mmXXX").getTime(),
    ).toBe(expected);
  });

  it("uses the string's offset over the timeZone option", () => {
    expect(
      parse("2024-01-15 14:30+00:00", "yyyy-MM-dd HH:mmXXX", {
        timeZone: "Asia/Tokyo",
      }).getTime(),
    ).toBe(utc(2024, 0, 15, 14, 30));
  });

  it("fills missing date fields from referenceDate in the timeZone option", () => {
    expect(
      parse("10:00+00:00", "HH:mmXXX", {
        timeZone: "Asia/Tokyo",
        referenceDate: new Date(utc(2024, 0, 15, 20)),
      }).getTime(),
    ).toBe(utc(2024, 0, 16, 10));
  });

  it("reads an ISO 8601 date-time with its offset", () => {
    expect(
      parse("2024-01-15T14:30:00+09:00", "yyyy-MM-dd'T'HH:mm:ssXXX").getTime(),
    ).toBe(utc(2024, 0, 15, 5, 30));
  });

  it("reads each string's offset from a created parser", () => {
    const parseIso = createParser("yyyy-MM-dd HH:mmXXX");
    expect(parseIso("2024-01-15 14:30+09:00").getTime()).toBe(
      utc(2024, 0, 15, 5, 30),
    );
    expect(parseIso("2024-01-15 14:30-05:00").getTime()).toBe(
      utc(2024, 0, 15, 19, 30),
    );
  });

  it.each(["America/New_York", "Asia/Kolkata", "UTC"])(
    "reads back what format writes in %s",
    (timeZone) => {
      const pattern = "yyyy-MM-dd'T'HH:mm:ss.SSSXXX";
      const date = new Date(utc(2024, 6, 15, 12, 34));
      expect(
        parse(format(date, pattern, { timeZone }), pattern).getTime(),
      ).toBe(date.getTime());
    },
  );

  it.each([
    ["XXXX", "+0900", utc(2024, 0, 15, 5, 30)],
    ["XXXX", "-045602", utc(2024, 0, 15, 19, 26) + 2000],
    ["XXXXX", "+09:00", utc(2024, 0, 15, 5, 30)],
    ["XXXXX", "-04:56:02", utc(2024, 0, 15, 19, 26) + 2000],
    ["XXXXX", "Z", utc(2024, 0, 15, 14, 30)],
    ["xxxx", "+091859", utc(2024, 0, 15, 5, 11) + 1000],
    ["xxxxx", "+09:18:59", utc(2024, 0, 15, 5, 11) + 1000],
  ])(
    "reads %s from %s, with optional seconds",
    (token, offsetText, expected) => {
      expect(
        parse(
          `2024-01-15 14:30${offsetText}`,
          `yyyy-MM-dd HH:mm${token}`,
        ).getTime(),
      ).toBe(expected);
    },
  );

  it.each([
    ["XXXX", "+090060"],
    ["XXXXX", "+09:00:60"],
    ["XXXXX", "+09:00:5"],
    ["XXXXX", "+0900"],
    ["xxxxx", "Z"],
  ])("rejects %s with %s", (token, offsetText) => {
    expect(
      parse(
        `2024-01-15 14:30${offsetText}`,
        `yyyy-MM-dd HH:mm${token}`,
      ).getTime(),
    ).toBeNaN();
  });

  it("reads back a local mean time offset that XXXXX writes", () => {
    const pattern = "yyyy-MM-dd'T'HH:mm:ssXXXXX";
    const date = new Date(utc(1800, 0, 1));
    expect(
      parse(
        format(date, pattern, { timeZone: "America/New_York" }),
        pattern,
      ).getTime(),
    ).toBe(date.getTime());
  });

  it.each([
    ["275760-09-13 AD 09:00+09:00", 8.64e15],
    ["275760-09-13 AD 09:01+09:00", NaN],
    ["271822-04-19 BC 19:00-05:00", -8.64e15],
    ["271822-04-19 BC 18:59-05:00", NaN],
  ])(
    "reads an instant at the edge of the Date range from %s",
    (input, expected) => {
      expect(parse(input, "y-MM-dd G HH:mmXXX").getTime()).toBe(expected);
    },
  );
});
