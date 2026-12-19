import { a as DateInput, c as TimeUnit, i as ComparisonOptions, l as WeekOptions, n as BoundsType, o as Interval, r as CompareOptions, s as Locale, t as BetweenOption, u as WeekStartsOn } from "./types-BpVqLWM8.cjs";
/**
 * Add the specified number of days to the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified number of days added. Fractional days are truncated toward zero.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param amount - The number of days to add (can be negative to subtract)
 * @returns A new Date object with the days added, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Add positive days
 * const result = addDays(new Date(2025, 0, 1), 5);
 * // Returns: 2025-01-06
 *
 * // Subtract days (negative amount)
 * const result = addDays(new Date(2025, 0, 10), -3);
 * // Returns: 2025-01-07
 *
 * // Works with timestamps
 * const timestamp = Date.now();
 * const result = addDays(timestamp, 7);
 * // Returns: Date 7 days from now
 *
 * // Works with ISO 8601 strings
 * const result = addDays("2025-01-01", 5);
 * // Returns: 2025-01-06
 *
 * // Fractional amounts are truncated
 * const result = addDays(new Date(2025, 0, 1), 1.9);
 * // Returns: 2025-01-02 (1.9 truncated to 1)
 *
 * // Invalid inputs return Invalid Date
 * const result = addDays(new Date("invalid"), 5);
 * // Returns: Invalid Date
 *
 * const result = addDays(new Date(2025, 0, 1), NaN);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (1.9 → 1, -1.9 → -1)
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function addDays(date: DateInput, amount: number): Date;
/**
 * Add the specified number of weeks to the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified number of weeks (7 calendar days each) added. Fractional weeks are
 * truncated toward zero. The local time of day is kept across DST transitions.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param amount - The number of weeks to add (can be negative to subtract)
 * @returns A new Date object with the weeks added, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Add weeks
 * const result = addWeeks(new Date(2025, 0, 1), 2);
 * // Returns: 2025-01-15
 *
 * // Subtract weeks (negative amount)
 * const result2 = addWeeks(new Date(2025, 0, 15), -1);
 * // Returns: 2025-01-08
 *
 * // Fractional amounts are truncated
 * const result3 = addWeeks(new Date(2025, 0, 1), 1.9);
 * // Returns: 2025-01-08 (1.9 truncated to 1)
 *
 * // Invalid inputs return Invalid Date
 * const result4 = addWeeks(new Date(2025, 0, 1), NaN);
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
export declare function addWeeks(date: DateInput, amount: number): Date;
/**
 * Add the specified number of hours to the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified number of hours added. Fractional hours are truncated toward zero.
 * Minutes, seconds, and milliseconds are preserved.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param amount - The number of hours to add (can be negative to subtract)
 * @returns A new Date object with the hours added, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Add positive hours
 * const result = addHours(new Date(2020, 5, 15, 12, 0, 0), 3);
 * // Returns: 2020-06-15 15:00:00
 *
 * // Subtract hours (negative amount)
 * const result = addHours(new Date(2025, 8, 10, 15, 30, 0), -5);
 * // Returns: 2025-09-10 10:30:00
 *
 * // Works with ISO 8601 strings
 * const result = addHours("2020-06-15T12:00:00", 3);
 * // Returns: 2020-06-15 15:00:00
 *
 * // Fractional amounts are truncated
 * const result = addHours(new Date(2020, 0, 1, 12, 0, 0), 1.9);
 * // Returns: 2020-01-01 13:00:00 (1.9 truncated to 1)
 *
 * // Crosses day boundary
 * const result = addHours(new Date(2020, 0, 1, 23, 0, 0), 2);
 * // Returns: 2020-01-02 01:00:00
 *
 * // Invalid inputs return Invalid Date
 * const result = addHours(new Date("invalid"), 3);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (1.9 → 1, -1.9 → -1)
 * - Preserves minutes, seconds, and milliseconds
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function addHours(date: DateInput, amount: number): Date;
/**
 * Add the specified number of milliseconds to the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified number of milliseconds added. Fractional milliseconds are truncated toward zero.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param amount - The number of milliseconds to add (can be negative to subtract)
 * @returns A new Date object with the milliseconds added, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Add positive milliseconds
 * const result = addMilliseconds(new Date(2020, 0, 1, 12, 0, 0, 0), 500);
 * // Returns: 2020-01-01T12:00:00.500
 *
 * // Subtract milliseconds (negative amount)
 * const result = addMilliseconds(new Date(2020, 0, 1, 12, 0, 0, 500), -300);
 * // Returns: 2020-01-01T12:00:00.200
 *
 * // Works with ISO 8601 strings
 * const result = addMilliseconds("2020-01-01T12:00:00.000", 500);
 * // Returns: 2020-01-01T12:00:00.500
 *
 * // Fractional amounts are truncated
 * const result = addMilliseconds(new Date(2020, 0, 1, 12, 0, 0, 0), 1.9);
 * // Returns: 2020-01-01T12:00:00.001 (1.9 truncated to 1)
 *
 * // Crossing second boundary
 * const result = addMilliseconds(new Date(2020, 0, 1, 12, 0, 0, 999), 1);
 * // Returns: 2020-01-01T12:00:01.000
 *
 * // Invalid inputs return Invalid Date
 * const result = addMilliseconds(new Date("invalid"), 500);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (1.9 → 1, -1.9 → -1)
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function addMilliseconds(date: DateInput, amount: number): Date;
/**
 * Add the specified number of minutes to the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified number of minutes added. Fractional minutes are truncated toward zero.
 * Preserves seconds and milliseconds.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param amount - The number of minutes to add (can be negative to subtract)
 * @returns A new Date object with the minutes added, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Add positive minutes
 * const result = addMinutes(new Date(2020, 0, 1, 12, 30, 0), 15);
 * // Returns: 2020-01-01T12:45:00
 *
 * // Subtract minutes (negative amount)
 * const result = addMinutes(new Date(2020, 0, 1, 12, 30, 0), -15);
 * // Returns: 2020-01-01T12:15:00
 *
 * // Works with ISO 8601 strings
 * const result = addMinutes("2020-01-01T12:30:00", 15);
 * // Returns: 2020-01-01T12:45:00
 *
 * // Fractional amounts are truncated
 * const result = addMinutes(new Date(2020, 0, 1, 12, 0, 0), 1.9);
 * // Returns: 2020-01-01T12:01:00 (1.9 truncated to 1)
 *
 * // Crossing hour boundary
 * const result = addMinutes(new Date(2020, 0, 1, 12, 45, 0), 30);
 * // Returns: 2020-01-01T13:15:00
 *
 * // Invalid inputs return Invalid Date
 * const result = addMinutes(new Date("invalid"), 30);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (1.9 → 1, -1.9 → -1)
 * - Preserves seconds and milliseconds
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function addMinutes(date: DateInput, amount: number): Date;
/**
 * Add the specified number of months to the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified number of months added. Fractional months are truncated toward zero.
 * Preserves time components (hours, minutes, seconds, milliseconds). When the day of month
 * doesn't exist in the target month, the result becomes the last day of that month.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param amount - The number of months to add (can be negative to subtract)
 * @returns A new Date object with the months added, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Add positive months
 * const result = addMonths(new Date(2020, 0, 15), 3);
 * // Returns: 2020-04-15
 *
 * // Subtract months (negative amount)
 * const result = addMonths(new Date(2020, 5, 15), -2);
 * // Returns: 2020-04-15
 *
 * // Works with ISO 8601 strings
 * const result = addMonths("2020-01-15", 3);
 * // Returns: 2020-04-15
 *
 * // Fractional amounts are truncated
 * const result = addMonths(new Date(2020, 0, 15), 1.9);
 * // Returns: 2020-02-15 (1.9 truncated to 1)
 *
 * // Month-end overflow handling (Jan 31 → Feb 28/29)
 * const result = addMonths(new Date(2025, 0, 31), 1);
 * // Returns: 2025-02-28 (Feb doesn't have 31 days)
 *
 * // Leap year handling
 * const result = addMonths(new Date(2024, 0, 31), 1);
 * // Returns: 2024-02-29 (2024 is a leap year)
 *
 * // Invalid inputs return Invalid Date
 * const result = addMonths(new Date("invalid"), 3);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (1.9 → 1, -1.9 → -1)
 * - Preserves time components (hours, minutes, seconds, milliseconds)
 * - Month-end overflow: if original day doesn't exist in target month, returns last day of that month
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function addMonths(date: DateInput, amount: number): Date;
/**
 * Add the specified number of seconds to the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified number of seconds added. Fractional seconds are truncated toward zero.
 * Preserves milliseconds.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param amount - The number of seconds to add (can be negative to subtract)
 * @returns A new Date object with the seconds added, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Add positive seconds
 * const result = addSeconds(new Date(2020, 0, 1, 12, 30, 30), 15);
 * // Returns: 2020-01-01T12:30:45
 *
 * // Subtract seconds (negative amount)
 * const result = addSeconds(new Date(2020, 0, 1, 12, 30, 30), -15);
 * // Returns: 2020-01-01T12:30:15
 *
 * // Works with ISO 8601 strings
 * const result = addSeconds("2020-01-01T12:30:30", 15);
 * // Returns: 2020-01-01T12:30:45
 *
 * // Fractional amounts are truncated
 * const result = addSeconds(new Date(2020, 0, 1, 12, 0, 0), 1.9);
 * // Returns: 2020-01-01T12:00:01 (1.9 truncated to 1)
 *
 * // Crossing minute boundary
 * const result = addSeconds(new Date(2020, 0, 1, 12, 30, 45), 30);
 * // Returns: 2020-01-01T12:31:15
 *
 * // Invalid inputs return Invalid Date
 * const result = addSeconds(new Date("invalid"), 30);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (1.9 → 1, -1.9 → -1)
 * - Preserves milliseconds
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function addSeconds(date: DateInput, amount: number): Date;
/**
 * Add the specified number of years to the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified number of years added. Fractional years are truncated toward zero.
 * Preserves month, day, and time components. When the source date is Feb 29 and the target
 * year is not a leap year, the result becomes Feb 28.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param amount - The number of years to add (can be negative to subtract)
 * @returns A new Date object with the years added, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Add positive years
 * const result = addYears(new Date(2020, 0, 15), 3);
 * // Returns: 2023-01-15
 *
 * // Subtract years (negative amount)
 * const result = addYears(new Date(2020, 0, 15), -3);
 * // Returns: 2017-01-15
 *
 * // Works with ISO 8601 strings
 * const result = addYears("2020-01-15", 3);
 * // Returns: 2023-01-15
 *
 * // Fractional amounts are truncated
 * const result = addYears(new Date(2020, 0, 1), 1.9);
 * // Returns: 2021-01-01 (1.9 truncated to 1)
 *
 * // Leap year to non-leap year (Feb 29 → Feb 28)
 * const result = addYears(new Date(2020, 1, 29), 1);
 * // Returns: 2021-02-28 (2021 is not a leap year)
 *
 * // Leap year to leap year (Feb 29 → Feb 29)
 * const result = addYears(new Date(2020, 1, 29), 4);
 * // Returns: 2024-02-29 (2024 is a leap year)
 *
 * // Invalid inputs return Invalid Date
 * const result = addYears(new Date("invalid"), 3);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (1.9 → 1, -1.9 → -1)
 * - Preserves month, day, and time components (hours, minutes, seconds, milliseconds)
 * - Leap year adjustment: Feb 29 → Feb 28 when target year is not a leap year
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function addYears(date: DateInput, amount: number): Date;
export type FormatOptions = {
  locale?: Locale;
  timeZone?: string;
} & { [K in keyof Locale]?: never; };
/**
 * Format a Date object according to a format pattern.
 *
 * This function converts Date objects to formatted strings using Unicode format tokens.
 * Supports the same token syntax as the parse() function for consistency. Includes support
 * for localized formatting of month names, weekdays, day periods, and eras.
 *
 * @param date - The Date object to format
 * @param pattern - The format pattern using Unicode tokens (e.g., "yyyy-MM-dd HH:mm:ss")
 * @param localeOrOptions - A locale, or options with `locale` and `timeZone`
 * @param localeOrOptions.locale - Optional localization object for locale-specific formatting
 * @param localeOrOptions.timeZone - Optional IANA time zone name (e.g. "America/New_York") to write the date in. Defaults to the runtime's local time zone
 * @returns Formatted date string, or "Invalid Date" if the date or time zone is invalid
 *
 * @example
 * ```typescript
 * const date = new Date(2024, 0, 15, 14, 30, 45, 123);
 *
 * // Basic date formatting
 * format(date, "yyyy-MM-dd"); // "2024-01-15"
 * format(date, "dd/MM/yyyy"); // "15/01/2024"
 *
 * // Date and time combined
 * format(date, "yyyy-MM-dd HH:mm:ss"); // "2024-01-15 14:30:45"
 * format(date, "dd/MM/yyyy HH:mm"); // "15/01/2024 14:30"
 *
 * // 12-hour format with AM/PM
 * format(date, "h:mm a"); // "2:30 PM"
 * format(date, "hh:mm:ss a"); // "02:30:45 PM"
 *
 * // With milliseconds
 * format(date, "HH:mm:ss.SSS"); // "14:30:45.123"
 *
 * // Year variations
 * format(date, "y"); // "2024"
 * format(date, "yy"); // "24"
 * format(date, "yyy"); // "024"
 * format(date, "yyyy"); // "2024"
 *
 * // Month variations
 * format(date, "M"); // "1"
 * format(date, "MM"); // "01"
 * format(date, "MMM"); // "Jan" (abbreviated)
 * format(date, "MMMM"); // "January" (full name)
 * format(date, "MMMMM"); // "J" (narrow)
 *
 * // Weekday formatting
 * format(date, "E"); // "Mon"
 * format(date, "EEE"); // "Mon"
 * format(date, "EEEE"); // "Monday"
 * format(date, "EEEEE"); // "M"
 *
 * // Day period variations
 * format(date, "h:mm a"); // "2:30 PM"
 * format(date, "h:mm aa"); // "2:30 PM"
 * format(date, "h:mm aaa"); // "2:30 PM"
 * format(date, "h:mm aaaa"); // "2:30 P.M."
 * format(date, "h:mm aaaaa"); // "2:30 p"
 *
 * // Era formatting
 * const bcDate = new Date(-100, 0, 1); // 101 BC
 * format(bcDate, "yyyy G"); // "0101 BC"
 * format(bcDate, "yyyy GGGG"); // "0101 Before Christ"
 * format(bcDate, "yyyy GGGGG"); // "0101 B"
 *
 * // Day of year
 * format(date, "DDD"); // "015" (15th day of year)
 *
 * // Literal text in pattern (enclosed in quotes)
 * format(date, "'Year' yyyy', Month' MM"); // "Year 2024, Month 01"
 *
 * // Escaped single quote in pattern
 * format(date, "'It''s' yyyy"); // "It's 2024"
 *
 * // Complex formatting
 * format(date, "EEEE, MMMM dd, yyyy 'at' h:mm a");
 * // "Monday, January 15, 2024 at 2:30 PM"
 *
 * // ISO 8601-like format
 * format(date, "yyyy-MM-dd'T'HH:mm:ss"); // "2024-01-15T14:30:45"
 *
 * // Localized formatting (English)
 * import { enUS } from "./i18n/en-US";
 * format(date, "MMMM dd, yyyy", enUS); // "January 15, 2024"
 *
 * // Localized formatting (Japanese)
 * import { ja } from "./i18n/ja";
 * format(date, "yyyy'年'M'月'd'日'", ja); // "2024年1月15日"
 *
 * // Writing the same instant in a specific time zone
 * const instant = new Date(Date.UTC(2024, 0, 15, 5, 30));
 * format(instant, "yyyy-MM-dd HH:mm", { timeZone: "Asia/Tokyo" }); // "2024-01-15 14:30"
 * format(instant, "yyyy-MM-dd HH:mm", { timeZone: "America/New_York" }); // "2024-01-15 00:30"
 * format(instant, "yyyy-MM-dd'T'HH:mm:ssXXX", { timeZone: "Asia/Tokyo" }); // "2024-01-15T14:30:00+09:00"
 * format(instant, "yyyy'年'M'月'd'日' EEEE", { locale: ja, timeZone: "Asia/Tokyo" });
 * // "2024年1月15日 月曜日"
 *
 * // An invalid time zone returns "Invalid Date"
 * format(instant, "yyyy-MM-dd", { timeZone: "Invalid/Zone" }); // "Invalid Date"
 * ```
 *
 * @remarks
 * **Supported Format Tokens:**
 * - **Year**: y (variable), yy (2-digit), yyy (3-digit), yyyy (4-digit)
 * - **Month**: M (1-12), MM (01-12), MMM (Jan/Feb/...), MMMM (January/February/...), MMMMM (J/F/M/...)
 * - **Day**: d (1-31), dd (01-31)
 * - **Hour**: H (0-23), HH (00-23), h (1-12), hh (01-12)
 * - **Minute**: m (0-59), mm (00-59)
 * - **Second**: s (0-59), ss (00-59)
 * - **Millisecond**: S (0-9), SS (00-99), SSS (000-999)
 * - **Day Period**: a/aa/aaa (AM/PM), aaaa (A.M./P.M.), aaaaa (a/p)
 * - **Era**: G/GG/GGG (AD/BC), GGGG (Anno Domini/Before Christ), GGGGG (A/B)
 * - **Weekday**: E/EE/EEE (Mon/Tue/...), EEEE (Monday/Tuesday/...), EEEEE (M/T/W/...)
 * - **Day of Year**: D (1-366), DD (01-366), DDD (001-366)
 * - **UTC Offset**: X (+09, +0530, Z), XX (+0900, Z), XXX (+09:00, Z), XXXX (+0900, +091859, Z), XXXXX (+09:00, +09:18:59, Z), and x to xxxxx (the same without Z); X to XXXXX write Z for a zero offset
 *
 * **Formatting Behavior:**
 * - Literal text must be enclosed in single quotes ('text')
 * - Use '' (two single quotes) to represent a literal single quote character
 * - Tokens are case-sensitive (e.g., 'MM' vs 'mm')
 * - Leading zeros are added based on token length (e.g., 'MM' → '01', 'M' → '1')
 * - Invalid dates return the string "Invalid Date" (consistent with date-fns)
 * - Without `timeZone`, formatting uses the runtime's local time zone (as provided by JavaScript's Date API)
 * - With `timeZone`, the date is written as the wall-clock time in that IANA time zone, using the runtime's `Intl` time zone data; the Date itself is unchanged
 * - `timeZone` accepts IANA names only (e.g. "Asia/Tokyo", "UTC"); offset strings such as "+09:00" and unknown names return "Invalid Date"
 * - Offset tokens write the offset of the zone in use (`timeZone`, or the local time zone) at that instant. Offsets with seconds (local mean time before standard time) are truncated to minutes, except by XXXX/XXXXX and xxxx/xxxxx, which add the seconds
 *
 * **Year Formatting:**
 * - yy: Last 2 digits of year (2024 → "24", 1999 → "99")
 * - yyy: Last 3 digits with zero padding (2024 → "024", 999 → "999")
 * - yyyy: Full year with zero padding to 4 digits (2024 → "2024", 99 → "0099")
 * - y: Variable length, no padding (2024 → "2024", 99 → "99")
 * - BC years are represented as positive after adjustment (100 BC formats as "0100" with yyyy)
 *
 * **12-Hour Format:**
 * - Use h/hh tokens for 12-hour display (1-12)
 * - Combine with day period token (a/aa/aaa/aaaa/aaaaa) to show AM/PM
 * - 00:00 displays as "12:00 AM" (midnight)
 * - 12:00 displays as "12:00 PM" (noon)
 * - 13:00 displays as "1:00 PM", etc.
 *
 * **Millisecond Formatting:**
 * - S: Displays 1 digit (123ms → "1", 500ms → "5")
 * - SS: Displays 2 digits (123ms → "12", 500ms → "50")
 * - SSS: Displays 3 digits (123ms → "123", 500ms → "500")
 *
 * **Day of Year Formatting:**
 * - Counts days from January 1st (1-indexed)
 * - Respects leap years (366 days vs 365 days)
 * - Example: February 1st → Day 32
 *
 * **Localization:**
 * - Provide locale object to format localized text (month/weekday names, day periods, eras)
 * - Without locale, falls back to English formatting
 * - Locale affects: MMM/MMMM/MMMMM, E/EE/EEE/EEEE/EEEEE, a/aa/aaa/aaaa/aaaaa, G/GG/GGG/GGGG/GGGGG
 *
 * **Common Patterns:**
 * - ISO 8601-like: "yyyy-MM-dd'T'HH:mm:ss" or "yyyy-MM-dd'T'HH:mm:ss.SSS"
 * - US format: "MM/dd/yyyy" or "M/d/yyyy h:mm a"
 * - European format: "dd/MM/yyyy" or "dd.MM.yyyy HH:mm"
 * - Japanese format: "yyyy'年'M'月'd'日'" or "yyyy/MM/dd"
 *
 * **Performance Considerations:**
 * - Pattern tokenization occurs on every call (no caching)
 * - Complex patterns with many tokens may be slower
 * - Localized formatting (with locale option) is slightly slower than English-only
 * - For formatting many dates with same pattern, consider reusing the pattern string
 *
 * **Relationship with parse():**
 * - format() and parse() use the same token syntax for consistency
 * - parse(format(date, pattern), pattern) should produce equivalent date (if pattern includes all components)
 * - Use format() to convert Date → string, parse() to convert string → Date
 */
