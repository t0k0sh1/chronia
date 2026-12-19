import type { DateInput, WeekOptions } from "../types";
import { diffWeeks } from "../diffWeeks";

/**
 * Check if two dates are in the same week.
 *
 * The week is determined by `options.weekStartsOn` (0 = Sunday through 6 = Saturday),
 * which defaults to Sunday. Dates are compared in the local timezone.
 *
 * @param dateLeft - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param dateRight - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @param options - Optional settings
 * @param options.weekStartsOn - The first day of the week, 0 (Sunday) through 6 (Saturday). Defaults to 0
 * @returns True if both dates are in the same week, false otherwise or if any input is invalid
 *
 * @example
 * ```typescript
 * // Sunday and the following Saturday (weeks starting on Sunday)
 * const result = isSameWeek(new Date(2024, 5, 16), new Date(2024, 5, 22));
 * // Returns: true
 *
 * // Saturday and the following Sunday
 * const result2 = isSameWeek(new Date(2024, 5, 22), new Date(2024, 5, 23));
 * // Returns: false
 *
 * // Same dates with weeks starting on Monday
 * const result3 = isSameWeek(new Date(2024, 5, 22), new Date(2024, 5, 23), { weekStartsOn: 1 });
 * // Returns: true
 *
 * // A week can span two years
 * const result4 = isSameWeek(new Date(2024, 11, 31), new Date(2025, 0, 4));
 * // Returns: true
 *
 * // Invalid inputs return false
 * const result5 = isSameWeek(new Date("invalid"), new Date(2024, 5, 16));
 * // Returns: false
 * ```
 *
 * @remarks
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Equivalent to diffWeeks(dateLeft, dateRight, options) === 0
 * - Returns false for invalid dates and a weekStartsOn that is not an integer from 0 to 6 (including null)
 * - The week start is not derived from a locale; pass weekStartsOn explicitly
 */
export function isSameWeek(
  dateLeft: DateInput,
  dateRight: DateInput,
  options?: WeekOptions,
): boolean {
  return diffWeeks(dateLeft, dateRight, options) === 0;
}
