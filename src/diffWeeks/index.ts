import type { DateInput, WeekOptions } from "../types";
import { isValidDateInput } from "../_lib/validators";
import { toDate } from "../_lib/toDate";
import { resolveWeekStartsOn, toStartOfWeek } from "../_lib/week";
import { diffDays } from "../diffDays";

/**
 * Calculate the difference in calendar weeks between two dates.
 *
 * Both dates are moved to the start of their week (per `options.weekStartsOn`) before
 * subtracting, consistent with the other diff functions, which truncate both dates to the
 * unit first. The result counts week boundaries crossed, not elapsed 7-day periods: with
 * weeks starting on Sunday, Saturday to the following Sunday is 1 week, while Sunday to
 * the following Saturday is 0 weeks.
 *
 * @param dateLeft - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param dateRight - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @param options - Optional settings
 * @param options.weekStartsOn - The first day of the week, 0 (Sunday) through 6 (Saturday). Defaults to 0
 * @returns The difference in calendar weeks (negative if dateLeft is before dateRight), or NaN if any input is invalid
 *
 * @example
 * ```typescript
 * // Saturday to the following Sunday crosses one week boundary
 * const result = diffWeeks(new Date(2024, 5, 23), new Date(2024, 5, 22));
 * // Returns: 1
 *
 * // Sunday to the following Saturday stays in the same week
 * const result2 = diffWeeks(new Date(2024, 5, 22), new Date(2024, 5, 16));
 * // Returns: 0
 *
 * // With weeks starting on Monday, Saturday and the following Sunday share a week
 * const result3 = diffWeeks(new Date(2024, 5, 23), new Date(2024, 5, 22), { weekStartsOn: 1 });
 * // Returns: 0
 *
 * // Negative result when the first date is earlier
 * const result4 = diffWeeks(new Date(2024, 5, 16), new Date(2024, 6, 1));
 * // Returns: -2
 *
 * // Invalid inputs return NaN
 * const result5 = diffWeeks(new Date("invalid"), new Date(2024, 5, 16));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Uses the local timezone; DST transitions do not affect the result
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity, invalid strings, and a
 *   weekStartsOn that is not an integer from 0 to 6 (including null)
 * - The week start is not derived from a locale; pass weekStartsOn explicitly
 */
export function diffWeeks(
  dateLeft: DateInput,
  dateRight: DateInput,
  options?: WeekOptions,
): number {
  const weekStartsOn = resolveWeekStartsOn(options);
  if (
    !isValidDateInput(dateLeft) ||
    !isValidDateInput(dateRight) ||
    weekStartsOn === null
  ) {
    return NaN;
  }

  const leftWeek = toStartOfWeek(toDate(dateLeft), weekStartsOn);
  const rightWeek = toStartOfWeek(toDate(dateRight), weekStartsOn);
  return diffDays(leftWeek, rightWeek) / 7;
}