export declare function format(date: Date, pattern: string, localeOrOptions?: Locale | FormatOptions): string;
/**
 * Create a pre-compiled formatter for efficient repeated formatting.
 *
 * This function tokenizes the pattern once and returns a formatter function
 * that can be used to format multiple dates efficiently. Useful when formatting
 * many dates with the same pattern.
 *
 * @param pattern - The format pattern using Unicode tokens
 * @param localeOrOptions - A locale, or options with `locale` and `timeZone`
 * @param localeOrOptions.locale - Optional default locale for formatting
 * @param localeOrOptions.timeZone - Optional IANA time zone name to write dates in. Defaults to the runtime's local time zone
 * @returns A function that formats dates using the pre-compiled pattern
 * @throws TypeError if pattern is not a string, or if timeZone is not a valid IANA time zone name
 *
 * @example
 * ```typescript
 * // Basic usage
 * const formatISO = createFormatter("yyyy-MM-dd");
 * formatISO(new Date(2024, 0, 15)); // "2024-01-15"
 *
 * // With locale
 * import { ja } from "chronia/i18n";
 * const formatJP = createFormatter("yyyy'年'M'月'd'日'", ja);
 * formatJP(new Date(2024, 0, 15)); // "2024年1月15日"
 *
 * // With a time zone (the Intl formatter is created once and reused)
 * const formatTokyo = createFormatter("yyyy-MM-dd HH:mm", { timeZone: "Asia/Tokyo" });
 * formatTokyo(new Date(Date.UTC(2024, 0, 15, 5, 30))); // "2024-01-15 14:30"
 *
 * // Performance benefit with many dates
 * const formatter = createFormatter("yyyy-MM-dd HH:mm:ss");
 * const results = dates.map(d => formatter(d));
 * ```
 */
export declare function createFormatter(pattern: string, localeOrOptions?: Locale | FormatOptions): (date: Date) => string;
/**
 * Get the day of the month from the given date.
 *
 * This function validates arguments before processing and returns the day of the month
 * (1-31) of the given date. Returns NaN for invalid input.
 *
 * Unlike the native `Date.prototype.getDay()`, this does not return the day of the week.
 * To get the day of the week (0-6), use `getWeekday`.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns The day of the month as a number (1-31), or NaN if invalid
 *
 * @example
 * ```typescript
 * // Get day from Date object
 * const result = getDay(new Date(2025, 0, 15));
 * // Returns: 15
 *
 * // Get day from timestamp
 * const result2 = getDay(1704067200000); // 2024-01-01
 * // Returns: 1
 *
 * // Get day from ISO 8601 string
 * const result3 = getDay("2025-01-15");
 * // Returns: 15
 *
 * // Leap day
 * const result4 = getDay(new Date(2024, 1, 29));
 * // Returns: 29
 *
 * // End of month
 * const result5 = getDay(new Date(2024, 0, 31));
 * // Returns: 31
 *
 * // Invalid date returns NaN
 * const result6 = getDay(new Date("invalid"));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Returns the day in the local timezone
 * - Day values range from 1 to 31 depending on the month
 */
export declare function getDay(date: DateInput): number;
/**
 * Get the hours of the given date.
 *
 * This function validates arguments before processing and returns the hours
 * (0-23) of the given date in 24-hour format. Returns NaN for invalid input.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns The hours as a number (0-23), or NaN if invalid
 *
 * @example
 * ```typescript
 * // Get hours from Date object
 * const result = getHours(new Date(2025, 0, 15, 14, 30));
 * // Returns: 14
 *
 * // Get hours from timestamp
 * const result2 = getHours(1704110400000); // 2024-01-01 12:00:00
 * // Returns: 12
 *
 * // Get hours from ISO 8601 string
 * const result3 = getHours("2025-01-15T14:30:00");
 * // Returns: 14
 *
 * // Midnight (start of day)
 * const result4 = getHours(new Date(2024, 0, 1, 0, 0, 0));
 * // Returns: 0
 *
 * // End of day
 * const result5 = getHours(new Date(2024, 0, 1, 23, 59, 59));
 * // Returns: 23
 *
 * // Invalid date returns NaN
 * const result6 = getHours(new Date("invalid"));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Returns the hours in the local timezone (not UTC)
 * - Hours are in 24-hour format (0-23)
 */
export declare function getHours(date: DateInput): number;
/**
 * Get the milliseconds of the given date.
 *
 * This function validates arguments before processing and returns the milliseconds
 * component (0-999) of the given date. Returns NaN for invalid input.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns The milliseconds as a number (0-999), or NaN if invalid
 *
 * @example
 * ```typescript
 * // Get milliseconds from Date object
 * const result = getMilliseconds(new Date(2024, 0, 15, 12, 30, 45, 123));
 * // Returns: 123
 *
 * // Get milliseconds from timestamp
 * const result2 = getMilliseconds(1704067200500); // 500ms past epoch
 * // Returns: 500
 *
 * // Get milliseconds from ISO 8601 string
 * const result3 = getMilliseconds("2024-01-15T12:30:45.123Z");
 * // Returns: 123
 *
 * // Start of second (0 milliseconds)
 * const result4 = getMilliseconds(new Date(2024, 0, 1, 0, 0, 0, 0));
 * // Returns: 0
 *
 * // End of second (999 milliseconds)
 * const result5 = getMilliseconds(new Date(2024, 0, 1, 0, 0, 0, 999));
 * // Returns: 999
 *
 * // Invalid date returns NaN
 * const result6 = getMilliseconds(new Date("invalid"));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Returns milliseconds in the range 0-999
 * - Works with dates in any timezone (returns local time component)
 */
export declare function getMilliseconds(date: DateInput): number;
/**
 * Get the minutes of the given date.
 *
 * This function validates arguments before processing and returns the minutes (0-59)
 * of the given date. Returns NaN for invalid input.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns The minutes as a number (0-59), or NaN if invalid
 *
 * @example
 * ```typescript
 * // Get minutes from Date object
 * const result = getMinutes(new Date(2025, 0, 15, 14, 30, 45));
 * // Returns: 30
 *
 * // Get minutes from timestamp
 * const result2 = getMinutes(1704067200000); // 2024-01-01 00:00:00
 * // Returns: 0
 *
 * // Get minutes from ISO 8601 string
 * const result3 = getMinutes("2025-01-15T14:30:45");
 * // Returns: 30
 *
 * // Minutes at the end of an hour
 * const result4 = getMinutes(new Date(2024, 11, 31, 23, 59, 59));
 * // Returns: 59
 *
 * // Minutes at the start of an hour
 * const result5 = getMinutes(new Date(2024, 5, 15, 8, 0, 0));
 * // Returns: 0
 *
 * // Invalid date returns NaN
 * const result6 = getMinutes(new Date("invalid"));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Returns the minutes in the local timezone
 * - Always returns a value between 0 and 59 for valid dates
 */
export declare function getMinutes(date: DateInput): number;
/**
 * Get the month of the given date.
 *
 * This function validates arguments before processing and returns the month
 * (0-11, where January is 0 and December is 11) of the given date. Returns NaN for invalid input.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns The month as a number (0-11, where 0 is January and 11 is December), or NaN if invalid
 *
 * @example
 * ```typescript
 * // Get month from Date object
 * const result = getMonth(new Date(2024, 5, 15)); // June
 * // Returns: 5
 *
 * // Get month from timestamp
 * const result2 = getMonth(1704067200000); // 2024-01-01
 * // Returns: 0
 *
 * // Get month from ISO 8601 string
 * const result3 = getMonth("2024-06-15");
 * // Returns: 5
 *
 * // Leap year February
 * const result4 = getMonth(new Date(2024, 1, 29));
 * // Returns: 1
 *
 * // December
 * const result5 = getMonth(new Date(2024, 11, 25));
 * // Returns: 11
 *
 * // Invalid date returns NaN
 * const result6 = getMonth(new Date("invalid"));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Returns the month in the local timezone
 * - Uses 0-based indexing (0-11), same as JavaScript's native getMonth()
 */
export declare function getMonth(date: DateInput): number;
/**
 * Get the seconds of the given date.
 *
 * This function validates arguments before processing and returns the seconds (0-59)
 * of the given date. Returns NaN for invalid input.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns The seconds as a number (0-59), or NaN if invalid
 *
 * @example
 * ```typescript
 * // Get seconds from Date object
 * const result = getSeconds(new Date(2025, 0, 15, 10, 30, 45));
 * // Returns: 45
 *
 * // Get seconds from timestamp
 * const result2 = getSeconds(1704067245000); // 2024-01-01T00:00:45Z
 * // Returns: 45
 *
 * // Get seconds from ISO 8601 string
 * const result3 = getSeconds("2025-01-15T10:30:45");
 * // Returns: 45
 *
 * // Start of minute
 * const result4 = getSeconds(new Date(2024, 0, 1, 10, 30, 0));
 * // Returns: 0
 *
 * // End of minute
 * const result5 = getSeconds(new Date(2024, 0, 1, 10, 30, 59));
 * // Returns: 59
 *
 * // Invalid date returns NaN
 * const result6 = getSeconds(new Date("invalid"));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Returns the seconds in the local timezone
 * - Seconds are always in the range 0-59
 */
export declare function getSeconds(date: DateInput): number;
/**
 * Get the timestamp of the given date.
 *
 * This function validates arguments before processing and returns the timestamp
 * (milliseconds since Unix epoch) of the given date. Returns NaN for invalid input.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns The timestamp in milliseconds since Unix epoch (1970-01-01), or NaN if invalid
 *
 * @example
 * ```typescript
 * // Get timestamp from Date object
 * const result = getTime(new Date("2024-01-01T00:00:00.000Z"));
 * // Returns: 1704067200000
 *
 * // Get timestamp from numeric input (returns as-is if valid)
 * const result2 = getTime(1704067200000);
 * // Returns: 1704067200000
 *
 * // Get timestamp from ISO 8601 string
 * const result3 = getTime("2024-01-01T00:00:00.000Z");
 * // Returns: 1704067200000
 *
 * // Unix epoch
 * const result4 = getTime(new Date(0));
 * // Returns: 0
 *
 * // Negative timestamp (before epoch)
 * const result5 = getTime(new Date("1969-12-31T00:00:00.000Z"));
 * // Returns: -86400000
 *
 * // Invalid date returns NaN
 * const result6 = getTime(new Date("invalid"));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Returns timestamp in milliseconds since Unix epoch (1970-01-01T00:00:00.000Z)
 * - For numeric input, returns the value as-is if valid
 */
