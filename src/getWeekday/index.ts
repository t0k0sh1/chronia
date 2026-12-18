import type { DateInput } from "../types";
import { isValidDateInput } from "../_lib/validators";
import { toDate } from "../_lib/toDate";

/**
 * Get the day of the week from the given date.
 *
 * This function validates arguments before processing and returns the day of the week
 * (0-6, Sunday to Saturday) of the given date in the local timezone, matching the native
 * `Date.prototype.getDay()` and the index of the locale `weekday` arrays.
 * To get the day of the month (1-31), use `getDay`.
 *
 * @param date - The Date object, timestamp, or ISO 8601 string
 * @returns The day of the week (0 = Sunday, 6 = Saturday), or NaN if the input is invalid
 *
 * @example
 * ```typescript
 * // Sunday
 * const result = getWeekday(new Date(2024, 5, 16));
 * // Returns: 0
 *
 * // Monday
 * const result2 = getWeekday(new Date(2024, 0, 1));
 * // Returns: 1
 *
 * // Saturday
 * const result3 = getWeekday(new Date(2024, 5, 22));
 * // Returns: 6
 *
 * // Invalid date returns NaN
 * const result4 = getWeekday(new Date("invalid"));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns the weekday in the local timezone
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 */
export function getWeekday(date: DateInput): number {
  if (!isValidDateInput(date)) {
    return NaN;
  }

  return toDate(date).getDay();
}
