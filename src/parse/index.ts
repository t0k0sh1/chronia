/**
 * Parse a date string according to a format pattern.
 *
 * This function validates arguments before processing and parses date strings using the same
 * Unicode format tokens as the format() function. Returns a new Date object on success, or
 * an invalid Date (with NaN time) if parsing fails. Supports localized parsing and uses a
 * reference date for missing date components.
 *
 * @param dateString - The date string to parse
 * @param pattern - The format pattern using Unicode tokens (e.g., "yyyy-MM-dd HH:mm:ss")
 * @param options - Optional parsing configuration
 * @param options.locale - Optional localization object for parsing locale-specific text (month names, day periods, etc.)
 * @param options.referenceDate - Reference date for missing components (defaults to current date)
 * @param options.timeZone - Optional IANA time zone name (e.g. "America/New_York") to read the wall-clock time in. Defaults to the runtime's local time zone
 * @returns Parsed Date object, or invalid Date if parsing fails (no exceptions thrown)
 *
 * @example
 * ```typescript
 * // Basic date parsing
 * const date1 = parse("2024-01-15", "yyyy-MM-dd");
 * // Returns: Date(2024, 0, 15, 0, 0, 0, 0)
 *
 * // Date and time combined
 * const date2 = parse("15/01/2024 14:30", "dd/MM/yyyy HH:mm");
 * // Returns: Date(2024, 0, 15, 14, 30, 0, 0)
 *
 * // 12-hour format with AM/PM
 * const date3 = parse("2:30 PM", "h:mm a");
 * // Returns: Date with current date, time set to 14:30
 *
 * // Parsing with seconds and milliseconds
 * const date4 = parse("14:30:45.123", "HH:mm:ss.SSS");
 * // Returns: Date with current date, time set to 14:30:45.123
 *
 * // Two-digit year (50-99 → 1950-1999, 00-49 → 2000-2049)
 * const date5 = parse("99-12-31", "yy-MM-dd");
 * // Returns: Date(1999, 11, 31)
 * const date6 = parse("00-01-01", "yy-MM-dd");
 * // Returns: Date(2000, 0, 1)
 *
 * // Literal text in pattern (enclosed in quotes)
 * const date7 = parse("Year 2024, Month 01", "'Year' yyyy', Month' MM");
 * // Returns: Date(2024, 0, 1, 0, 0, 0, 0)
 *
 * // Escaped single quote in pattern
 * const date8 = parse("It's 2024", "'It''s' yyyy");
 * // Returns: Date(2024, current month, current day)
 *
 * // Using reference date for missing components
 * const refDate = new Date(2023, 5, 10); // June 10, 2023
 * const date9 = parse("14:30", "HH:mm", { referenceDate: refDate });
 * // Returns: Date(2023, 5, 10, 14, 30, 0, 0)
 *
 * // Localized month names (English)
 * import { enUS } from "./i18n/en-US";
 * const date10 = parse("January 15, 2024", "MMMM dd, yyyy", { locale: enUS });
 * // Returns: Date(2024, 0, 15)
 *
 * // Localized month names (Japanese)
 * import { ja } from "./i18n/ja";
 * const date11 = parse("2024年1月15日", "yyyy'年'M'月'd'日'", { locale: ja });
 * // Returns: Date(2024, 0, 15)
 *
 * // Month-only parsing with 31st reference date (day resets to 1)
 * const refDate31 = new Date(2024, 0, 31); // Jan 31
 * const date16 = parse("Feb", "MMM", { referenceDate: refDate31 });
 * // Returns: Date(2024, 1, 1) - Feb 1st (NOT Mar 2nd/3rd - rollover prevented)
 *
 * // Explicit day parsing overrides month parser's day=1 default
 * const date17 = parse("Feb 15", "MMM dd", { referenceDate: refDate31 });
 * // Returns: Date(2024, 1, 15) - Feb 15th
 *
 * // Weekday parsing (for validation, doesn't affect result)
 * const date12 = parse("Monday, 2024-01-15", "EEEE, yyyy-MM-dd");
 * // Returns: Date(2024, 0, 15)
 *
 * // Day of year parsing
 * const date13 = parse("2024-032", "yyyy-DDD");
 * // Returns: Date(2024, 1, 1) - February 1st (32nd day of 2024)
 *
 * // Era parsing (AD/BC)
 * const date14 = parse("100 BC", "yyyy G", {
 *   referenceDate: new Date(2024, 0, 1),
 * });
 * // Returns: Date(-99, 0, 1) - Year 100 BC (month and day from referenceDate)
 *
 * // ISO 8601-like format
 * const date15 = parse("2024-01-15T14:30:00", "yyyy-MM-dd'T'HH:mm:ss");
 * // Returns: Date(2024, 0, 15, 14, 30, 0, 0)
 *
 * // Invalid input returns Invalid Date
 * const invalid1 = parse("invalid-text", "yyyy-MM-dd");
 * // Returns: Invalid Date (isNaN(invalid1.getTime()) === true)
 *
 * // Mismatched pattern returns Invalid Date
 * const invalid2 = parse("2024-01-15", "dd/MM/yyyy");
 * // Returns: Invalid Date
 *
 * // Out of range values return Invalid Date
 * const invalid3 = parse("2024-13-01", "yyyy-MM-dd");
 * // Returns: Invalid Date (month 13 is invalid)
 *
 * // Extra characters return Invalid Date
 * const invalid4 = parse("2024-01-15extra", "yyyy-MM-dd");
 * // Returns: Invalid Date
 *
 * // Reading wall-clock time in a specific time zone
 * parse("2024-01-15 14:30", "yyyy-MM-dd HH:mm", { timeZone: "Asia/Tokyo" });
 * // Returns: the instant 2024-01-15T05:30:00Z
 * parse("2024-03-10 02:30", "yyyy-MM-dd HH:mm", { timeZone: "America/New_York" });
 * // Returns: the instant 2024-03-10T07:30:00Z (02:30 does not exist; shifted to 03:30 EDT)
 * parse("2024-11-03 01:30", "yyyy-MM-dd HH:mm", { timeZone: "America/New_York" });
 * // Returns: the instant 2024-11-03T05:30:00Z (the earlier of the two 01:30s, EDT)
 *
 * // Reading the offset from the string
 * parse("2024-01-15T14:30:00+09:00", "yyyy-MM-dd'T'HH:mm:ssXXX");
 * // Returns: the instant 2024-01-15T05:30:00Z
 *
 * // Validation with isValid
 * import { isValid } from "../isValid";
 * const result = parse("2024-01-15", "yyyy-MM-dd");
 * if (isValid(result)) {
 *   console.log("Parsed successfully:", result);
 * } else {
 *   console.log("Parsing failed");
 * }
 * ```
 *
 * @remarks
 * **Supported Parse Tokens:**
 * - **Year**: y (variable), yy (2-digit, 50-99→19XX, 00-49→20XX), yyy (3-digit), yyyy (4-digit)
 * - **Month**: M (1-12), MM (01-12), MMM (Jan/Feb/..., case-insensitive), MMMM (January/February/..., case-insensitive), MMMMM (J/F/M/..., case-insensitive)
 * - **Day**: d (1-31), dd (01-31)
 * - **Hour**: H (0-23), HH (00-23), h (1-12), hh (01-12)
 * - **Minute**: m (0-59), mm (00-59)
 * - **Second**: s (0-59), ss (00-59)
 * - **Millisecond**: S (0-9, ×100), SS (00-99, ×10), SSS (000-999)
 * - **Day Period**: a/aa/aaa (AM/PM, case-insensitive), aaaa (A.M./P.M.), aaaaa (a/p)
 * - **Era**: G/GG/GGG (AD/BC, case-insensitive), GGGG (Anno Domini/Before Christ, case-insensitive), GGGGG (A/B, case-insensitive)
 * - **Weekday**: E/EE/EEE (Mon/Tue/..., case-insensitive), EEEE (Monday/Tuesday/..., case-insensitive), EEEEE (M/T/W/..., case-insensitive)
 * - **Day of Year**: D (1-366), DD (01-366), DDD (001-366)
 * - **UTC Offset**: X (+09 or +0530, or Z), XX (+0900 or Z), XXX (+09:00 or Z), XXXX (+0900 or +091859, or Z), XXXXX (+09:00 or +09:18:59, or Z), and x to xxxxx (the same without Z); hours 00-23, minutes and seconds 00-59
 *
 * **Parsing Behavior:**
 * - Validates arguments before processing (consistent with library patterns)
 * - Missing date components use reference date values (or current date if not specified)
 * - Time components default to 00:00:00.000 when not specified in pattern
 * - **Month parsing resets day to 1** to prevent JavaScript Date rollover (e.g., parsing "Feb" on the 31st yields Feb 1st, not March 2nd/3rd)
 * - Explicit day parsing (pattern contains d/dd tokens) overrides the month parser's day=1 default
 * - When only the year (or era) is parsed and the reference day does not exist in the resulting year (Feb 29 in a non-leap year), the day is clamped to the last day of the month
 * - Time-only parsing (no date tokens) preserves the reference date completely
 * - Literal text must be enclosed in single quotes ('text')
 * - Use '' (two single quotes) to represent a literal single quote character
 * - Pattern must match input exactly (including delimiters and spacing)
 * - Returns Invalid Date for: mismatched pattern, invalid values, extra/missing characters
 * - No exceptions thrown - always returns a Date object (valid or invalid)
 * - Use isValid() to check if parsing succeeded
 * - Locale option enables parsing of localized month names, weekdays, and day periods
 * - **Time zone handling**: Without `timeZone`, parsed times are read as wall-clock time in the runtime's local time zone
 * - With `timeZone`, parsed times are read as wall-clock time in that IANA time zone (using the runtime's `Intl` data), and missing components come from `referenceDate` as seen in that time zone
 * - Wall-clock times that do not exist (DST gap) are shifted forward by the length of the gap, and ambiguous ones (DST overlap) resolve to the earlier instant, matching Temporal's default "compatible" disambiguation
 * - `timeZone` accepts IANA names only; offset strings such as "+09:00" and unknown names return Invalid Date
 * - When the pattern contains an offset token (X, x), the offset in the string determines the instant; `timeZone` is then used only for the components taken from `referenceDate`
 * - Zone name tokens (z, zzzz) are not supported
 *
 * **Year Parsing:**
 * - yy: Two-digit year (50-99 → 1950-1999, 00-49 → 2000-2049)
 * - yyyy: Accepts 1-4 digits (supports years like "1 AD" or "999")
 * - yyy: Exactly 3 digits required (e.g., "001", "999")
 * - y: Variable length, parses all consecutive digits
 * - Supports years 0-99 via setFullYear (avoids JavaScript's automatic 1900 offset)
 * - BC years are represented as negative (e.g., 100 BC → -99)
 *
 * **12-Hour Format:**
 * - Requires both hour token (h/hh) and day period token (a/aa/aaa/aaaa/aaaaa)
 * - 12 AM converts to 00:00 (midnight)
 * - 12 PM remains 12:00 (noon)
 * - 1-11 AM remains 1-11 hours
 * - 1-11 PM converts to 13-23 hours
 * - Day period is case-insensitive ("am"/"AM"/"Am" all work)
 *
 * **Millisecond Parsing:**
 * - S: Parses 1 digit, multiplies by 100 (5 → 500ms)
 * - SS: Parses 2 digits, multiplies by 10 (50 → 500ms)
 * - SSS: Parses 3 digits, uses as-is (500 → 500ms)
 *
 * **Day of Year Parsing:**
 * - Automatically calculates month and day from day-of-year
 * - Respects leap years (366 days vs 365 days)
 * - Example: Day 32 in 2024 → February 1st
 *
 * **Weekday Parsing:**
 * - Weekday tokens are parsed but don't affect the resulting date
 * - Can be used for format validation (e.g., ensuring "Monday" matches a Monday date)
 * - Note: Parser doesn't validate weekday matches the actual date
 *
 * **Localization:**
 * - Provide locale object to parse localized text (month/weekday names, day periods)
 * - Without locale, falls back to English text parsing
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
 * - Localized parsing (with locale option) is slightly slower than English-only
 * - For parsing many dates with same pattern, reuse the pattern string for better performance
 *
 * **Relationship with format():**
 * - parse() and format() use the same token syntax for consistency
 * - format(parse(str, pattern), pattern) should equal str (if str is valid)
 * - parse(format(date, pattern), pattern) returns date only if the pattern keeps every component; X to XXX and x to xxx truncate offsets with seconds (local mean time), so use XXXX/XXXXX or xxxx/xxxxx to keep them
 * - Use parse() to convert string → Date, format() to convert Date → string
 */