export declare function getTime(date: DateInput): number;
/**
 * Get the full year of the given date.
 *
 * This function validates arguments before processing and returns the full year
 * (e.g., 2025) of the given date. Returns NaN for invalid input.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns The year as a number, or NaN if invalid
 *
 * @example
 * ```typescript
 * // Get year from Date object
 * const result = getYear(new Date(2025, 0, 15));
 * // Returns: 2025
 *
 * // Get year from timestamp
 * const result2 = getYear(1704067200000); // 2024-01-01
 * // Returns: 2024
 *
 * // Get year from ISO 8601 string
 * const result3 = getYear("2025-01-15");
 * // Returns: 2025
 *
 * // Leap year
 * const result4 = getYear(new Date(2024, 1, 29));
 * // Returns: 2024
 *
 * // Historic date
 * const result5 = getYear(new Date(1776, 6, 4));
 * // Returns: 1776
 *
 * // Invalid date returns NaN
 * const result6 = getYear(new Date("invalid"));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Returns the year in the local timezone
 * - Supports negative years (BC dates)
 */
export declare function getYear(date: DateInput): number;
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
export declare function getDaysInMonth(date: DateInput): number;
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
export declare function getWeekday(date: DateInput): number;
/**
 * Set the year of the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified year set. Fractional years are truncated toward zero.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param year - The year to set (can be negative for BC dates)
 * @returns A new Date object with the year set, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Set year to future year
 * const result = setYear(new Date(2025, 0, 15), 2030);
 * // Returns: 2030-01-15
 *
 * // Set year to past year
 * const result2 = setYear(new Date(2025, 0, 15), 2020);
 * // Returns: 2020-01-15
 *
 * // Leap year adjustment (Feb 29 → Feb 28)
 * const result3 = setYear(new Date(2020, 1, 29), 2021);
 * // Returns: 2021-02-28 (non-leap year)
 *
 * // Fractional year is truncated
 * const result4 = setYear(new Date(2025, 0, 15), 2023.9);
 * // Returns: 2023-01-15
 *
 * // Set year from ISO 8601 string
 * const result5 = setYear("2025-01-15", 2030);
 * // Returns: 2030-01-15
 *
 * // Invalid date returns Invalid Date
 * const result6 = setYear(new Date("invalid"), 2025);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (2023.9 → 2023, -2023.9 → -2023)
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity
 * - Preserves month, day, and time components (hours, minutes, seconds, milliseconds)
 * - Special handling: When the source date is Feb 29 and the target year is not a leap year, the result becomes Feb 28
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function setYear(date: DateInput, year: number): Date;
/**
 * Set the month of the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified month set. Fractional months are truncated toward zero.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param month - The month to set (0-indexed: 0 = January, 11 = December)
 * @returns A new Date object with the month set, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Set month to June
 * const result = setMonth(new Date(2025, 0, 15), 5);
 * // Returns: 2025-06-15
 *
 * // Set month to January
 * const result2 = setMonth(new Date(2025, 5, 15), 0);
 * // Returns: 2025-01-15
 *
 * // Day overflow adjustment (Jan 31 → Feb 28)
 * const result3 = setMonth(new Date(2025, 0, 31), 1);
 * // Returns: 2025-02-28 (non-leap year)
 *
 * // Fractional month is truncated
 * const result4 = setMonth(new Date(2025, 0, 15), 5.9);
 * // Returns: 2025-06-15
 *
 * // Set month from ISO 8601 string
 * const result5 = setMonth("2025-01-15", 6);
 * // Returns: 2025-07-15
 *
 * // Invalid date returns Invalid Date
 * const result6 = setMonth(new Date("invalid"), 5);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (5.9 → 5, -1.9 → -1)
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity
 * - Preserves year, day, and time components (hours, minutes, seconds, milliseconds)
 * - Special handling: When the original day doesn't exist in the target month (e.g., Jan 31 → Feb), adjusts to the last valid day of the month (Feb 28 or 29)
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function setMonth(date: DateInput, month: number): Date;
/**
 * Set the day of the month of the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified day set. Fractional days are truncated toward zero.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param day - The day to set (1-31, fractions are truncated)
 * @returns A new Date object with the day set, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Set day to 1st
 * const result = setDay(new Date(2025, 0, 15), 1);
 * // Returns: 2025-01-01
 *
 * // Set day to last day of month
 * const result2 = setDay(new Date(2025, 0, 15), 31);
 * // Returns: 2025-01-31
 *
 * // Day overflow (Jan 32 → Feb 1)
 * const result3 = setDay(new Date(2025, 0, 15), 32);
 * // Returns: 2025-02-01
 *
 * // Fractional day is truncated
 * const result4 = setDay(new Date(2025, 0, 15), 15.9);
 * // Returns: 2025-01-15
 *
 * // Set day from ISO 8601 string
 * const result5 = setDay("2025-01-15", 20);
 * // Returns: 2025-01-20
 *
 * // Invalid date returns Invalid Date
 * const result6 = setDay(new Date("invalid"), 15);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (15.9 → 15, -15.9 → -15)
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity
 * - Preserves year, month, and time components (hours, minutes, seconds, milliseconds)
 * - Rollover behavior: Day values outside valid range cause date to roll over to adjacent months (e.g., Jan 32 → Feb 1, day 0 → last day of previous month)
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function setDay(date: DateInput, day: number): Date;
/**
 * Set the hours of the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified hours set. Fractional hours are truncated toward zero.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param hours - The hours to set (0-23, fractions are truncated)
 * @returns A new Date object with the hours set, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Set hours to a specific time
 * const result = setHours(new Date(2025, 0, 15, 12, 30, 45), 18);
 * // Returns: 2025-01-15 18:30:45
 *
 * // Set hours to midnight
 * const result2 = setHours(new Date(2025, 0, 15, 12, 30, 45), 0);
 * // Returns: 2025-01-15 00:30:45
 *
 * // Hours rollover to next day
 * const result3 = setHours(new Date(2025, 0, 15, 12, 30, 45), 24);
 * // Returns: 2025-01-16 00:30:45
 *
 * // Fractional hours are truncated
 * const result4 = setHours(new Date(2025, 0, 15, 12, 30, 45), 14.9);
 * // Returns: 2025-01-15 14:30:45
 *
 * // Set hours from ISO 8601 string
 * const result5 = setHours("2025-01-15T12:30:45", 18);
 * // Returns: 2025-01-15 18:30:45
 *
 * // Invalid date returns Invalid Date
 * const result6 = setHours(new Date("invalid"), 12);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (14.9 → 14, -14.9 → -14)
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity
 * - Preserves date, minutes, seconds, and milliseconds components
 * - Hours outside 0-23 will cause date rollover (e.g., 24 → next day, -1 → previous day)
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function setHours(date: DateInput, hours: number): Date;
/**
 * Set the minutes of the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified minutes set. Fractional minutes are truncated toward zero.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param minutes - The minutes to set (typically 0-59, but values outside this range will cause rollover)
 * @returns A new Date object with the minutes set, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Set minutes to standard value
 * const result = setMinutes(new Date(2025, 0, 15, 12, 30, 45), 45);
 * // Returns: 2025-01-15 12:45:45
 *
 * // Set minutes to boundary value
 * const result2 = setMinutes(new Date(2025, 0, 15, 12, 30, 45), 0);
 * // Returns: 2025-01-15 12:00:45
 *
 * // Fractional minutes are truncated
 * const result3 = setMinutes(new Date(2025, 0, 15, 12, 30, 45), 45.9);
 * // Returns: 2025-01-15 12:45:45
 *
 * // Minutes outside 0-59 roll over to adjacent hours
 * const result4 = setMinutes(new Date(2025, 0, 15, 12, 30, 45), 60);
 * // Returns: 2025-01-15 13:00:45 (rolls over to next hour)
 *
 * // Set minutes from ISO 8601 string
 * const result5 = setMinutes("2025-01-15T12:30:45", 15);
 * // Returns: 2025-01-15 12:15:45
 *
 * // Invalid date returns Invalid Date
 * const result6 = setMinutes(new Date("invalid"), 30);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (45.9 → 45, -45.9 → -45)
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity
 * - Preserves year, month, day, hour, seconds, and milliseconds components
 * - Values outside 0-59 cause rollover: 60 → next hour, -1 → previous hour
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function setMinutes(date: DateInput, minutes: number): Date;
/**
 * Set the seconds of the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified seconds set. Fractional seconds are truncated toward zero.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param seconds - The seconds to set (0-59 for normal range, other values will roll over)
 * @returns A new Date object with the seconds set, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Set seconds to 30
 * const result = setSeconds(new Date(2025, 0, 15, 12, 30, 45), 30);
 * // Returns: 2025-01-15 12:30:30
 *
 * // Set seconds to 0 (start of minute)
 * const result2 = setSeconds(new Date(2025, 0, 15, 12, 30, 45), 0);
 * // Returns: 2025-01-15 12:30:00
 *
 * // Seconds rollover to next minute
 * const result3 = setSeconds(new Date(2025, 0, 15, 12, 30, 45), 60);
 * // Returns: 2025-01-15 12:31:00
 *
 * // Fractional seconds are truncated
 * const result4 = setSeconds(new Date(2025, 0, 15, 12, 30, 45), 30.9);
 * // Returns: 2025-01-15 12:30:30
 *
 * // Set seconds from ISO 8601 string
 * const result5 = setSeconds("2025-01-15T12:30:45", 15);
 * // Returns: 2025-01-15 12:30:15
 *
 * // Invalid date returns Invalid Date
 * const result6 = setSeconds(new Date("invalid"), 30);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (30.9 → 30, -30.9 → -30)
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity
 * - Preserves year, month, day, hours, minutes, and milliseconds components
 * - Seconds outside 0-59 range cause rollover to adjacent minutes (60 → next minute, -1 → previous minute)
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function setSeconds(date: DateInput, seconds: number): Date;
/**
 * Set the complete timestamp of the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified timestamp. Unlike other setters that modify components (year, month, etc.),
 * setTime replaces the entire timestamp value.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param time - The timestamp in milliseconds since Unix epoch (January 1, 1970, 00:00:00 UTC)
 * @returns A new Date object with the timestamp set, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Set to a specific timestamp (Date input)
 * const result = setTime(new Date(), 1704067200000);
 * // Returns: 2024-01-01T00:00:00.000Z
 *
 * // Set to a specific timestamp (number input)
 * const result2 = setTime(1609459200000, 1704067200000);
 * // Returns: 2024-01-01T00:00:00.000Z
 *
 * // Set to Unix epoch
 * const result3 = setTime(new Date(), 0);
 * // Returns: 1970-01-01T00:00:00.000Z
 *
 * // Set to negative timestamp (before epoch)
 * const result4 = setTime(new Date(), -86400000);
 * // Returns: 1969-12-31T00:00:00.000Z
 *
 * // Set time from ISO 8601 string
 * const result5 = setTime("2025-01-15T12:30:45Z", 1704067200000);
 * // Returns: 2024-01-01T00:00:00.000Z
 *
 * // Invalid timestamp returns Invalid Date
 * const result6 = setTime(new Date(), NaN);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, or ISO 8601 strings as the first argument
 * - Returns Invalid Date for: Invalid Date input, NaN, Infinity, -Infinity
 * - Valid timestamp range: -8.64e15 to 8.64e15 milliseconds
 * - Timestamps outside this range create Invalid Date
 * - Always returns a new Date instance (does not mutate input)
 * - This function replaces all date/time components at once (unlike setYear, setMonth, etc.)
 */
export declare function setTime(date: DateInput, time: number): Date;
/**
 * Set the milliseconds of the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified milliseconds set. Fractional milliseconds are truncated toward zero.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param milliseconds - The milliseconds to set (typically 0-999, fractions are truncated)
 * @returns A new Date object with the milliseconds set, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Set milliseconds to a typical value
 * const result = setMilliseconds(new Date(2025, 0, 15, 12, 30, 45, 123), 500);
 * // Returns: 2025-01-15 12:30:45.500
 *
 * // Set milliseconds to minimum value
 * const result2 = setMilliseconds(new Date(2025, 0, 15, 12, 30, 45, 123), 0);
 * // Returns: 2025-01-15 12:30:45.000
 *
 * // Rollover to next second with value >= 1000
 * const result3 = setMilliseconds(new Date(2025, 0, 15, 12, 30, 45, 500), 1000);
 * // Returns: 2025-01-15 12:30:46.000
 *
 * // Fractional milliseconds are truncated
 * const result4 = setMilliseconds(new Date(2025, 0, 15, 12, 30, 45, 123), 500.9);
 * // Returns: 2025-01-15 12:30:45.500
 *
 * // Set milliseconds from ISO 8601 string
 * const result5 = setMilliseconds("2025-01-15T12:30:45.123Z", 500);
 * // Returns: 2025-01-15 12:30:45.500
 *
 * // Invalid date returns Invalid Date
 * const result6 = setMilliseconds(new Date("invalid"), 500);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (500.9 → 500, -500.9 → -500)
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity
 * - Preserves year, month, day, and time components (hours, minutes, seconds)
 * - Special handling: Values outside 0-999 cause rollover to adjacent seconds (1000 → next second, -1 → previous second)
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function setMilliseconds(date: DateInput, milliseconds: number): Date;
/**
 * Check if the first date is strictly after the second date.
 *
 * This function compares two dates and returns true if the first date is chronologically
 * after the second date. The comparison can be performed at different granularities
 * (year, month, day, hour, minute, second, or millisecond).
 *
 * @param a - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param b - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @param [options={}] - Configuration options.
 * @param [options.unit="millisecond"] - The unit of comparison (year, month, day, hour, minute, second, millisecond).
 * @returns True if date `a` is after date `b`, false otherwise or if either date is invalid
 *
 * @example
 * ```typescript
 * // Basic comparison (millisecond precision)
 * const result = isAfter(new Date(2025, 0, 2), new Date(2025, 0, 1));
 * // Returns: true
 *
 * // Compare at year granularity
 * const result2 = isAfter(
 *   new Date(2025, 0, 1),
 *   new Date(2024, 11, 31),
 *   { unit: "year" }
 * );
 * // Returns: true
 *
 * // Works with timestamps
 * const result3 = isAfter(Date.now(), Date.now() - 1000);
 * // Returns: true (current time is after 1 second ago)
 *
 * // Equality returns false (not strictly after)
 * const date = new Date(2025, 0, 1);
 * const result4 = isAfter(date, date);
 * // Returns: false
 *
 * // Invalid dates return false
 * const result5 = isAfter(new Date("invalid"), new Date(2025, 0, 1));
 * // Returns: false
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Returns false for any invalid input (Invalid Date, NaN, Infinity, -Infinity)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Equality is not considered "after" (strict comparison)
 * - When using unit-based comparison, dates are truncated to the specified unit before comparing
 * - Unit comparison example: comparing by "day" ignores hours, minutes, seconds, and milliseconds
 */
export declare function isAfter(a: DateInput, b: DateInput, options?: ComparisonOptions): boolean;
/**
 * Check if the first date is after or equal to the second date.
 *
 * This function compares two dates and returns true if the first date is chronologically
 * after or equal to the second date. The comparison can be performed at different granularities
 * (year, month, day, hour, minute, second, or millisecond).
 *
 * @param a - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param b - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @param [options={}] - Configuration options.
 * @param [options.unit="millisecond"] - The unit of comparison (year, month, day, hour, minute, second, millisecond).
 * @returns True if date `a` is after or equal to date `b`, false otherwise or if either date is invalid
 *
 * @example
 * ```typescript
 * // Basic comparison (millisecond precision)
 * const result = isAfterOrEqual(new Date(2025, 0, 2), new Date(2025, 0, 1));
 * // Returns: true
 *
 * // Equality returns true
 * const date = new Date(2025, 0, 1);
 * const result2 = isAfterOrEqual(date, date);
 * // Returns: true
 *
 * // Compare at day granularity
 * const result3 = isAfterOrEqual(
 *   new Date(2025, 0, 1, 23, 59),
 *   new Date(2025, 0, 1, 0, 0),
 *   { unit: "day" }
 * );
 * // Returns: true (same day)
 *
 * // Works with timestamps
 * const result4 = isAfterOrEqual(Date.now(), Date.now() - 1000);
 * // Returns: true (current time is after 1 second ago)
 *
 * // Invalid dates return false
 * const result5 = isAfterOrEqual(new Date("invalid"), new Date(2025, 0, 1));
 * // Returns: false
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Returns false for any invalid input (Invalid Date, NaN, Infinity, -Infinity)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Includes equality in the comparison (a >= b)
 * - When using unit-based comparison, dates are truncated to the specified unit before comparing
 * - Unit comparison example: comparing by "day" ignores hours, minutes, seconds, and milliseconds
 */
