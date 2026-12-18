import type { DateInput } from "../types";
import { isValidNumber } from "../_lib/validators";
import { addWeeks } from "../addWeeks";

/**
 * Subtract the specified number of weeks from the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified number of weeks (7 calendar days each) subtracted. Fractional weeks
 * are truncated toward zero. The local time of day is kept across DST transitions.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param amount - The number of weeks to subtract (can be negative to add)
 * @returns A new Date object with the weeks subtracted, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Subtract weeks
 * const result = subWeeks(new Date(2025, 0, 15), 2);
 * // Returns: 2025-01-01
 *
 * // Add weeks (negative amount)
 * const result2 = subWeeks(new Date(2025, 0, 1), -1);
 * // Returns: 2025-01-08
 *
 * // Fractional amounts are truncated
 * const result3 = subWeeks(new Date(2025, 0, 15), 1.9);
 * // Returns: 2025-01-08 (1.9 truncated to 1)
 *
 * // Invalid inputs return Invalid Date
 * const result4 = subWeeks(new Date(2025, 0, 1), NaN);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc before converting to days (1.9 → 1 week)
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 */
export function subWeeks(date: DateInput, amount: number): Date {
  if (!isValidNumber(amount)) {
    return new Date(NaN);
  }
  return addWeeks(date, -amount);
}