import { tokenize } from "../_lib/tokenize";
import { parsers, parsersWithAlternatives } from "../_lib/parsers";
import { resolveDayOfYear } from "../_lib/parsers/tokens/dayOfYear";
import { daysInMonth } from "../_lib/calendar";
import { resolveTimeZone, TimeZone, wallClockAsUtc } from "../_lib/timeZone";
import { DateComponents, Locale } from "../types";

export type ParseOptions = {
  locale?: Locale;
  referenceDate?: Date;
  timeZone?: string;
};

type CompiledParser = {
  tokens: string[];
  parse: (dateString: string, options: ParseOptions, zone: TimeZone) => Date;
};

function parseTokens(
  tokens: readonly string[],
  index: number,
  input: string,
  position: number,
  locale: Locale | undefined,
  dateComponents: DateComponents,
): DateComponents | null {
  if (index === tokens.length) {
    return position === input.length ? dateComponents : null;
  }
  const token = tokens[index];
  const parser = parsers[token[0]];

  if (!parser) {
    const literalText =
      token.startsWith("'") && token.endsWith("'")
        ? token.slice(1, -1).replace(/''/g, "'")
        : token;
    return input.startsWith(literalText, position)
      ? parseTokens(
          tokens,
          index + 1,
          input,
          position + literalText.length,
          locale,
          dateComponents,
        )
      : null;
  }

  if (!parsersWithAlternatives.has(parser)) {
    const result = parser(input, position, token, locale, dateComponents);
    return result === null
      ? null
      : parseTokens(
          tokens,
          index + 1,
          input,
          result.position,
          locale,
          dateComponents,
        );
  }

  let longerThan = -1;
  for (;;) {
    const candidate = { ...dateComponents };
    const result = parser(
      input,
      position,
      token,
      locale,
      candidate,
      longerThan,
    );
    if (result === null || result.position - position <= longerThan) {
      return null;
    }
    const parsed = parseTokens(
      tokens,
      index + 1,
      input,
      result.position,
      locale,
      candidate,
    );
    if (parsed !== null) {
      return parsed;
    }
    longerThan = result.position - position;
  }
}