export declare function isAfterOrEqual(a: DateInput, b: DateInput, options?: ComparisonOptions): boolean;
/**
 * Check if the first date is strictly before the second date.
 *
 * This function compares two dates and returns true if the first date is chronologically
 * before the second date. The comparison can be performed at different granularities
 * (year, month, day, hour, minute, second, or millisecond).
 *
 * @param a - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param b - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @param [options={}] - Configuration options.
 * @param [options.unit="millisecond"] - The unit of comparison (year, month, day, hour, minute, second, millisecond).
 * @returns True if date `a` is before date `b`, false otherwise or if either date is invalid
 *
 * @example
 * ```typescript
 * // Basic comparison (millisecond precision)
 * const result = isBefore(new Date(2025, 0, 1), new Date(2025, 0, 2));
 * // Returns: true
 *
 * // Compare at year granularity
 * const result2 = isBefore(
 *   new Date(2024, 11, 31),
 *   new Date(2025, 0, 1),
 *   { unit: "year" }
 * );
 * // Returns: true
 *
 * // Works with timestamps
 * const result3 = isBefore(Date.now() - 1000, Date.now());
 * // Returns: true (1 second ago is before current time)
 *
 * // Equality returns false (not strictly before)
 * const date = new Date(2025, 0, 1);
 * const result4 = isBefore(date, date);
 * // Returns: false
 *
 * // Invalid dates return false
 * const result5 = isBefore(new Date("invalid"), new Date(2025, 0, 1));
 * // Returns: false
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Returns false for any invalid input (Invalid Date, NaN, Infinity, -Infinity)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Equality is not considered "before" (strict comparison)
 * - When using unit-based comparison, dates are truncated to the specified unit before comparing
 * - Unit comparison example: comparing by "day" ignores hours, minutes, seconds, and milliseconds
 */
export declare function isBefore(a: DateInput, b: DateInput, options?: ComparisonOptions): boolean;
/**
 * Check if the first date is before or equal to the second date.
 *
 * This function compares two dates and returns true if the first date is chronologically
 * before or equal to the second date. The comparison can be performed at different granularities
 * (year, month, day, hour, minute, second, or millisecond).
 *
 * @param a - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param b - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @param [options={}] - Configuration options.
 * @param [options.unit="millisecond"] - The unit of comparison (year, month, day, hour, minute, second, millisecond).
 * @returns True if date `a` is before or equal to date `b`, false otherwise or if either date is invalid
 *
 * @example
 * ```typescript
 * // Basic comparison (millisecond precision)
 * const result = isBeforeOrEqual(new Date(2025, 0, 1), new Date(2025, 0, 2));
 * // Returns: true
 *
 * // Equality returns true
 * const date = new Date(2025, 0, 1);
 * const result2 = isBeforeOrEqual(date, date);
 * // Returns: true
 *
 * // Compare at day granularity
 * const result3 = isBeforeOrEqual(
 *   new Date(2025, 0, 1, 0, 0),
 *   new Date(2025, 0, 1, 23, 59),
 *   { unit: "day" }
 * );
 * // Returns: true (same day)
 *
 * // Works with timestamps
 * const result4 = isBeforeOrEqual(Date.now() - 1000, Date.now());
 * // Returns: true (1 second ago is before current time)
 *
 * // Invalid dates return false
 * const result5 = isBeforeOrEqual(new Date("invalid"), new Date(2025, 0, 1));
 * // Returns: false
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Returns false for any invalid input (Invalid Date, NaN, Infinity, -Infinity)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Includes equality in the comparison (a <= b)
 * - When using unit-based comparison, dates are truncated to the specified unit before comparing
 * - Unit comparison example: comparing by "day" ignores hours, minutes, seconds, and milliseconds
 */
export declare function isBeforeOrEqual(a: DateInput, b: DateInput, options?: ComparisonOptions): boolean;
/**
 * Check if a date falls between two boundary dates with configurable inclusion.
 *
 * This function checks whether a date falls within an interval defined by start and end boundaries.
 * The inclusion of boundaries can be controlled using mathematical interval notation.
 *
 * @param date - The date to check as a Date object, timestamp (number), or ISO 8601 string
 * @param interval - Interval object with start and end boundaries (can be null for open-ended intervals)
 * @param [options={}] - Configuration options for boundary inclusion.
 * @param [options.bounds="()"] - Boundary inclusion mode: "()" excludes both, "[]" includes both, "[)" includes start only, "(]" includes end only.
 * @returns True if date is between the boundaries according to the bounds configuration, false otherwise
 *
 * @example
 * ```typescript
 * // Default behavior (exclusive boundaries)
 * const result = isBetween(
 *   new Date(2024, 5, 15),
 *   { start: new Date(2024, 5, 10), end: new Date(2024, 5, 20) }
 * );
 * // Returns: true
 *
 * // Inclusive boundaries
 * const result2 = isBetween(
 *   new Date(2024, 5, 10),
 *   { start: new Date(2024, 5, 10), end: new Date(2024, 5, 20) },
 *   { bounds: "[]" }
 * );
 * // Returns: true (boundary is included)
 *
 * // Open-ended interval (null end uses MAX_DATE)
 * const result3 = isBetween(
 *   new Date(2025, 0, 1),
 *   { start: new Date(2024, 0, 1), end: null }
 * );
 * // Returns: true (any date after start)
 *
 * // Works with timestamps
 * const result4 = isBetween(
 *   Date.now(),
 *   { start: Date.now() - 1000, end: Date.now() + 1000 }
 * );
 * // Returns: true (within 1 second window)
 *
 * // Invalid inputs return false
 * const result5 = isBetween(new Date("invalid"), { start: new Date(2024, 0, 1), end: new Date(2024, 11, 31) });
 * // Returns: false
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Returns false for any invalid input (Invalid Date, NaN, Infinity, -Infinity, or invalid interval)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - If start is null, uses MIN_DATE as the lower bound
 * - If end is null, uses MAX_DATE as the upper bound
 * - Boundary inclusion is controlled by the `bounds` option using mathematical interval notation:
 *   - "()" - Both boundaries excluded (default, for backward compatibility)
 *   - "[]" - Both boundaries included
 *   - "[)" - Start included, end excluded
 *   - "(]" - Start excluded, end included
 * - Invalid bounds values default to "()" behavior
 */
export declare function isBetween(date: DateInput, interval: Interval, options?: BetweenOption): boolean;
/**
 * Check if two dates are equal.
 *
 * This function compares two dates and returns true if they represent the same point in time.
 * The comparison can be performed at different granularities (year, month, day, hour, minute,
 * second, or millisecond).
 *
 * @param a - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param b - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @param [options={}] - Configuration options.
 * @param [options.unit="millisecond"] - The unit of comparison (year, month, day, hour, minute, second, millisecond).
 * @returns True if date `a` is equal to date `b`, false otherwise or if either date is invalid
 *
 * @example
 * ```typescript
 * // Basic comparison (millisecond precision)
 * const date1 = new Date(2025, 0, 1, 12, 0, 0);
 * const date2 = new Date(2025, 0, 1, 12, 0, 0);
 * const result = isEqual(date1, date2);
 * // Returns: true
 *
 * // Compare at day granularity
 * const result2 = isEqual(
 *   new Date(2025, 0, 1, 9, 0),
 *   new Date(2025, 0, 1, 17, 0),
 *   { unit: "day" }
 * );
 * // Returns: true (same day, different times)
 *
 * // Works with timestamps
 * const timestamp = Date.now();
 * const result3 = isEqual(timestamp, new Date(timestamp));
 * // Returns: true
 *
 * // Different dates return false
 * const result4 = isEqual(new Date(2025, 0, 1), new Date(2025, 0, 2));
 * // Returns: false
 *
 * // Invalid dates return false
 * const result5 = isEqual(new Date("invalid"), new Date(2025, 0, 1));
 * // Returns: false
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Returns false for any invalid input (Invalid Date, NaN, Infinity, -Infinity)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - When using unit-based comparison, dates are truncated to the specified unit before comparing
 * - Unit comparison example: comparing by "day" ignores hours, minutes, seconds, and milliseconds
 * - Two dates with the same timestamp are always equal (at millisecond precision)
 */
export declare function isEqual(a: DateInput, b: DateInput, options?: ComparisonOptions): boolean;
/**
 * Checks if the given date is in the future relative to the current time.
 *
 * This function determines whether a date or timestamp occurs after the current moment.
 * It performs a strict comparison at millisecond precision, returning `true` only when
 * the given date is strictly after the current time. If the date equals the current time
 * (same millisecond), it returns `false` because the date is in the present, not the future.
 *
 * @param date - The date to check (Date object, numeric timestamp, or ISO 8601 string)
 *
 * @returns `true` if the date is strictly in the future, `false` otherwise
 *   - Returns `true` when date > Date.now() (strictly in the future)
 *   - Returns `false` when date <= Date.now() (past or present)
 *   - Returns `false` for invalid inputs (Invalid Date, NaN, Infinity, -Infinity)
 *
 * @example
 * ```typescript
 * // Future date (assuming current time is 2025-01-15T00:00:00Z)
 * isFuture(new Date(2025, 0, 20));
 * // Returns: true
 *
 * // Past date
 * isFuture(new Date(2024, 11, 1));
 * // Returns: false
 *
 * // Current time (exactly now)
 * isFuture(Date.now());
 * // Returns: false (present, not future)
 *
 * // Future timestamp
 * isFuture(Date.now() + 1000);
 * // Returns: true (1 second in the future)
 *
 * // Invalid Date
 * isFuture(new Date(NaN));
 * // Returns: false
 *
 * // Invalid timestamp: NaN
 * isFuture(NaN);
 * // Returns: false
 *
 * // Invalid timestamp: Infinity
 * isFuture(Infinity);
 * // Returns: false
 *
 * // Future ISO 8601 string
 * isFuture("2030-01-01");
 * // Returns: true (assuming current year is before 2030)
 * ```
 *
 * @remarks
 * - This function uses `Date.now()` to obtain the current time at invocation
 * - Comparison is performed at millisecond precision using `compareDateTimes` helper
 * - Never throws exceptions; returns `false` for invalid inputs
 * - Pure function (no side effects, but depends on current system time)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings for flexibility
 * - Returns `false` when date equals current time (not strictly in the future)
 *
 * @see {@link isPast} - Check if a date is in the past
 * @see {@link isAfter} - Check if one date is after another date
 */
export declare function isFuture(date: DateInput): boolean;
/**
 * Checks if the given date is in the past relative to the current time.
 *
 * This function determines whether a date or timestamp occurs before the current moment.
 * It performs a strict comparison at millisecond precision, returning `true` only when
 * the given date is strictly before the current time. If the date equals the current time
 * (same millisecond), it returns `false` because the date is in the present, not the past.
 *
 * @param date - The date to check (Date object, numeric timestamp, or ISO 8601 string)
 *
 * @returns `true` if the date is strictly in the past, `false` otherwise
 *   - Returns `true` when date < Date.now() (strictly in the past)
 *   - Returns `false` when date >= Date.now() (future or present)
 *   - Returns `false` for invalid inputs (Invalid Date, NaN, Infinity, -Infinity)
 *
 * @example
 * ```typescript
 * // Past date (assuming current time is 2025-01-15T00:00:00Z)
 * isPast(new Date(2024, 11, 1));
 * // Returns: true
 *
 * // Future date
 * isPast(new Date(2025, 0, 20));
 * // Returns: false
 *
 * // Current time (exactly now)
 * isPast(Date.now());
 * // Returns: false (present, not past)
 *
 * // Past timestamp
 * isPast(Date.now() - 1000);
 * // Returns: true (1 second in the past)
 *
 * // Invalid Date
 * isPast(new Date(NaN));
 * // Returns: false
 *
 * // Invalid timestamp: NaN
 * isPast(NaN);
 * // Returns: false
 *
 * // Invalid timestamp: Infinity
 * isPast(Infinity);
 * // Returns: false
 *
 * // Past ISO 8601 string
 * isPast("2020-01-01");
 * // Returns: true (assuming current year is after 2020)
 * ```
 *
 * @remarks
 * - This function uses `Date.now()` to obtain the current time at invocation
 * - Comparison is performed at millisecond precision using `compareDateTimes` helper
 * - Never throws exceptions; returns `false` for invalid inputs
 * - Pure function (no side effects, but depends on current system time)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings for flexibility
 * - Returns `false` when date equals current time (not strictly in the past)
 *
 * @see {@link isFuture} - Check if a date is in the future
 * @see {@link isBefore} - Check if one date is before another date
 */
export declare function isPast(date: DateInput): boolean;
/**
 * Check if the given value is a Date object instance.
 *
 * This function performs a type check to determine if a value is a Date object,
 * regardless of whether the Date is valid or invalid. It returns true for any
 * Date instance, including Invalid Date objects (e.g., `new Date("invalid")`).
 *
 * To check if a Date is both a Date instance AND has a valid date value,
 * use `isDate()` in combination with `isValid()`.
 *
 * @param value - The value to check (can be any type)
 * @returns True if the value is a Date instance, false otherwise
 *
 * @example
 * ```typescript
 * // Valid Date object
 * const result = isDate(new Date(2025, 0, 1));
 * // Returns: true
 *
 * // Invalid Date object (still a Date instance!)
 * const result2 = isDate(new Date("invalid"));
 * // Returns: true
 *
 * // Timestamp (number)
 * const result3 = isDate(Date.now());
 * // Returns: false
 *
 * // Date string
 * const result4 = isDate("2025-01-01");
 * // Returns: false
 *
 * // Null or undefined
 * const result5 = isDate(null);
 * // Returns: false
 *
 * // Using as a type guard
 * function processValue(value: unknown) {
 *   if (isDate(value)) {
 *     // TypeScript knows 'value' is Date here
 *     console.log(value.getTime());
 *   }
 * }
 * ```
 *
 * @remarks
 * - This function only checks if the value is an instance of Date (type checking)
 * - Returns true even for Invalid Date objects (they are still Date instances)
 * - Does NOT check if the Date has a valid date value (use `isValid()` for that)
 * - Works as a TypeScript type guard with return type `value is Date`
 * - Never throws exceptions, always returns a boolean
 * - For checking valid dates (both type and validity), use: `isDate(value) && isValid(value)`
 */
