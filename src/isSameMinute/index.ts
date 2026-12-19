import type { DateInput } from "../types";
import { isValidDateInput } from "../_lib/validators";
import { toDate } from "../_lib/toDate";
import { truncateToUnit } from "../_lib/truncateToUnit";

/**
 * Check if two dates are in the same minute.
 *
 * This function compares two dates and returns true if they fall within the same minute,
 * regardless of seconds or milliseconds.
 *
 * @param dateLeft - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param dateRight - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @returns True if both dates are in the same minute, false otherwise or if either date is invalid
 *
 * @example
 * ```typescript
 * // Same minute, different seconds
 * const result = isSameMinute(
 *   new Date(2024, 5, 15, 14, 30, 0),
 *   new Date(2024, 5, 15, 14, 30, 59)
 * );
 * // Returns: true
 *
 * // Different minutes
 * const result2 = isSameMinute(
 *   new Date(2024, 5, 15, 14, 30, 59),
 *   new Date(2024, 5, 15, 14, 31, 0)
 * );
 * // Returns: false
 *
 * // Same minute, different seconds and milliseconds
 * const result3 = isSameMinute(
 *   new Date(2024, 5, 15, 14, 30, 15, 500),
 *   new Date(2024, 5, 15, 14, 30, 45, 800)
 * );
 * // Returns: true
 *
 * // Same minute of hour, different hours
 * const result4 = isSameMinute(
 *   new Date(2024, 5, 15, 14, 30),
 *   new Date(2024, 5, 15, 15, 30)
 * );
 * // Returns: false (different hours)
 *
 * // Invalid dates return false
 * const result5 = isSameMinute(new Date("invalid"), new Date(2024, 5, 15, 14, 30));
 * // Returns: false
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Returns false for any invalid input (Invalid Date, NaN, Infinity, -Infinity)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Ignores second and millisecond components in the comparison
 * - Requires year, month, day, hour, AND minute to match
 * - Compares both dates truncated to the start of their local minute
 * - Handles DST transitions correctly
 */
export function isSameMinute(
  dateLeft: DateInput,
  dateRight: DateInput,
): boolean {
  if (!isValidDateInput(dateLeft) || !isValidDateInput(dateRight)) return false;
  return (
    truncateToUnit(toDate(dateLeft), "minute").getTime() ===
    truncateToUnit(toDate(dateRight), "minute").getTime()
  );
}