function compileParser(pattern: string): CompiledParser {
  const tokens = tokenize(pattern);

  return {
    tokens,
    parse: (
      dateString: string,
      options: ParseOptions,
      zone: TimeZone,
    ): Date => {
      // Input validation for dateString
      if (typeof dateString !== "string") {
        return new Date(NaN);
      }

      // A JavaScript caller may pass any value; anything but a Date (or
      // nothing) is invalid input rather than a reason to throw.
      const { referenceDate } = options;
      if (referenceDate != null && !(referenceDate instanceof Date)) {
        return new Date(NaN);
      }
      const reference = zone.toFields(referenceDate ?? new Date());

      const dateComponents = parseTokens(
        tokens,
        0,
        dateString,
        0,
        options.locale,
        {
          year: reference.year,
          month: reference.month,
          day: reference.day,
          _dayParsed: false,
          hours: 0,
          minutes: 0,
          seconds: 0,
          milliseconds: 0,
          isPM: false,
          hours12: null,
        },
      );
      if (dateComponents === null) {
        return new Date(NaN);
      }

      // Handle 12-hour format conversion
      if (dateComponents.hours12 !== null) {
        let hours24 = dateComponents.hours12;
        if (dateComponents.isPM && hours24 !== 12) {
          hours24 += 12;
        } else if (!dateComponents.isPM && hours24 === 12) {
          hours24 = 0;
        }
        dateComponents.hours = hours24;
      }

      if (dateComponents.isBC && dateComponents.year > 0) {
        dateComponents.year = 1 - dateComponents.year;
      }

      if (dateComponents.dayOfYear !== undefined) {
        const resolved = resolveDayOfYear(
          dateComponents.year,
          dateComponents.dayOfYear,
        );
        if (
          resolved === null ||
          (dateComponents._monthParsed &&
            dateComponents.month !== resolved.month) ||
          (dateComponents._dayParsed && dateComponents.day !== resolved.day)
        ) {
          return new Date(NaN);
        }
        dateComponents.month = resolved.month;
        dateComponents.day = resolved.day;
      }

      const lastDay = daysInMonth(
        dateComponents.year,
        dateComponents.month + 1,
      );
      if (dateComponents.day > lastDay) {
        if (dateComponents._dayParsed) {
          return new Date(NaN);
        }
        dateComponents.day = lastDay;
      }

      if (dateComponents.offset !== undefined) {
        return new Date(wallClockAsUtc(dateComponents) - dateComponents.offset);
      }
      return zone.toInstant(dateComponents);
    },
  };
}