export declare function isDate(value: unknown): value is Date;
/**
 * Validates whether the given year, month, and day combination represents a valid date.
 *
 * This function checks if the specified date actually exists in the Gregorian calendar.
 * It validates that the month is between 1-12, the day is within the valid range for
 * the given month (accounting for leap years), and all values are valid finite numbers.
 *
 * Note: This function uses 1-based month indexing (1 = January, 12 = December),
 * which differs from JavaScript's Date constructor that uses 0-based indexing (0 = January).
 *
 * @param year - The year value (should be an integer; decimal values will use their integer part)
 * @param month - The month value (1-12, where 1 = January and 12 = December)
 * @param day - The day value (1 to the maximum day for the given month)
 * @returns True if the date combination represents a valid existing date, false otherwise
 *
 * @remarks
 * - Invalid inputs (NaN, Infinity, non-finite numbers) return false
 * - Month must be in range 1-12; any value outside this range returns false
 * - Day must be in range 1-31 depending on the month
 * - February has 28 days in common years and 29 days in leap years
 * - Leap years follow the Gregorian calendar rules:
 *   - Divisible by 400: leap year
 *   - Divisible by 100: not a leap year
 *   - Divisible by 4: leap year
 *   - Otherwise: not a leap year
 * - Uses 1-based month indexing: `isExists(2024, 1, 15)` for January 15, 2024
 * - Does not throw exceptions; returns false for any invalid input
 *
 * @example
 * ```typescript
 * // Valid dates
 * isExists(2024, 2, 29);  // true - leap year, February has 29 days
 * isExists(2024, 4, 30);  // true - April has 30 days
 * isExists(2024, 12, 31); // true - December has 31 days
 *
 * // Invalid dates
 * isExists(2023, 2, 29);  // false - common year, February has only 28 days
 * isExists(2024, 2, 30);  // false - February never has 30 days
 * isExists(2024, 4, 31);  // false - April has only 30 days
 * isExists(2024, 13, 1);  // false - month must be 1-12
 * isExists(2024, 0, 1);   // false - month must be 1-12
 *
 * // Invalid input values
 * isExists(NaN, 1, 1);         // false - NaN is not a valid number
 * isExists(2024, Infinity, 1); // false - Infinity is not a valid number
 * isExists(2024.5, 1, 1);      // true - fractional year truncated to 2024
 * ```
 *
 * @preconditions
 * - year, month, and day should be valid finite numbers
 * - month should be 1-12
 * - day should be 1 to the maximum day for the given month
 *
 * @postconditions
 * - Always returns a boolean value
 * - Never throws an exception
 * - Returns false for any invalid input
 * - Immutable: does not modify any input values
 */
export declare function isExists(year: number, month: number, day: number): boolean;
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
export declare function isLeapYear(date: DateInput): boolean;
/**
 * Check if the given value is a valid Date, timestamp, or ISO 8601 string.
 *
 * This function checks if a Date object is valid (not Invalid Date), if a timestamp is a finite number,
 * or if a string is a valid ISO 8601 date string. It returns false for Invalid Date, NaN, Infinity,
 * -Infinity values, and invalid date strings.
 *
 * @param date - The Date object, timestamp (number), or ISO 8601 string to validate
 * @returns True if the date is valid, false otherwise
 *
 * @example
 * ```typescript
 * // Valid Date object
 * const result = isValid(new Date(2025, 0, 1));
 * // Returns: true
 *
 * // Valid timestamp
 * const result2 = isValid(Date.now());
 * // Returns: true
 *
 * // Zero timestamp (Unix epoch)
 * const result3 = isValid(0);
 * // Returns: true
 *
 * // Invalid Date
 * const result4 = isValid(new Date("invalid"));
 * // Returns: false
 *
 * // Invalid timestamp
 * const result5 = isValid(NaN);
 * // Returns: false
 *
 * // Valid ISO 8601 string
 * const result6 = isValid("2025-01-15");
 * // Returns: true
 *
 * // Invalid string
 * const result7 = isValid("not-a-date");
 * // Returns: false
 * ```
 *
 * @remarks
 * - Validates arguments using internal validation utilities for optimal performance
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns false for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Returns true for all finite numeric timestamps, including 0 (Unix epoch) and negative values
 * - Uses the same validation logic as other library functions for consistency
 */
export declare function isValid(date: DateInput): boolean;
export type ParseOptions = {
  locale?: Locale;
  referenceDate?: Date;
  timeZone?: string;
};
export declare function parse(dateString: string, pattern: string, options?: ParseOptions): Date;
/**
 * Create a pre-compiled parser for efficient repeated parsing.
 *
 * This function tokenizes the pattern once and returns a parser function
 * that can be used to parse multiple date strings efficiently. Useful when
 * parsing many date strings with the same pattern.
 *
 * @param pattern - The format pattern using Unicode tokens
 * @param defaultOptions - Optional default options (locale, referenceDate, timeZone)
 * @returns A function that parses date strings using the pre-compiled pattern
 * @throws TypeError if pattern is not a string, or if defaultOptions.timeZone is not a valid IANA time zone name
 *
 * @example
 * ```typescript
 * // Basic usage
 * const parseISO = createParser("yyyy-MM-dd");
 * parseISO("2024-01-15"); // Date(2024, 0, 15)
 *
 * // With default locale
 * import { ja } from "chronia/i18n";
 * const parseJP = createParser("yyyy'年'M'月'd'日'", { locale: ja });
 * parseJP("2024年1月15日"); // Date(2024, 0, 15)
 *
 * // With default reference date
 * const parseTime = createParser("HH:mm", {
 *   referenceDate: new Date(2024, 0, 1)
 * });
 * parseTime("14:30"); // Date(2024, 0, 1, 14, 30)
 *
 * // Override options per call
 * const parser = createParser("HH:mm");
 * parser("14:30", { referenceDate: new Date(2024, 5, 15) });
 * // Date(2024, 5, 15, 14, 30)
 *
 * // With a default time zone (a per-call timeZone overrides it; an invalid one returns Invalid Date)
 * const parseTokyo = createParser("yyyy-MM-dd HH:mm", { timeZone: "Asia/Tokyo" });
 * parseTokyo("2024-01-15 14:30"); // the instant 2024-01-15T05:30:00Z
 *
 * // Performance benefit with many strings
 * const parser = createParser("yyyy-MM-dd");
 * const dates = dateStrings.map(s => parser(s));
 * ```
 */
export declare function createParser(pattern: string, defaultOptions?: ParseOptions): (dateString: string, options?: ParseOptions) => Date;
/**
 * Subtract the specified number of days from the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified number of days subtracted. Fractional days are truncated toward zero.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param amount - The number of days to subtract (can be negative to add)
 * @returns A new Date object with the days subtracted, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Subtract positive days
 * const result = subDays(new Date(2025, 0, 10), 5);
 * // Returns: 2025-01-05
 *
 * // Add days (negative amount)
 * const result = subDays(new Date(2025, 0, 10), -3);
 * // Returns: 2025-01-13
 *
 * // Works with timestamps
 * const timestamp = Date.now();
 * const result = subDays(timestamp, 7);
 * // Returns: Date 7 days ago from now
 *
 * // Works with ISO 8601 strings
 * const result = subDays("2025-01-10", 5);
 * // Returns: 2025-01-05
 *
 * // Fractional amounts are truncated
 * const result = subDays(new Date(2025, 0, 5), 1.9);
 * // Returns: 2025-01-04 (1.9 truncated to 1)
 *
 * // Invalid inputs return Invalid Date
 * const result = subDays(new Date("invalid"), 5);
 * // Returns: Invalid Date
 *
 * const result = subDays(new Date(2025, 0, 1), NaN);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (1.9 → 1, -1.9 → -1)
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function subDays(date: DateInput, amount: number): Date;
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
export declare function subWeeks(date: DateInput, amount: number): Date;
/**
 * Subtract the specified number of hours from the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified number of hours subtracted. Fractional hours are truncated toward zero.
 * Minutes, seconds, and milliseconds are preserved.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param amount - The number of hours to subtract (can be negative to add)
 * @returns A new Date object with the hours subtracted, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Subtract positive hours
 * const result = subHours(new Date(2025, 0, 15, 18, 0, 0), 5);
 * // Returns: 2025-01-15 13:00:00
 *
 * // Add hours (negative amount)
 * const result = subHours(new Date(2025, 0, 15, 10, 30, 0), -3);
 * // Returns: 2025-01-15 13:30:00
 *
 * // Works with ISO 8601 strings
 * const result = subHours("2025-01-15T18:00:00", 5);
 * // Returns: 2025-01-15 13:00:00
 *
 * // Fractional amounts are truncated
 * const result = subHours(new Date(2025, 0, 15, 15, 0, 0), 1.9);
 * // Returns: 2025-01-15 14:00:00 (1.9 truncated to 1)
 *
 * // Crosses day boundary
 * const result = subHours(new Date(2025, 0, 15, 2, 0, 0), 4);
 * // Returns: 2025-01-14 22:00:00
 *
 * // Invalid inputs return Invalid Date
 * const result = subHours(new Date("invalid"), 3);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (1.9 → 1, -1.9 → -1)
 * - Preserves minutes, seconds, and milliseconds
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function subHours(date: DateInput, amount: number): Date;
/**
 * Subtract the specified number of milliseconds from the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified number of milliseconds subtracted. Fractional milliseconds are truncated toward zero.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param amount - The number of milliseconds to subtract (can be negative to add)
 * @returns A new Date object with the milliseconds subtracted, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Subtract positive milliseconds
 * const result = subMilliseconds(new Date(2020, 0, 1, 12, 0, 0, 500), 300);
 * // Returns: 2020-01-01T12:00:00.200
 *
 * // Add milliseconds (negative amount)
 * const result = subMilliseconds(new Date(2020, 0, 1, 12, 0, 0, 200), -300);
 * // Returns: 2020-01-01T12:00:00.500
 *
 * // Works with ISO 8601 strings
 * const result = subMilliseconds("2020-01-01T12:00:00.500", 300);
 * // Returns: 2020-01-01T12:00:00.200
 *
 * // Fractional amounts are truncated
 * const result = subMilliseconds(new Date(2020, 0, 1, 12, 0, 0, 100), 1.9);
 * // Returns: 2020-01-01T12:00:00.099 (1.9 truncated to 1)
 *
 * // Crossing second boundary backward
 * const result = subMilliseconds(new Date(2020, 0, 1, 12, 0, 1, 0), 1);
 * // Returns: 2020-01-01T12:00:00.999
 *
 * // Invalid inputs return Invalid Date
 * const result = subMilliseconds(new Date("invalid"), 500);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (1.9 → 1, -1.9 → -1)
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function subMilliseconds(date: DateInput, amount: number): Date;
/**
 * Subtract the specified number of minutes from the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified number of minutes subtracted. Fractional minutes are truncated toward zero.
 * Preserves seconds and milliseconds.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param amount - The number of minutes to subtract (can be negative to add)
 * @returns A new Date object with the minutes subtracted, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Subtract positive minutes
 * const result = subMinutes(new Date(2020, 0, 1, 12, 30, 0), 15);
 * // Returns: 2020-01-01T12:15:00
 *
 * // Add minutes (negative amount)
 * const result = subMinutes(new Date(2020, 0, 1, 12, 30, 0), -15);
 * // Returns: 2020-01-01T12:45:00
 *
 * // Works with ISO 8601 strings
 * const result = subMinutes("2020-01-01T12:30:00", 15);
 * // Returns: 2020-01-01T12:15:00
 *
 * // Fractional amounts are truncated
 * const result = subMinutes(new Date(2020, 0, 1, 12, 30, 0), 1.9);
 * // Returns: 2020-01-01T12:29:00 (1.9 truncated to 1)
 *
 * // Crossing hour boundary
 * const result = subMinutes(new Date(2020, 0, 1, 12, 15, 0), 30);
 * // Returns: 2020-01-01T11:45:00
 *
 * // Invalid inputs return Invalid Date
 * const result = subMinutes(new Date("invalid"), 30);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (1.9 → 1, -1.9 → -1)
 * - Preserves seconds and milliseconds
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function subMinutes(date: DateInput, amount: number): Date;
/**
 * Subtract the specified number of months from the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified number of months subtracted. Fractional months are truncated toward zero.
 * Preserves time components (hours, minutes, seconds, milliseconds). When the day of month
 * doesn't exist in the target month, the result becomes the last day of that month.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param amount - The number of months to subtract (can be negative to add)
 * @returns A new Date object with the months subtracted, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Subtract positive months
 * const result = subMonths(new Date(2020, 3, 15), 3);
 * // Returns: 2020-01-15
 *
 * // Add months (negative amount)
 * const result = subMonths(new Date(2020, 3, 15), -2);
 * // Returns: 2020-05-15
 *
 * // Works with ISO 8601 strings
 * const result = subMonths("2020-04-15", 3);
 * // Returns: 2020-01-15
 *
 * // Fractional amounts are truncated
 * const result = subMonths(new Date(2020, 3, 15), 1.9);
 * // Returns: 2020-02-15 (1.9 truncated to 1)
 *
 * // Month-end overflow handling (Mar 31 → Feb 28/29)
 * const result = subMonths(new Date(2025, 2, 31), 1);
 * // Returns: 2025-02-28 (Feb doesn't have 31 days)
 *
 * // Leap year handling
 * const result = subMonths(new Date(2024, 2, 31), 1);
 * // Returns: 2024-02-29 (2024 is a leap year)
 *
 * // Invalid inputs return Invalid Date
 * const result = subMonths(new Date("invalid"), 3);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (1.9 → 1, -1.9 → -1)
 * - Preserves time components (hours, minutes, seconds, milliseconds)
 * - Month-end overflow: if original day doesn't exist in target month, returns last day of that month
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function subMonths(date: DateInput, amount: number): Date;
/**
 * Subtract the specified number of seconds from the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified number of seconds subtracted. Fractional seconds are truncated toward zero.
 * Preserves milliseconds.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param amount - The number of seconds to subtract (can be negative to add)
 * @returns A new Date object with the seconds subtracted, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Subtract positive seconds
 * const result = subSeconds(new Date(2020, 0, 1, 12, 30, 45), 15);
 * // Returns: 2020-01-01T12:30:30
 *
 * // Add seconds (negative amount)
 * const result = subSeconds(new Date(2020, 0, 1, 12, 30, 30), -15);
 * // Returns: 2020-01-01T12:30:45
 *
 * // Works with ISO 8601 strings
 * const result = subSeconds("2020-01-01T12:30:45", 15);
 * // Returns: 2020-01-01T12:30:30
 *
 * // Fractional amounts are truncated
 * const result = subSeconds(new Date(2020, 0, 1, 12, 0, 30), 1.9);
 * // Returns: 2020-01-01T12:00:29 (1.9 truncated to 1)
 *
 * // Crossing minute boundary
 * const result = subSeconds(new Date(2020, 0, 1, 12, 31, 15), 30);
 * // Returns: 2020-01-01T12:30:45
 *
 * // Invalid inputs return Invalid Date
 * const result = subSeconds(new Date("invalid"), 30);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (1.9 → 1, -1.9 → -1)
 * - Preserves milliseconds
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function subSeconds(date: DateInput, amount: number): Date;
/**
 * Subtract the specified number of years from the given date.
 *
 * This function validates arguments before processing and returns a new Date instance
 * with the specified number of years subtracted. Fractional years are truncated toward zero.
 * Preserves month, day, and time components. When the source date is Feb 29 and the target
 * year is not a leap year, the result becomes Feb 28.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @param amount - The number of years to subtract (can be negative to add)
 * @returns A new Date object with the years subtracted, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * // Subtract positive years
 * const result = subYears(new Date(2020, 0, 15), 3);
 * // Returns: 2017-01-15
 *
 * // Add years (negative amount)
 * const result = subYears(new Date(2020, 0, 15), -3);
 * // Returns: 2023-01-15
 *
 * // Works with ISO 8601 strings
 * const result = subYears("2020-01-15", 3);
 * // Returns: 2017-01-15
 *
 * // Fractional amounts are truncated
 * const result = subYears(new Date(2020, 0, 1), 1.9);
 * // Returns: 2019-01-01 (1.9 truncated to 1)
 *
 * // Leap year to non-leap year (Feb 29 → Feb 28)
 * const result = subYears(new Date(2024, 1, 29), 1);
 * // Returns: 2023-02-28 (2023 is not a leap year)
 *
 * // Leap year to leap year (Feb 29 → Feb 29)
 * const result = subYears(new Date(2024, 1, 29), 4);
 * // Returns: 2020-02-29 (2020 is a leap year)
 *
 * // Invalid inputs return Invalid Date
 * const result = subYears(new Date("invalid"), 3);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before conversion (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Fractions are truncated using Math.trunc (1.9 → 1, -1.9 → -1)
 * - Preserves month, day, and time components (hours, minutes, seconds, milliseconds)
 * - Leap year adjustment: Feb 29 → Feb 28 when target year is not a leap year
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 */
export declare function subYears(date: DateInput, amount: number): Date;
/**
 * Truncate a date to the start of the day.
 *
 * This function sets the time to 00:00:00.000 while keeping the same date,
 * effectively removing all time components below the day level.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns A new Date object truncated to the start of the day, or Invalid Date if input is invalid
 *
 * @example
 * ```typescript
 * // Basic truncation
 * const result = truncDay(new Date(2024, 5, 15, 14, 30, 45, 123));
 * // Returns: June 15, 2024 00:00:00.000
 *
 * // Already at start of day
 * const result2 = truncDay(new Date(2024, 5, 15, 0, 0, 0, 0));
 * // Returns: June 15, 2024 00:00:00.000 (unchanged)
 *
 * // Works with timestamps
 * const timestamp = Date.now();
 * const result3 = truncDay(timestamp);
 * // Returns: Date at 00:00:00.000 of current day
 *
 * // Works with ISO 8601 strings
 * const result4 = truncDay("2024-06-15T14:30:00");
 * // Returns: June 15, 2024 00:00:00.000
 *
 * // Invalid inputs return Invalid Date
 * const result5 = truncDay(new Date("invalid"));
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 * - Preserves the date across DST transitions
 */
