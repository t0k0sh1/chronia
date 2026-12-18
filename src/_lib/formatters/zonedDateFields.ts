import type { DateFields } from "../../types";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function createZonedDateFields(
  timeZone: unknown,
): ((date: Date) => DateFields) | null {
  if (typeof timeZone !== "string") {
    return null;
  }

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

  return (date) => {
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
}
