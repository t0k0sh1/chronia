import type { DateInput } from "../types";
import { isValidDateInput } from "../_lib/validators";
import { toDate } from "../_lib/toDate";
import { isGregorianLeapYear } from "../_lib/calendar";

/**
 * Check if the year of the given date is a leap year.
 *
 * This function validates arguments before processing and checks whether the year of
 * the given date in the local timezone is a leap year in the Gregorian calendar.
 *
 * @param date - The Date object, timestamp, or ISO 8601 string
 * @returns True if the year is a leap year, false otherwise or if the input is invalid
 *
 * @example
 * ```typescript
 * // Divisible by 4, not a century year
 * const result = isLeapYear(new Date(2024, 0, 1));
 * // Returns: true
 *
 * // Century year divisible by 400
 * const result2 = isLeapYear(new Date(2000, 0, 1));
 * // Returns: true
 *
 * // Century year not divisible by 400
 * const result3 = isLeapYear(new Date(1900, 0, 1));
 * // Returns: false
 *
 * // A number is a timestamp, not a year: 2024 ms after the Unix epoch
 * const result4 = isLeapYear(2024);
 * // Returns: false
 *
 * // Invalid date returns false
 * const result5 = isLeapYear(new Date("invalid"));
 * // Returns: false
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - A number argument is a timestamp, not a year
 * - Uses the local timezone to determine the year
 * - Follows the proleptic Gregorian calendar: year 0 (1 BC) is a leap year
 * - Returns false for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 */
export function isLeapYear(date: DateInput): boolean {
  if (!isValidDateInput(date)) {
    return false;
  }

  return isGregorianLeapYear(toDate(date).getFullYear());
}
