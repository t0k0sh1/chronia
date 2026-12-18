import type { WeekOptions, WeekStartsOn } from "../types";
import { truncateToUnit } from "./truncateToUnit";

export function resolveWeekStartsOn(
  options: WeekOptions | undefined,
): WeekStartsOn | null {
  const weekStartsOn = options?.weekStartsOn ?? 0;
  return Number.isInteger(weekStartsOn) &&
    weekStartsOn >= 0 &&
    weekStartsOn <= 6
    ? weekStartsOn
    : null;
}

export function toStartOfWeek(date: Date, weekStartsOn: WeekStartsOn): Date {
  const start = truncateToUnit(date, "day");
  start.setDate(start.getDate() - ((start.getDay() - weekStartsOn + 7) % 7));
  return start;
}
