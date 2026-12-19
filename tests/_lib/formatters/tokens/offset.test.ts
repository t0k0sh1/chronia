import { afterAll, beforeAll, describe, it, expect, vi } from "vitest";
import { createFormatter, format } from "../../../../src";

const instant = new Date(Date.UTC(2024, 0, 15, 5, 30));

describe("format offset tokens", () => {
  beforeAll(() => {
    vi.stubEnv("TZ", "Pacific/Kiritimati");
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
  ])("writes %s for a whole-hour offset", (pattern, expected) => {
    expect(format(instant, pattern, { timeZone: "Asia/Tokyo" })).toBe(expected);
  });

  it.each([
    ["X", "Z"],
    ["XX", "Z"],
    ["XXX", "Z"],
    ["x", "+00"],
    ["xx", "+0000"],
    ["xxx", "+00:00"],
  ])("writes %s for UTC", (pattern, expected) => {
    expect(format(instant, pattern, { timeZone: "UTC" })).toBe(expected);
  });

  it.each([
    ["X", "+0530"],
    ["XX", "+0530"],
    ["XXX", "+05:30"],
    ["x", "+0530"],
    ["xx", "+0530"],
    ["xxx", "+05:30"],
  ])("writes minutes with %s when the offset has them", (pattern, expected) => {
    expect(format(instant, pattern, { timeZone: "Asia/Kolkata" })).toBe(
      expected,
    );
  });

  it.each([
    [new Date(Date.UTC(2024, 0, 15, 12)), "-05:00"],
    [new Date(Date.UTC(2024, 6, 15, 12)), "-04:00"],
  ])("writes the offset in effect at %s", (date, expected) => {
    expect(format(date, "XXX", { timeZone: "America/New_York" })).toBe(
      expected,
    );
  });

  it.each([
    ["Asia/Tokyo", new Date(Date.UTC(1880, 0, 1)), "+09:18"],
    ["Europe/London", new Date(Date.UTC(1840, 0, 1)), "-00:01"],
  ])(
    "drops the seconds of a local mean time offset in %s",
    (timeZone, date, expected) => {
      expect(format(date, "XXX", { timeZone })).toBe(expected);
    },
  );

  it.each([
    ["XXXX", "+0900"],
    ["XXXXX", "+09:00"],
    ["xxxx", "+0900"],
    ["xxxxx", "+09:00"],
  ])(
    "writes %s without seconds for a whole-minute offset",
    (pattern, expected) => {
      expect(format(instant, pattern, { timeZone: "Asia/Tokyo" })).toBe(
        expected,
      );
    },
  );

  it.each([
    ["XXXX", "Z"],
    ["XXXXX", "Z"],
    ["xxxx", "+0000"],
    ["xxxxx", "+00:00"],
  ])("writes %s for UTC", (pattern, expected) => {
    expect(format(instant, pattern, { timeZone: "UTC" })).toBe(expected);
  });

  it.each([
    ["Asia/Tokyo", new Date(Date.UTC(1880, 0, 1)), "+091859", "+09:18:59"],
    ["Europe/London", new Date(Date.UTC(1840, 0, 1)), "-000115", "-00:01:15"],
  ])(
    "keeps the seconds of a local mean time offset in %s with the 4- and 5-letter tokens",
    (timeZone, date, basic, extended) => {
      expect(format(date, "XXXX", { timeZone })).toBe(basic);
      expect(format(date, "XXXXX", { timeZone })).toBe(extended);
      expect(format(date, "xxxx", { timeZone })).toBe(basic);
      expect(format(date, "xxxxx", { timeZone })).toBe(extended);
    },
  );

  it("writes the local time zone's offset without a timeZone option", () => {
    expect(format(instant, "XXX")).toBe("+14:00");
  });

  it("writes an ISO 8601 date-time with its offset", () => {
    expect(
      format(instant, "yyyy-MM-dd'T'HH:mm:ssXXX", { timeZone: "Asia/Tokyo" }),
    ).toBe("2024-01-15T14:30:00+09:00");
  });

  it("writes the offset of each instant from a created formatter", () => {
    const formatNewYork = createFormatter("XXX", {
      timeZone: "America/New_York",
    });
    expect(formatNewYork(new Date(Date.UTC(2024, 0, 15, 12)))).toBe("-05:00");
    expect(formatNewYork(new Date(Date.UTC(2024, 6, 15, 12)))).toBe("-04:00");
  });

  it.each([
    [new Date(8.64e15), "Asia/Tokyo", "+09:00"],
    [new Date(-8.64e15), "America/New_York", "-04:56"],
  ])(
    "writes the offset at the edge of the Date range (%s in %s)",
    (date, timeZone, expected) => {
      expect(format(date, "XXX", { timeZone })).toBe(expected);
    },
  );
});
