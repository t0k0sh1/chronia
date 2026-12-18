import type { DateInput } from "../types";
import { isValidDateInput } from "../_lib/validators";
import { toDate } from "../_lib/toDate";
import { daysInMonth } from "../_lib/calendar";

/**
 * Get the number of days in the month of the given date.
 *
 * This function validates arguments before processing and returns the number of days
 * in the month of the given date in the local timezone, accounting for leap years.
 *
 * @param date - The Date object, timestamp, or ISO 8601 string
 * @returns The number of days in the month (28-31), or NaN if the input is invalid
 *
 * @example
 * ```typescript
 * // 31-day month
 * const result = getDaysInMonth(new Date(2025, 0, 15));
 * // Returns: 31
 *
 * // February in a leap year
 * const result2 = getDaysInMonth(new Date(2024, 1, 10));
 * // Returns: 29
 *
 * // February in a common year
 * const result3 = getDaysInMonth(new Date(2023, 1, 10));
 * // Returns: 28
 *
 * // Invalid date returns NaN
 * const result4 = getDaysInMonth(new Date("invalid"));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Uses the local timezone to determine the month and year
 * - Follows the proleptic Gregorian calendar, including years 0-99 and negative years
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 */
export function getDaysInMonth(date: DateInput): number {
  if (!isValidDateInput(date)) {
    return NaN;
  }

  const dt = toDate(date);
  return daysInMonth(dt.getFullYear(), dt.getMonth() + 1);
}