export declare function truncDay(date: DateInput): Date;
/**
 * Truncate a date to the start of the hour.
 *
 * This function sets the minutes, seconds, and milliseconds to 0 while keeping the same date and hour,
 * effectively removing all time components below the hour level.
 *
 * When the UTC offset changes within the hour (for example, a 30-minute DST shift),
 * the result is the later of the start of the local hour and the offset change, so it is never later than the input and stays in the input's local hour.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns A new Date object truncated to the start of the hour, or Invalid Date if input is invalid
 *
 * @example
 * ```typescript
 * // Basic truncation
 * const result = truncHour(new Date(2024, 5, 15, 14, 30, 45, 123));
 * // Returns: June 15, 2024 14:00:00.000
 *
 * // Already at start of hour
 * const result2 = truncHour(new Date(2024, 5, 15, 14, 0, 0, 0));
 * // Returns: June 15, 2024 14:00:00.000 (unchanged)
 *
 * // Works with timestamps
 * const timestamp = Date.now();
 * const result3 = truncHour(timestamp);
 * // Returns: Date at XX:00:00.000 of current hour
 *
 * // Works with ISO 8601 strings
 * const result4 = truncHour("2024-06-15T14:30:00");
 * // Returns: June 15, 2024 14:00:00.000
 *
 * // Invalid inputs return Invalid Date
 * const result5 = truncHour(new Date("invalid"));
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 * - Works correctly across all 24 hours of the day
 */
export declare function truncHour(date: DateInput): Date;
/**
 * Truncate a date to the millisecond.
 *
 * This function returns the same date without any truncation since millisecond is the smallest unit
 * supported by JavaScript Date objects. It is provided for API consistency with other truncation functions.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns A new Date object with the same value, or Invalid Date if input is invalid
 *
 * @example
 * ```typescript
 * // No truncation (millisecond is smallest unit)
 * const result = truncMillisecond(new Date(2024, 5, 15, 14, 30, 45, 123));
 * // Returns: June 15, 2024 14:30:45.123 (unchanged)
 *
 * // Returns new object with same value
 * const result2 = truncMillisecond(new Date(2024, 11, 31, 23, 59, 59, 999));
 * // Returns: December 31, 2024 23:59:59.999 (unchanged)
 *
 * // Works with timestamps
 * const timestamp = Date.now();
 * const result3 = truncMillisecond(timestamp);
 * // Returns: Date with same timestamp value
 *
 * // Works with ISO 8601 strings
 * const result4 = truncMillisecond("2024-06-15T14:30:45.123");
 * // Returns: June 15, 2024 14:30:45.123 (unchanged)
 *
 * // Invalid inputs return Invalid Date
 * const result5 = truncMillisecond(new Date("invalid"));
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 * - Provided for API consistency even though no truncation occurs
 * - Maintains millisecond precision (0-999)
 */
export declare function truncMillisecond(date: DateInput): Date;
/**
 * Truncate a date to the start of the minute.
 *
 * This function sets the seconds and milliseconds to 0 while keeping the same date, hour, and minute,
 * effectively removing all time components below the minute level.
 *
 * When the UTC offset changes within the minute (for example, a change of local mean time),
 * the result is the later of the start of the local minute and the offset change, so it is never later than the input and stays in the input's local minute.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns A new Date object truncated to the start of the minute, or Invalid Date if input is invalid
 *
 * @example
 * ```typescript
 * // Basic truncation
 * const result = truncMinute(new Date(2024, 5, 15, 14, 30, 45, 123));
 * // Returns: June 15, 2024 14:30:00.000
 *
 * // Already at start of minute
 * const result2 = truncMinute(new Date(2024, 5, 15, 14, 30, 0, 0));
 * // Returns: June 15, 2024 14:30:00.000 (unchanged)
 *
 * // Works with timestamps
 * const timestamp = Date.now();
 * const result3 = truncMinute(timestamp);
 * // Returns: Date at XX:XX:00.000 of current minute
 *
 * // Works with ISO 8601 strings
 * const result4 = truncMinute("2024-06-15T14:30:45");
 * // Returns: June 15, 2024 14:30:00.000
 *
 * // Invalid inputs return Invalid Date
 * const result5 = truncMinute(new Date("invalid"));
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 * - Works correctly across all 60 minutes of an hour
 */
export declare function truncMinute(date: DateInput): Date;
/**
 * Truncate a date to the start of the month.
 *
 * This function sets the date to the 1st day of the month at 00:00:00.000,
 * effectively removing all time components and resetting the day to 1.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns A new Date object truncated to the start of the month, or Invalid Date if input is invalid
 *
 * @example
 * ```typescript
 * // Basic truncation
 * const result = truncMonth(new Date(2024, 5, 15, 14, 30, 45, 123));
 * // Returns: June 1, 2024 00:00:00.000
 *
 * // Already at start of month
 * const result2 = truncMonth(new Date(2024, 5, 1, 0, 0, 0, 0));
 * // Returns: June 1, 2024 00:00:00.000 (unchanged)
 *
 * // Works with timestamps
 * const timestamp = Date.now();
 * const result3 = truncMonth(timestamp);
 * // Returns: Date at 1st day of current month at 00:00:00.000
 *
 * // Works with ISO 8601 strings
 * const result4 = truncMonth("2024-06-15");
 * // Returns: June 1, 2024 00:00:00.000
 *
 * // Invalid inputs return Invalid Date
 * const result5 = truncMonth(new Date("invalid"));
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 * - Handles leap years correctly (February in leap years)
 */
export declare function truncMonth(date: DateInput): Date;
/**
 * Truncate a date to the start of the second.
 *
 * This function sets the milliseconds to 0 while keeping the same date, hour, minute, and second,
 * effectively removing all time components below the second level.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns A new Date object truncated to the start of the second, or Invalid Date if input is invalid
 *
 * @example
 * ```typescript
 * // Basic truncation
 * const result = truncSecond(new Date(2024, 5, 15, 14, 30, 45, 123));
 * // Returns: June 15, 2024 14:30:45.000
 *
 * // Already at start of second
 * const result2 = truncSecond(new Date(2024, 5, 15, 14, 30, 45, 0));
 * // Returns: June 15, 2024 14:30:45.000 (unchanged)
 *
 * // Works with timestamps
 * const timestamp = Date.now();
 * const result3 = truncSecond(timestamp);
 * // Returns: Date at XX:XX:XX.000 of current second
 *
 * // Works with ISO 8601 strings
 * const result4 = truncSecond("2024-06-15T14:30:45.999");
 * // Returns: June 15, 2024 14:30:45.000
 *
 * // Invalid inputs return Invalid Date
 * const result5 = truncSecond(new Date("invalid"));
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 * - Works correctly across all 60 seconds of a minute
 */
export declare function truncSecond(date: DateInput): Date;
/**
 * Truncate a date to the start of the year.
 *
 * This function sets the date to January 1st at 00:00:00.000 of the same year,
 * effectively removing all time components and resetting the month and day to January 1st.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns A new Date object truncated to the start of the year, or Invalid Date if input is invalid
 *
 * @example
 * ```typescript
 * // Basic truncation
 * const result = truncYear(new Date(2024, 5, 15, 14, 30, 45, 123));
 * // Returns: January 1, 2024 00:00:00.000
 *
 * // Already at start of year
 * const result2 = truncYear(new Date(2024, 0, 1, 0, 0, 0, 0));
 * // Returns: January 1, 2024 00:00:00.000 (unchanged)
 *
 * // Works with timestamps
 * const timestamp = Date.now();
 * const result3 = truncYear(timestamp);
 * // Returns: Date at January 1st of current year at 00:00:00.000
 *
 * // Works with ISO 8601 strings
 * const result4 = truncYear("2024-06-15");
 * // Returns: January 1, 2024 00:00:00.000
 *
 * // Invalid inputs return Invalid Date
 * const result5 = truncYear(new Date("invalid"));
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 * - Handles leap years correctly
 */
export declare function truncYear(date: DateInput): Date;
/**
 * Calculate the difference in calendar days between two dates.
 *
 * This function calculates the number of full calendar days between two dates by
 * comparing them at midnight. Time components are ignored to ensure accurate
 * calendar day counting.
 *
 * @param dateLeft - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param dateRight - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @returns The difference in calendar days (negative if dateLeft is before dateRight), or NaN if any input is invalid
 *
 * @example
 * ```typescript
 * // Basic calendar day difference
 * const result = diffDays(new Date(2024, 5, 15), new Date(2024, 5, 14));
 * // Returns: 1
 *
 * // Time components are ignored (same calendar day)
 * const result = diffDays(new Date(2024, 5, 15, 23, 59), new Date(2024, 5, 15, 0, 0));
 * // Returns: 0
 *
 * // Works with timestamps
 * const timestamp1 = new Date(2024, 5, 20).getTime();
 * const timestamp2 = new Date(2024, 5, 15).getTime();
 * const result = diffDays(timestamp1, timestamp2);
 * // Returns: 5
 *
 * // Works with ISO 8601 strings
 * const result = diffDays("2024-06-20", "2024-06-15");
 * // Returns: 5
 *
 * // Negative result when first date is earlier
 * const result = diffDays(new Date(2024, 5, 10), new Date(2024, 5, 15));
 * // Returns: -5
 *
 * // Invalid inputs return NaN
 * const result = diffDays(new Date("invalid"), new Date(2024, 5, 15));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Compares dates at midnight for accurate calendar day counting
 * - Time components (hours, minutes, seconds, milliseconds) are ignored
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity
 * - Handles leap years, month boundaries, and year boundaries correctly
 * - Uses Math.round to ensure integer results
 */
export declare function diffDays(dateLeft: DateInput, dateRight: DateInput): number;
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
export declare function diffWeeks(dateLeft: DateInput, dateRight: DateInput, options?: WeekOptions): number;
/**
 * Calculate the difference in local hours between two dates.
 *
 * This function counts the local hour starts (as returned by `truncHour`)
 * between two dates. Minutes, seconds, and milliseconds are ignored.
 *
 * @param dateLeft - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param dateRight - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @returns The number of local hour starts between the dates (negative if dateLeft is before dateRight), or NaN if any input is invalid
 *
 * @example
 * ```typescript
 * // Basic hour difference
 * const result = diffHours(new Date(2024, 5, 15, 14, 30), new Date(2024, 5, 15, 12, 0));
 * // Returns: 2
 *
 * // Minutes/seconds are ignored (same hour)
 * const result = diffHours(new Date(2024, 5, 15, 14, 59), new Date(2024, 5, 15, 14, 0));
 * // Returns: 0
 *
 * // Works with timestamps
 * const timestamp1 = new Date(2024, 5, 15, 16, 0).getTime();
 * const timestamp2 = new Date(2024, 5, 15, 14, 0).getTime();
 * const result = diffHours(timestamp1, timestamp2);
 * // Returns: 2
 *
 * // Works with ISO 8601 strings
 * const result = diffHours("2024-06-15T16:00:00", "2024-06-15T14:00:00");
 * // Returns: 2
 *
 * // Negative result when first date is earlier
 * const result = diffHours(new Date(2024, 5, 15, 10, 30), new Date(2024, 5, 15, 14, 30));
 * // Returns: -4
 *
 * // Invalid inputs return NaN
 * const result = diffHours(new Date("invalid"), new Date(2024, 5, 15, 14, 0));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Compares dates at the start of each hour for accurate hour counting
 * - Minutes, seconds, and milliseconds are ignored
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity
 * - Handles day, month, and year boundaries correctly
 * - Counts local hour starts, so a local hour shortened by a UTC offset change counts as a full hour
 */
export declare function diffHours(dateLeft: DateInput, dateRight: DateInput): number;
/**
 * Calculate the difference in milliseconds between two dates.
 *
 * This function calculates the exact difference in milliseconds between two dates.
 * This is the most precise time difference calculation available, equivalent to
 * subtracting the results of getTime().
 *
 * @param dateLeft - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param dateRight - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @returns The difference in milliseconds (negative if dateLeft is before dateRight), or NaN if any input is invalid
 *
 * @example
 * ```typescript
 * // Basic millisecond difference
 * const result = diffMilliseconds(new Date(2024, 5, 15, 14, 30, 45, 500), new Date(2024, 5, 15, 14, 30, 45, 100));
 * // Returns: 400
 *
 * // Exact same time returns 0
 * const result = diffMilliseconds(new Date(2024, 5, 15, 14, 30, 45, 123), new Date(2024, 5, 15, 14, 30, 45, 123));
 * // Returns: 0
 *
 * // Works with timestamps
 * const timestamp1 = new Date(2024, 5, 15, 14, 30, 46, 0).getTime();
 * const timestamp2 = new Date(2024, 5, 15, 14, 30, 45, 0).getTime();
 * const result = diffMilliseconds(timestamp1, timestamp2);
 * // Returns: 1000
 *
 * // Works with ISO 8601 strings
 * const result = diffMilliseconds("2024-06-15T14:30:46.000Z", "2024-06-15T14:30:45.000Z");
 * // Returns: 1000
 *
 * // Negative result when first date is earlier
 * const result = diffMilliseconds(new Date(2024, 5, 15, 14, 30, 45, 100), new Date(2024, 5, 15, 14, 30, 45, 500));
 * // Returns: -400
 *
 * // Invalid inputs return NaN
 * const result = diffMilliseconds(new Date("invalid"), new Date(2024, 5, 15, 14, 30, 45, 0));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Returns exact millisecond difference (no rounding or truncation)
 * - Equivalent to: dateLeft.getTime() - dateRight.getTime()
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity
 * - Most precise time difference function in the library
 * - Useful for performance measurements and precise time calculations
 */
export declare function diffMilliseconds(dateLeft: DateInput, dateRight: DateInput): number;
/**
 * Calculate the difference in local minutes between two dates.
 *
 * This function counts the local minute starts (as returned by `truncMinute`)
 * between two dates. Seconds and milliseconds are ignored.
 *
 * @param dateLeft - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param dateRight - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @returns The number of local minute starts between the dates (negative if dateLeft is before dateRight), or NaN if any input is invalid
 *
 * @example
 * ```typescript
 * // Basic minute difference
 * const result = diffMinutes(new Date(2024, 5, 15, 14, 30), new Date(2024, 5, 15, 14, 28));
 * // Returns: 2
 *
 * // Seconds are ignored (same minute)
 * const result = diffMinutes(new Date(2024, 5, 15, 14, 30, 59), new Date(2024, 5, 15, 14, 30, 0));
 * // Returns: 0
 *
 * // Works with timestamps
 * const timestamp1 = new Date(2024, 5, 15, 15, 0).getTime();
 * const timestamp2 = new Date(2024, 5, 15, 14, 45).getTime();
 * const result = diffMinutes(timestamp1, timestamp2);
 * // Returns: 15
 *
 * // Works with ISO 8601 strings
 * const result = diffMinutes("2024-06-15T15:00:00", "2024-06-15T14:45:00");
 * // Returns: 15
 *
 * // Negative result when first date is earlier
 * const result = diffMinutes(new Date(2024, 5, 15, 14, 25), new Date(2024, 5, 15, 14, 30));
 * // Returns: -5
 *
 * // Invalid inputs return NaN
 * const result = diffMinutes(new Date("invalid"), new Date(2024, 5, 15, 14, 30));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Compares dates at the start of each minute for accurate minute counting
 * - Seconds and milliseconds are ignored
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity
 * - Handles hour, day, month, and year boundaries correctly
 * - Counts local minute starts, so a local minute shortened by a UTC offset change counts as a full minute
 */
