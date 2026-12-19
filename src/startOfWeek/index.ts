import type { DateInput, WeekOptions } from "../types";
import { isValidDateInput } from "../_lib/validators";
import { toDate } from "../_lib/toDate";
import { resolveWeekStartsOn, toStartOfWeek } from "../_lib/week";

/**
 * Get the start of the week for the given date.
 *
 * This function returns a new Date object set to 00:00:00.000 on the first day of the week
 * that contains the given date, in the local timezone. The first day of the week is set by
 * `options.weekStartsOn` (0 = Sunday through 6 = Saturday) and defaults to Sunday.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param options - Optional settings
 * @param options.weekStartsOn - The first day of the week, 0 (Sunday) through 6 (Saturday). Defaults to 0
 * @returns A new Date object at the start of the week, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Week starting on Sunday (default); June 19, 2024 is a Wednesday
 * const result = startOfWeek(new Date(2024, 5, 19, 14, 30));
 * // Returns: June 16, 2024 00:00:00.000 (Sunday)
 *
 * // Week starting on Monday
 * const result2 = startOfWeek(new Date(2024, 5, 19), { weekStartsOn: 1 });
 * // Returns: June 17, 2024 00:00:00.000 (Monday)
 *
 * // Crosses year boundaries
 * const result3 = startOfWeek(new Date(2025, 0, 1));
 * // Returns: December 29, 2024 00:00:00.000
 *
 * // Invalid weekStartsOn (possible from JavaScript) returns Invalid Date
 * const result4 = startOfWeek(new Date(2024, 5, 19), { weekStartsOn: 7 });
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
export function startOfWeek(date: DateInput, options?: WeekOptions): Date {
  const weekStartsOn = resolveWeekStartsOn(options);
  if (!isValidDateInput(date) || weekStartsOn === null) {
    return new Date(NaN);
  }

  return toStartOfWeek(toDate(date), weekStartsOn);
}
