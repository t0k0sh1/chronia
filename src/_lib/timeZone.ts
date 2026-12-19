import type { DateFields } from "../types";

export type WallClock = Omit<DateFields, "weekday">;

export type TimeZone = {
  toFields: (date: Date) => DateFields;
  toInstant: (wallClock: WallClock) => Date;
};

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_TIME = 8.64e15;
const GREGORIAN_CYCLE_YEARS = 400;
const GREGORIAN_CYCLE_MS = 146097 * DAY_MS;
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const localTimeZone: TimeZone = {
  toFields: (date) => ({
    year: date.getFullYear(),
    month: date.getMonth(),
    day: date.getDate(),
    hours: date.getHours(),
    minutes: date.getMinutes(),
    seconds: date.getSeconds(),
    milliseconds: date.getMilliseconds(),
    weekday: date.getDay(),
  }),
  toInstant: (wallClock) => {
    const date = new Date(
      wallClock.year >= 100 ? wallClock.year : 2000,
      wallClock.month,
      wallClock.day,
      wallClock.hours,
      wallClock.minutes,
      wallClock.seconds,
      wallClock.milliseconds,
    );
    if (wallClock.year < 100) {
      date.setFullYear(wallClock.year);
    }
    return date;
  },
};

export function wallClockAsUtc(wallClock: WallClock): number {
  const cyclesTowardEpoch = wallClock.year > 0 ? 1 : -1;
  const date = new Date(0);
  date.setUTCFullYear(
    wallClock.year - cyclesTowardEpoch * GREGORIAN_CYCLE_YEARS,
    wallClock.month,
    wallClock.day,
  );
  date.setUTCHours(
    wallClock.hours,
    wallClock.minutes,
    wallClock.seconds,
    wallClock.milliseconds,
  );
  return date.getTime() + cyclesTowardEpoch * GREGORIAN_CYCLE_MS;
}

function createIanaTimeZone(timeZone: string): TimeZone | null {
  let dateTimeFormat: Intl.DateTimeFormat;
  try {
    dateTimeFormat = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      era: "short",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    });
  } catch {
    return null;
  }
  if (/^[+-]/.test(dateTimeFormat.resolvedOptions().timeZone)) {
    return null;
  }

  const toFields = (date: Date): DateFields => {
    if (isNaN(date.getTime())) {
      return {
        year: NaN,
        month: NaN,
        day: NaN,
        hours: NaN,
        minutes: NaN,
        seconds: NaN,
        milliseconds: NaN,
        weekday: NaN,
      };
    }
    const parts: Record<string, string> = {};
    for (const part of dateTimeFormat.formatToParts(date)) {
      parts[part.type] = part.value;
    }
    const yearOfEra = Number(parts.year);
    return {
      year: parts.era === "BC" ? 1 - yearOfEra : yearOfEra,
      month: Number(parts.month) - 1,
      day: Number(parts.day),
      hours: Number(parts.hour),
      minutes: Number(parts.minute),
      seconds: Number(parts.second),
      milliseconds: ((date.getTime() % 1000) + 1000) % 1000,
      weekday: WEEKDAYS.indexOf(parts.weekday),
    };
  };

  const offsetAt = (time: number): number => {
    const clamped = Math.min(Math.max(time, -MAX_TIME), MAX_TIME);
    return wallClockAsUtc(toFields(new Date(clamped))) - clamped;
  };

  const toInstant = (wallClock: WallClock): Date => {
    const wall = wallClockAsUtc(wallClock);
    if (isNaN(wall)) {
      return new Date(NaN);
    }
    const withOffsetBefore = wall - offsetAt(wall - DAY_MS);
    const withOffsetAfter = wall - offsetAt(wall + DAY_MS);
    const matches = [withOffsetBefore, withOffsetAfter].filter(
      (time) => wallClockAsUtc(toFields(new Date(time))) === wall,
    );
    return new Date(
      matches.length > 0 ? Math.min(...matches) : withOffsetBefore,
    );
  };

  return { toFields, toInstant };
}

// Creating an Intl.DateTimeFormat costs tens of microseconds, so resolved
// zones are reused. Only valid zones are cached, and the cache is bounded
// (least recently used out first), because zone names may come from untrusted
// input.
const MAX_CACHED_TIME_ZONES = 64;
const timeZoneCache = /* @__PURE__ */ new Map<string, TimeZone>();

export function resolveTimeZone(timeZone: unknown): TimeZone | null {
  if (timeZone === undefined) {
    return localTimeZone;
  }
  if (typeof timeZone !== "string") {
    return null;
  }
  const cached = timeZoneCache.get(timeZone);
  if (cached !== undefined) {
    timeZoneCache.delete(timeZone);
    timeZoneCache.set(timeZone, cached);
    return cached;
  }
  const zone = createIanaTimeZone(timeZone);
  if (zone !== null) {
    if (timeZoneCache.size >= MAX_CACHED_TIME_ZONES) {
      timeZoneCache.delete(timeZoneCache.keys().next().value as string);
    }
    timeZoneCache.set(timeZone, zone);
  }
  return zone;
}