export declare function diffMinutes(dateLeft: DateInput, dateRight: DateInput): number;
/**
 * Calculate the difference in calendar months between two dates.
 *
 * This function calculates the number of full calendar months between two dates.
 * Only year and month values are considered; days and time components are ignored.
 *
 * @param dateLeft - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param dateRight - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @returns The difference in calendar months (negative if dateLeft is before dateRight), or NaN if any input is invalid
 *
 * @example
 * ```typescript
 * // Basic month difference
 * const result = diffMonths(new Date(2024, 5, 15), new Date(2024, 2, 1));
 * // Returns: 3
 *
 * // Days are ignored (same month)
 * const result = diffMonths(new Date(2024, 5, 30), new Date(2024, 5, 1));
 * // Returns: 0
 *
 * // Works with timestamps
 * const timestamp1 = new Date(2025, 2, 1).getTime();
 * const timestamp2 = new Date(2024, 2, 31).getTime();
 * const result = diffMonths(timestamp1, timestamp2);
 * // Returns: 12
 *
 * // Works with ISO 8601 strings
 * const result = diffMonths("2025-03-01", "2024-03-31");
 * // Returns: 12
 *
 * // Negative result when first date is earlier
 * const result = diffMonths(new Date(2024, 2, 15), new Date(2024, 5, 15));
 * // Returns: -3
 *
 * // Invalid inputs return NaN
 * const result = diffMonths(new Date("invalid"), new Date(2024, 5, 15));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Considers only year and month values for calculation
 * - Days and time components (hours, minutes, seconds, milliseconds) are ignored
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity
 * - Handles year boundaries correctly
 * - Calculation: (yearDiff * 12) + monthDiff
 */
export declare function diffMonths(dateLeft: DateInput, dateRight: DateInput): number;
/**
 * Calculate the difference in complete seconds between two dates.
 *
 * This function calculates the number of complete seconds between two dates by
 * comparing them at the start of each second. Milliseconds are ignored to
 * ensure accurate second counting.
 *
 * @param dateLeft - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param dateRight - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @returns The difference in complete seconds (negative if dateLeft is before dateRight), or NaN if any input is invalid
 *
 * @example
 * ```typescript
 * // Basic second difference
 * const result = diffSeconds(new Date(2024, 5, 15, 14, 30, 45), new Date(2024, 5, 15, 14, 30, 43));
 * // Returns: 2
 *
 * // Milliseconds are ignored (same second)
 * const result = diffSeconds(new Date(2024, 5, 15, 14, 30, 45, 999), new Date(2024, 5, 15, 14, 30, 45, 0));
 * // Returns: 0
 *
 * // Works with timestamps
 * const timestamp1 = new Date(2024, 5, 15, 14, 31, 0).getTime();
 * const timestamp2 = new Date(2024, 5, 15, 14, 30, 30).getTime();
 * const result = diffSeconds(timestamp1, timestamp2);
 * // Returns: 30
 *
 * // Works with ISO 8601 strings
 * const result = diffSeconds("2024-06-15T14:31:00", "2024-06-15T14:30:30");
 * // Returns: 30
 *
 * // Negative result when first date is earlier
 * const result = diffSeconds(new Date(2024, 5, 15, 14, 30, 40), new Date(2024, 5, 15, 14, 30, 45));
 * // Returns: -5
 *
 * // Invalid inputs return NaN
 * const result = diffSeconds(new Date("invalid"), new Date(2024, 5, 15, 14, 30, 45));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Compares dates at the start of each second for accurate second counting
 * - Milliseconds are ignored
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity
 * - Handles minute, hour, day, month, and year boundaries correctly
 * - Uses Math.round to ensure integer results
 */
export declare function diffSeconds(dateLeft: DateInput, dateRight: DateInput): number;
/**
 * Calculate the difference in calendar years between two dates.
 *
 * This function calculates the number of full calendar years between two dates.
 * Only year values are considered; months, days, and time components are ignored.
 *
 * @param dateLeft - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param dateRight - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @returns The difference in calendar years (negative if dateLeft is before dateRight), or NaN if any input is invalid
 *
 * @example
 * ```typescript
 * // Basic year difference
 * const result = diffYears(new Date(2024, 0, 1), new Date(2020, 11, 31));
 * // Returns: 4
 *
 * // Months/days are ignored (same year)
 * const result = diffYears(new Date(2024, 11, 31), new Date(2024, 0, 1));
 * // Returns: 0
 *
 * // Works with timestamps
 * const timestamp1 = new Date(2025, 0, 1).getTime();
 * const timestamp2 = new Date(2020, 0, 1).getTime();
 * const result = diffYears(timestamp1, timestamp2);
 * // Returns: 5
 *
 * // Works with ISO 8601 strings
 * const result = diffYears("2025-01-01", "2020-01-01");
 * // Returns: 5
 *
 * // Negative result when first date is earlier
 * const result = diffYears(new Date(2020, 5, 15), new Date(2024, 5, 15));
 * // Returns: -4
 *
 * // Invalid inputs return NaN
 * const result = diffYears(new Date("invalid"), new Date(2024, 5, 15));
 * // Returns: NaN
 * ```
 *
 * @remarks
 * - Considers only year values for calculation
 * - Months, days, and time components (hours, minutes, seconds, milliseconds) are ignored
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns NaN for: Invalid Date, NaN, Infinity, -Infinity
 * - Handles century and millennium boundaries correctly
 * - Calculation: dateLeft.getFullYear() - dateRight.getFullYear()
 */
export declare function diffYears(dateLeft: DateInput, dateRight: DateInput): number;
/**
 * Get the end of the month for the given date.
 *
 * This function returns a new Date object set to the last day of the month at 23:59:59.999
 * for the given date. The year and month remain the same while the day is set to the last day
 * of that month and all time components are set to their maximum values. Automatically handles
 * different month lengths and leap years.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns A new Date object set to the last day of the month at 23:59:59.999, or Invalid Date if input is invalid
 *
 * @example
 * ```typescript
 * // Get end of month from mid-month
 * const result = endOfMonth(new Date(2024, 5, 15, 14, 30, 45));
 * // Returns: June 30, 2024 23:59:59.999 (30 days)
 *
 * // Works with first day of month
 * const result2 = endOfMonth(new Date(2024, 0, 1, 0, 0, 0));
 * // Returns: January 31, 2024 23:59:59.999 (31 days)
 *
 * // Works with timestamps
 * const timestamp = Date.now();
 * const result3 = endOfMonth(timestamp);
 * // Returns: Last day of current month at 23:59:59.999
 *
 * // Works with ISO 8601 strings
 * const result4 = endOfMonth("2024-02-15");
 * // Returns: February 29, 2024 23:59:59.999 (leap year)
 *
 * // Invalid inputs return Invalid Date
 * const result5 = endOfMonth(-Infinity);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 * - Automatically handles different month lengths (28, 29, 30, or 31 days)
 * - Correctly handles leap years for February
 */
export declare function endOfMonth(date: DateInput): Date;
/**
 * Get the start of the month for the given date.
 *
 * This function returns a new Date object set to the first day of the month at 00:00:00.000
 * for the given date. The year and month remain the same while the day is set to 1 and
 * all time components are reset to zero.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns A new Date object set to the first day of the month at 00:00:00.000, or Invalid Date if input is invalid
 *
 * @example
 * ```typescript
 * // Get start of month from mid-month
 * const result = startOfMonth(new Date(2024, 5, 15, 14, 30, 45));
 * // Returns: June 1, 2024 00:00:00.000
 *
 * // Works with last day of month
 * const result2 = startOfMonth(new Date(2024, 5, 30, 23, 59, 59));
 * // Returns: June 1, 2024 00:00:00.000
 *
 * // Works with timestamps
 * const timestamp = Date.now();
 * const result3 = startOfMonth(timestamp);
 * // Returns: First day of current month at 00:00:00.000
 *
 * // Works with ISO 8601 strings
 * const result4 = startOfMonth("2024-06-15");
 * // Returns: June 1, 2024 00:00:00.000
 *
 * // Invalid inputs return Invalid Date
 * const result5 = startOfMonth(NaN);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 * - Sets day to 1 and resets hours, minutes, seconds, and milliseconds to 0
 */
export declare function startOfMonth(date: DateInput): Date;
/**
 * Get the end of the year for the given date.
 *
 * This function returns a new Date object set to December 31st at 23:59:59.999 of the same year
 * for the given date. The year remains the same while the month is set to December (11), the day
 * to 31, and all time components are set to their maximum values.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns A new Date object set to December 31st at 23:59:59.999, or Invalid Date if input is invalid
 *
 * @example
 * ```typescript
 * // Get end of year from mid-year
 * const result = endOfYear(new Date(2024, 5, 15, 14, 30, 45));
 * // Returns: December 31, 2024 23:59:59.999
 *
 * // Works with first day of year
 * const result2 = endOfYear(new Date(2024, 0, 1, 0, 0, 0));
 * // Returns: December 31, 2024 23:59:59.999
 *
 * // Works with timestamps
 * const timestamp = Date.now();
 * const result3 = endOfYear(timestamp);
 * // Returns: December 31st of current year at 23:59:59.999
 *
 * // Works with ISO 8601 strings
 * const result4 = endOfYear("2024-06-15");
 * // Returns: December 31, 2024 23:59:59.999
 *
 * // Invalid inputs return Invalid Date
 * const result5 = endOfYear(new Date("invalid"));
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 * - Sets month to 11 (December), day to 31, hours to 23, minutes to 59, seconds to 59, and milliseconds to 999
 */
export declare function endOfYear(date: DateInput): Date;
/**
 * Get the start of the year for the given date.
 *
 * This function returns a new Date object set to January 1st at 00:00:00.000 of the same year
 * for the given date. The year remains the same while the month is set to January (0), the day
 * to 1, and all time components are reset to zero.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns A new Date object set to January 1st at 00:00:00.000, or Invalid Date if input is invalid
 *
 * @example
 * ```typescript
 * // Get start of year from mid-year
 * const result = startOfYear(new Date(2024, 5, 15, 14, 30, 45));
 * // Returns: January 1, 2024 00:00:00.000
 *
 * // Works with last day of year
 * const result2 = startOfYear(new Date(2024, 11, 31, 23, 59, 59));
 * // Returns: January 1, 2024 00:00:00.000
 *
 * // Works with timestamps
 * const timestamp = Date.now();
 * const result3 = startOfYear(timestamp);
 * // Returns: January 1st of current year at 00:00:00.000
 *
 * // Works with ISO 8601 strings
 * const result4 = startOfYear("2024-06-15");
 * // Returns: January 1, 2024 00:00:00.000
 *
 * // Invalid inputs return Invalid Date
 * const result5 = startOfYear(Infinity);
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 * - Sets month to 0 (January), day to 1, and resets hours, minutes, seconds, and milliseconds to 0
 */
export declare function startOfYear(date: DateInput): Date;
/**
 * Get the end of the day for the given date.
 *
 * This function returns a new Date object set to the last moment of the day (23:59:59.999)
 * for the given date. The date remains the same while all time components are set to their
 * maximum values.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns A new Date object set to 23:59:59.999 of the same date, or Invalid Date if input is invalid
 *
 * @example
 * ```typescript
 * // Get end of day from afternoon
 * const result = endOfDay(new Date(2024, 5, 15, 14, 30, 45, 123));
 * // Returns: June 15, 2024 23:59:59.999
 *
 * // Works with start of day time
 * const result2 = endOfDay(new Date(2024, 5, 15, 0, 0, 0, 0));
 * // Returns: June 15, 2024 23:59:59.999
 *
 * // Works with timestamps
 * const timestamp = Date.now();
 * const result3 = endOfDay(timestamp);
 * // Returns: End of today (23:59:59.999)
 *
 * // Works with ISO 8601 strings
 * const result4 = endOfDay("2024-06-15");
 * // Returns: June 15, 2024 23:59:59.999
 *
 * // Invalid inputs return Invalid Date
 * const result5 = endOfDay(new Date(NaN));
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 * - Sets hours to 23, minutes to 59, seconds to 59, and milliseconds to 999
 */
export declare function endOfDay(date: DateInput): Date;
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
export declare function endOfWeek(date: DateInput, options?: WeekOptions): Date;
/**
 * Get the start of the day for the given date.
 *
 * This function returns a new Date object set to the beginning of the day (00:00:00.000)
 * for the given date. The date remains the same while all time components are reset to zero.
 *
 * @param date - The base date as a Date object, timestamp (number), or ISO 8601 string
 * @returns A new Date object set to 00:00:00.000 of the same date, or Invalid Date if input is invalid
 *
 * @example
 * ```typescript
 * // Get start of day from afternoon
 * const result = startOfDay(new Date(2024, 5, 15, 14, 30, 45, 123));
 * // Returns: June 15, 2024 00:00:00.000
 *
 * // Works with end of day time
 * const result2 = startOfDay(new Date(2024, 5, 15, 23, 59, 59, 999));
 * // Returns: June 15, 2024 00:00:00.000
 *
 * // Works with timestamps
 * const timestamp = Date.now();
 * const result3 = startOfDay(timestamp);
 * // Returns: Start of today (00:00:00.000)
 *
 * // Works with ISO 8601 strings
 * const result4 = startOfDay("2024-06-15T14:30:00");
 * // Returns: June 15, 2024 00:00:00.000
 *
 * // Invalid inputs return Invalid Date
 * const result5 = startOfDay(new Date("invalid"));
 * // Returns: Invalid Date
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Returns Invalid Date for: Invalid Date, NaN, Infinity, -Infinity, invalid strings
 * - Always returns a new Date instance (does not mutate input)
 * - Preserves the date while resetting hours, minutes, seconds, and milliseconds to 0
 */
export declare function startOfDay(date: DateInput): Date;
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
export declare function startOfWeek(date: DateInput, options?: WeekOptions): Date;
/**
 * Check if two dates are in the same calendar year.
 *
 * This function compares two dates and returns true if they fall within the same calendar year,
 * regardless of month, day, or time components.
 *
 * @param dateLeft - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param dateRight - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @returns True if both dates are in the same year, false otherwise or if either date is invalid
 *
 * @example
 * ```typescript
 * // Same year, different months
 * const result = isSameYear(new Date(2024, 0, 1), new Date(2024, 11, 31));
 * // Returns: true
 *
 * // Different years
 * const result2 = isSameYear(new Date(2024, 11, 31), new Date(2025, 0, 1));
 * // Returns: false
 *
 * // Same year, different times
 * const result3 = isSameYear(
 *   new Date(2024, 5, 15, 14, 30),
 *   new Date(2024, 8, 20, 9, 45)
 * );
 * // Returns: true
 *
 * // Works with timestamps
 * const result4 = isSameYear(Date.now(), Date.now());
 * // Returns: true
 *
 * // Invalid dates return false
 * const result5 = isSameYear(new Date("invalid"), new Date(2024, 0, 1));
 * // Returns: false
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Returns false for any invalid input (Invalid Date, NaN, Infinity, -Infinity)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Ignores month, day, and time components in the comparison
 * - Uses diffYears internally to determine if the year difference is zero
 * - Handles leap years, BC dates, and century boundaries correctly
 */