export function parse(
  dateString: string,
  pattern: string,
  options?: ParseOptions,
): Date {
  // Validate pattern - return Invalid Date for null/undefined
  if (typeof pattern !== "string") {
    return new Date(NaN);
  }

  const zone = resolveTimeZone(options?.timeZone);
  if (zone === null) {
    return new Date(NaN);
  }

  const compiled = compileParser(pattern);
  return compiled.parse(dateString, options ?? {}, zone);
}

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
export function createParser(
  pattern: string,
  defaultOptions?: ParseOptions,
): (dateString: string, options?: ParseOptions) => Date {
  if (typeof pattern !== "string") {
    throw new TypeError("Pattern must be a string");
  }
  const defaultZone = resolveTimeZone(defaultOptions?.timeZone);
  if (defaultZone === null) {
    throw new TypeError(
      `Invalid time zone: ${String(defaultOptions?.timeZone)}`,
    );
  }

  const compiled = compileParser(pattern);
  return (dateString: string, options?: ParseOptions) => {
    const zone =
      options?.timeZone === undefined
        ? defaultZone
        : resolveTimeZone(options.timeZone);
    if (zone === null) {
      return new Date(NaN);
    }
    return compiled.parse(
      dateString,
      {
        locale:
          options?.locale === undefined
            ? defaultOptions?.locale
            : options.locale,
        referenceDate:
          options?.referenceDate === undefined
            ? defaultOptions?.referenceDate
            : options.referenceDate,
      },
      zone,
    );
  };
}
