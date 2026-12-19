## [1.1.0] - 2026-12-19

### Added

- `addWeeks` and `subWeeks`
- `startOfWeek` and `endOfWeek`, with a `weekStartsOn` option (`0`-`6`, default `0` = Sunday)
- `diffWeeks` (difference in calendar weeks) and `isSameWeek`, with the same `weekStartsOn` option
- `getWeekday` (day of the week, `0` = Sunday)
- `getDaysInMonth` and `isLeapYear`
- `timeZone` option (IANA names only) for `format`, `createFormatter`, `parse` and `createParser`, using the runtime's `Intl` time zone data. `format` and `createFormatter` accept either a `Locale` or `{ locale, timeZone }`
- UTC offset tokens `X`, `XX`, `XXX`, `x`, `xx` and `xxx` in `format` and `parse`; when a parsed string has an offset, the offset determines the instant
- Exported types `WeekOptions`, `WeekStartsOn`, `FormatOptions` and `ParseOptions`

### Changed

- `X` and `x` in `format` and `parse` patterns are now offset tokens. Previously an unquoted `X` or `x` was written as-is by `format` and matched literally by `parse`; quote it (`'x'`) to keep the old behavior
- The third parameter of `format` (second of `createFormatter`) is now `Locale | FormatOptions`. TypeScript code that assigns an implementation typed `(date, pattern, locale?: Locale) => string` to `typeof format`, or reads `Parameters<typeof format>[2]` as a `Locale`, needs updating
- `createFormatter` and `createParser` throw a `TypeError` when `timeZone` is not a valid IANA time zone name (as they already did for a non-string pattern); `format` and `parse` return `"Invalid Date"` / Invalid Date instead
- `parse` returns Invalid Date for a day that does not exist in the parsed month and year (e.g. `2023-02-29`, `2024-04-31`) instead of rolling over into the next month
- `parse` returns Invalid Date when a day of year (`D`, `DD`, `DDD`) disagrees with a parsed month or day; previously the token parsed last won

### Fixed

- `startOfDay`, `startOfMonth`, `startOfYear`, `endOfDay`, `endOfMonth`, `endOfYear`, `diffDays`, `diffHours`, `diffMinutes`, `diffSeconds` and the day-of-year format tokens no longer turn years 0-99 into 1900-1999
- Day-of-year format tokens (`D`, `DD`, `DDD`) no longer return the previous day during the first hour after a DST transition
- `parse` resolves a day of year against the final parsed year, including year 0 (1 BC) and a year or era that comes later in the pattern
- `parse` applies a BC era even when the year token comes after the era token (e.g. `"BC 0044"` with `"G yyyy"`)
- `parse` clamps the reference day to February 28 when only the year is parsed, the reference date is February 29 and the parsed year is not a leap year, instead of rolling over to March 1
- Documentation: locale examples imported from the nonexistent `chronia/locale/*` path (now `chronia/i18n`), broken links, era examples without `referenceDate`, and the function count
- Development dependencies: bump transitive `minimatch` to 11.0.10 (CVE-2026-140006, CVE-2026-140007, CVE-2026-140008) and `glob` (dev dependencies only)