export declare function isSameYear(dateLeft: DateInput, dateRight: DateInput): boolean;
/**
 * Check if two dates are in the same calendar month and year.
 *
 * This function compares two dates and returns true if they fall within the same calendar month
 * and year, regardless of day or time components.
 *
 * @param dateLeft - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param dateRight - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @returns True if both dates are in the same month and year, false otherwise or if either date is invalid
 *
 * @example
 * ```typescript
 * // Same month and year, different days
 * const result = isSameMonth(new Date(2024, 5, 1), new Date(2024, 5, 30));
 * // Returns: true
 *
 * // Different months
 * const result2 = isSameMonth(new Date(2024, 5, 30), new Date(2024, 6, 1));
 * // Returns: false
 *
 * // Same month and year, different times
 * const result3 = isSameMonth(
 *   new Date(2024, 5, 15, 14, 30),
 *   new Date(2024, 5, 20, 9, 45)
 * );
 * // Returns: true
 *
 * // Same month, different years
 * const result4 = isSameMonth(new Date(2024, 5, 15), new Date(2023, 5, 15));
 * // Returns: false (different years)
 *
 * // Invalid dates return false
 * const result5 = isSameMonth(new Date("invalid"), new Date(2024, 5, 1));
 * // Returns: false
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Returns false for any invalid input (Invalid Date, NaN, Infinity, -Infinity)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Ignores day and time components in the comparison
 * - Requires both month AND year to match (June 2024 ≠ June 2023)
 * - Uses diffMonths internally to determine if the month difference is zero
 * - Handles month boundaries and leap years correctly
 */
export declare function isSameMonth(dateLeft: DateInput, dateRight: DateInput): boolean;
/**
 * Check if two dates are on the same calendar day.
 *
 * This function compares two dates and returns true if they fall on the same calendar day,
 * regardless of time components.
 *
 * @param dateLeft - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param dateRight - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @returns True if both dates are on the same day, false otherwise or if either date is invalid
 *
 * @example
 * ```typescript
 * // Same day, different times
 * const result = isSameDay(
 *   new Date(2024, 5, 15, 0, 0),
 *   new Date(2024, 5, 15, 23, 59)
 * );
 * // Returns: true
 *
 * // Different days
 * const result2 = isSameDay(
 *   new Date(2024, 5, 15, 23, 59),
 *   new Date(2024, 5, 16, 0, 0)
 * );
 * // Returns: false
 *
 * // Same day, different times (with seconds)
 * const result3 = isSameDay(
 *   new Date(2024, 5, 15, 14, 30, 45),
 *   new Date(2024, 5, 15, 9, 15, 20)
 * );
 * // Returns: true
 *
 * // Works with timestamps
 * const today = new Date(2024, 5, 15);
 * const result4 = isSameDay(today.getTime(), today);
 * // Returns: true
 *
 * // Invalid dates return false
 * const result5 = isSameDay(new Date("invalid"), new Date(2024, 5, 15));
 * // Returns: false
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Returns false for any invalid input (Invalid Date, NaN, Infinity, -Infinity)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Ignores hour, minute, second, and millisecond components in the comparison
 * - Compares based on local timezone calendar day
 * - Uses diffDays internally to determine if the day difference is zero
 * - Handles DST transitions and leap years correctly
 */
export declare function isSameDay(dateLeft: DateInput, dateRight: DateInput): boolean;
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
export declare function isSameWeek(dateLeft: DateInput, dateRight: DateInput, options?: WeekOptions): boolean;
/**
 * Check if two dates are in the same hour.
 *
 * This function compares two dates and returns true if they fall within the same hour,
 * regardless of minutes, seconds, or milliseconds.
 *
 * @param dateLeft - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param dateRight - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @returns True if both dates are in the same hour, false otherwise or if either date is invalid
 *
 * @example
 * ```typescript
 * // Same hour, different minutes
 * const result = isSameHour(
 *   new Date(2024, 5, 15, 14, 0, 0),
 *   new Date(2024, 5, 15, 14, 59, 59)
 * );
 * // Returns: true
 *
 * // Different hours
 * const result2 = isSameHour(
 *   new Date(2024, 5, 15, 14, 59, 59),
 *   new Date(2024, 5, 15, 15, 0, 0)
 * );
 * // Returns: false
 *
 * // Same hour, different minutes and seconds
 * const result3 = isSameHour(
 *   new Date(2024, 5, 15, 14, 30, 45),
 *   new Date(2024, 5, 15, 14, 15, 20)
 * );
 * // Returns: true
 *
 * // Same hour of day, different days
 * const result4 = isSameHour(
 *   new Date(2024, 5, 15, 14, 30),
 *   new Date(2024, 5, 16, 14, 30)
 * );
 * // Returns: false (different days)
 *
 * // Invalid dates return false
 * const result5 = isSameHour(new Date("invalid"), new Date(2024, 5, 15, 14, 0));
 * // Returns: false
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Returns false for any invalid input (Invalid Date, NaN, Infinity, -Infinity)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Ignores minute, second, and millisecond components in the comparison
 * - Requires year, month, day, AND hour to match
 * - Compares both dates truncated to the start of their local hour
 * - Handles DST transitions correctly
 */
export declare function isSameHour(dateLeft: DateInput, dateRight: DateInput): boolean;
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
export declare function isSameMinute(dateLeft: DateInput, dateRight: DateInput): boolean;
/**
 * Check if two dates are in the same second.
 *
 * This function compares two dates and returns true if they fall within the same second,
 * regardless of milliseconds.
 *
 * @param dateLeft - The first date as a Date object, timestamp (number), or ISO 8601 string
 * @param dateRight - The second date as a Date object, timestamp (number), or ISO 8601 string
 * @returns True if both dates are in the same second, false otherwise or if either date is invalid
 *
 * @example
 * ```typescript
 * // Same second, different milliseconds
 * const result = isSameSecond(
 *   new Date(2024, 5, 15, 14, 30, 45, 0),
 *   new Date(2024, 5, 15, 14, 30, 45, 999)
 * );
 * // Returns: true
 *
 * // Different seconds
 * const result2 = isSameSecond(
 *   new Date(2024, 5, 15, 14, 30, 45, 999),
 *   new Date(2024, 5, 15, 14, 30, 46, 0)
 * );
 * // Returns: false
 *
 * // Same second, different milliseconds
 * const result3 = isSameSecond(
 *   new Date(2024, 5, 15, 14, 30, 45, 123),
 *   new Date(2024, 5, 15, 14, 30, 45, 456)
 * );
 * // Returns: true
 *
 * // Same second of minute, different minutes
 * const result4 = isSameSecond(
 *   new Date(2024, 5, 15, 14, 30, 45),
 *   new Date(2024, 5, 15, 14, 31, 45)
 * );
 * // Returns: false (different minutes)
 *
 * // Invalid dates return false
 * const result5 = isSameSecond(new Date("invalid"), new Date(2024, 5, 15, 14, 30, 45));
 * // Returns: false
 * ```
 *
 * @remarks
 * - Validates arguments before processing (consistent with library patterns)
 * - Returns false for any invalid input (Invalid Date, NaN, Infinity, -Infinity)
 * - Accepts Date objects, numeric timestamps, and ISO 8601 strings
 * - Ignores millisecond component in the comparison
 * - Requires year, month, day, hour, minute, AND second to match
 * - Uses diffSeconds internally to determine if the second difference is zero
 * - Handles DST transitions correctly
 */
export declare function isSameSecond(dateLeft: DateInput, dateRight: DateInput): boolean;
/**
 * Return the earliest (minimum) date from the given dates.
 *
 * Takes one or more Date objects, timestamps, or ISO 8601 strings and returns the earliest one.
 * If any date is invalid, returns an Invalid Date.
 *
 * @param dates - One or more dates, timestamps, or ISO 8601 strings to compare
 * @returns The earliest date, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * const date1 = new Date(2024, 5, 15); // June 15, 2024
 * const date2 = new Date(2024, 5, 10); // June 10, 2024
 * const date3 = new Date(2024, 5, 20); // June 20, 2024
 * const earliest = min(date1, date2, date3); // June 10, 2024
 *
 * const timestamp1 = Date.now();
 * const timestamp2 = timestamp1 + 1000;
 * const minTimestamp = min(timestamp1, timestamp2); // earlier timestamp
 *
 * const mixed = min(new Date(2024, 5, 15), 1718409600000); // mixed Date and timestamp
 *
 * // Works with ISO 8601 strings
 * const minString = min("2024-06-15", "2024-06-10", "2024-06-20"); // June 10, 2024
 *
 * const invalidDate = new Date('invalid');
 * const validDate = new Date(2024, 5, 15);
 * const minResult = min(invalidDate, validDate); // Invalid Date
 * ```
 */
export declare function min(...dates: DateInput[]): Date;
/**
 * Return the latest (maximum) date from the given dates.
 *
 * Takes one or more Date objects, timestamps, or ISO 8601 strings and returns the latest one.
 * If any date is invalid, returns an Invalid Date.
 *
 * @param dates - One or more dates, timestamps, or ISO 8601 strings to compare
 * @returns The latest date, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * const date1 = new Date(2024, 5, 15); // June 15, 2024
 * const date2 = new Date(2024, 5, 10); // June 10, 2024
 * const date3 = new Date(2024, 5, 20); // June 20, 2024
 * const latest = max(date1, date2, date3); // June 20, 2024
 *
 * const timestamp1 = Date.now();
 * const timestamp2 = timestamp1 + 1000;
 * const maxTimestamp = max(timestamp1, timestamp2); // later timestamp
 *
 * const mixed = max(new Date(2024, 5, 15), 1718409600000); // mixed Date and timestamp
 *
 * // Works with ISO 8601 strings
 * const maxString = max("2024-06-15", "2024-06-10", "2024-06-20"); // June 20, 2024
 *
 * const invalidDate = new Date('invalid');
 * const validDate = new Date(2024, 5, 15);
 * const maxResult = max(invalidDate, validDate); // Invalid Date
 * ```
 */
export declare function max(...dates: DateInput[]): Date;
/**
 * Get the current date and time.
 *
 * Returns a new Date object representing the current moment.
 * This function provides a consistent way to get the current time
 * across the chronia library ecosystem.
 *
 * @returns {Date} Current date and time as Date object
 *
 * @example
 * ```typescript
 * import { now } from 'chronia';
 *
 * const currentTime = now();
 * console.log(currentTime); // 2025-01-21T10:30:45.123Z
 *
 * // Use with other chronia functions
 * const tomorrow = addDays(now(), 1);
 * const oneHourAgo = subHours(now(), 1);
 * const formatted = format(now(), 'yyyy-MM-dd HH:mm:ss');
 * ```
 */
export declare function now(): Date;
/**
 * Clamp a date within a specified range.
 *
 * Takes a date and ensures it falls within the specified minimum and maximum bounds.
 * If the date is before the minimum, returns the minimum.
 * If the date is after the maximum, returns the maximum.
 * If any date is invalid, returns an Invalid Date.
 *
 * @param date - The date to clamp (Date object, timestamp, or ISO 8601 string)
 * @param minDate - The minimum allowed date (Date object, timestamp, or ISO 8601 string)
 * @param maxDate - The maximum allowed date (Date object, timestamp, or ISO 8601 string)
 * @returns The clamped date, or Invalid Date if any input is invalid
 *
 * @example
 * ```typescript
 * const minDate = new Date(2024, 5, 10); // June 10, 2024
 * const maxDate = new Date(2024, 5, 20); // June 20, 2024
 *
 * const earlyDate = new Date(2024, 5, 5); // June 5, 2024
 * const clampedEarly = clamp(earlyDate, minDate, maxDate); // June 10, 2024
 *
 * const lateDate = new Date(2024, 5, 25); // June 25, 2024
 * const clampedLate = clamp(lateDate, minDate, maxDate); // June 20, 2024
 *
 * const normalDate = new Date(2024, 5, 15); // June 15, 2024
 * const clampedNormal = clamp(normalDate, minDate, maxDate); // June 15, 2024
 *
 * // Works with timestamps too
 * const timestamp = Date.now();
 * const minTimestamp = timestamp - 1000;
 * const maxTimestamp = timestamp + 1000;
 * const clampedTimestamp = clamp(timestamp, minTimestamp, maxTimestamp);
 *
 * // Works with ISO 8601 strings
 * const clampedString = clamp("2024-06-05", "2024-06-10", "2024-06-20"); // June 10, 2024
 *
 * // Returns Invalid Date if any input is invalid
 * const invalidDate = new Date('invalid');
 * const validMin = new Date(2024, 5, 10);
 * const validMax = new Date(2024, 5, 20);
 * const result = clamp(invalidDate, validMin, validMax); // Invalid Date
 * ```
 */
export declare function clamp(date: DateInput, minDate: DateInput, maxDate: DateInput): Date;
/**
 * Compare two Date objects, timestamps, or ISO 8601 strings chronologically with configurable sort order.
 *
 * @param date1 - The first Date object, timestamp, or ISO 8601 string to compare
 * @param date2 - The second Date object, timestamp, or ISO 8601 string to compare
 * @param options - Comparison options with default { order: "ASC" }
 * @returns -1 if date1 < date2, 1 if date1 > date2, 0 if equal (adjusted for order)
 *          Returns NaN if inputs are invalid
 *
 * @example
 * // Compare Date objects with default ascending order
 * compare(new Date('2024-01-01'), new Date('2024-01-02')); // -1 (ascending)
 * compare(new Date('2024-01-01'), new Date('2024-01-01')); // 0 (equal)
 *
 * @example
 * // Compare with explicit descending order
 * compare(new Date('2024-01-01'), new Date('2024-01-02'), { order: 'DESC' }); // 1 (descending)
 *
 * @example
 * // Compare timestamps
 * const timestamp1 = new Date('2024-01-01').getTime();
 * const timestamp2 = new Date('2024-01-02').getTime();
 * compare(timestamp1, timestamp2); // -1 (ascending)
 * compare(timestamp1, timestamp2, { order: 'DESC' }); // 1 (descending)
 *
 * @example
 * // Compare ISO 8601 strings
 * compare("2024-01-01", "2024-01-02"); // -1 (ascending)
 * compare("2024-01-02", "2024-01-01", { order: 'DESC' }); // -1 (descending)
 *
 * @example
 * // Compare mixed Date and timestamp inputs
 * compare(new Date('2024-01-01'), new Date('2024-01-02').getTime()); // -1
 * compare(timestamp1, new Date('2024-01-02')); // -1
 *
 * @example
 * // Sort dates in ascending order (default)
 * dates.sort(compare);
 *
 * @example
 * // Sort dates in descending order
 * dates.sort((a, b) => compare(a, b, { order: 'DESC' }));
 *
 * @example
 * // Empty options object defaults to ascending order
 * compare(date1, date2, {}); // Same as compare(date1, date2)
 *
 * @example
 * // Order property is case-insensitive at runtime
 * // These work at runtime even though TypeScript will show type errors:
 * // compare(date1, date2, { order: 'desc' }); // treated as 'DESC'
 * // compare(date1, date2, { order: 'asc' });  // treated as 'ASC'
 * // compare(date1, date2, { order: 'xyz' });  // treated as 'ASC' (default)
 */
export declare function compare(date1: DateInput, date2: DateInput, options?: CompareOptions): number;
/**
 * Date constants for the minimum and maximum representable dates in JavaScript.
 *
 * JavaScript Date objects can represent dates from January 1, 271821 BC
 * to September 13, 275760 AD, based on the ECMAScript specification which
 * uses a time value range of -8,640,000,000,000,000 to 8,640,000,000,000,000
 * milliseconds relative to the Unix epoch (January 1, 1970 00:00:00 UTC).
 */
/**
 * The minimum date that can be represented by a JavaScript Date object.
 * Corresponds to April 20, 271821 BC.
 */
export declare const MIN_DATE: Date;
/**
 * The maximum date that can be represented by a JavaScript Date object.
 * Corresponds to September 13, 275760 AD.
 */
export declare const MAX_DATE: Date;
export type { BetweenOption, BoundsType, CompareOptions, ComparisonOptions, DateInput, Interval, Locale, TimeUnit, WeekOptions, WeekStartsOn };