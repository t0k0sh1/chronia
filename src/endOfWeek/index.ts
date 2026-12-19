import type { DateInput, WeekOptions } from "../types";
import { isValidDateInput } from "../_lib/validators";
import { toDate } from "../_lib/toDate";
import { resolveWeekStartsOn, toStartOfWeek } from "../_lib/week";

/**
 * Get the end of the week for the given date.
 *
 * This function returns a new Date object set to 23:59:59.999 on the last day of the week
 * that contains the given date, in the local timezone. The first day of the week is set by
 * `options.weekStartsOn` (0 = Sunday through 6 = Saturday) and defaults to Sunday, so the
 * week ends on Saturday by default.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param options - Optional settings
 * @param options.weekStartsOn - The first day of the week, 0 (Sunday) through 6 (Saturday). Defaults to 0
 * @returns A new Date object at the end of the week, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Week starting on Sunday (default); June 19, 2024 is a Wednesday
 * const result = endOfWeek(new Date(2024, 5, 19, 14, 30));
 * // Returns: June 22, 2024 23:59:59.999 (Saturday)
 *
 * // Week starting on Monday
 * const result2 = endOfWeek(new Date(2024, 5, 19), { weekStartsOn: 1 });
 * // Returns: June 23, 2024 23:59:59.999 (Sunday)
 *
 * // Crosses year boundaries
 * const result3 = endOfWeek(new Date(2024, 11, 30));
 * // Returns: January 4, 2025 23:59:59.999
 *
 * // Invalid weekStartsOn (possible from JavaScript) returns Invalid Date
 * const result4 = endOfWeek(new Date(2024, 5, 19), { weekStartsOn: 7 });
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings, and a
 *   weekStartsOn that is not an integer from 0 to 6 (including null)
 * - The week start is not derived from a locale; pass weekStartsOn explicitly
 * - Always returns a new Date instance (does not mutate input)
 */
export function endOfWeek(date: DateInput, options?: WeekOptions): Date {
  const weekStartsOn = resolveWeekStartsOn(options);
  if (!isValidDateInput(date) || weekStartsOn === null) {
    return new Date(NaN);
  }

  const end = toStartOfWeek(toDate(date), weekStartsOn);
  end.setDate(end.getDate() + 6);
  end.setHours(23, 59, 59, 999);
  return end;
}
