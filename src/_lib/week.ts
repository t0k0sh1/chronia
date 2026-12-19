import type { WeekOptions, WeekStartsOn } from "../types";
import { truncateToUnit } from "./truncateToUnit";

export function resolveWeekStartsOn(
  options: WeekOptions | undefined,
): WeekStartsOn | null {
  // Only an omitted value means the default; null is invalid like any other
  // non-integer.
  const weekStartsOn =
    options?.weekStartsOn === undefined ? 0 : options.weekStartsOn;
  return Number.isInteger(weekStartsOn) &&
    weekStartsOn >= 0 &&
    weekStartsOn <= 6
    ? weekStartsOn
    : null;
}

export function toStartOfWeek(date: Date, weekStartsOn: WeekStartsOn): Date {
  // Move to the week's first day at noon before truncating: truncating first
  // would carry 01:00 from a day without midnight (DST starting at 00:00), and
  // noon keeps a DST gap from pushing the shifted time into another day.
  const shifted = new Date(date);
  shifted.setHours(12, 0, 0, 0);
  shifted.setDate(
    shifted.getDate() - ((shifted.getDay() - weekStartsOn + 7) % 7),
  );
  return truncateToUnit(shifted, "day");
}
