# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

### Changed

### Fixed

### Removed

## [1.2.1] - 2026-12-21

### Changed

- README documents two known limitations: on V8, `Date` can return a different UTC offset for the same instant depending on earlier calls, around offset changes a few days apart (e.g. `Europe/Riga` in October 1944), which affects functions that read local date fields; and without `Temporal.ZonedDateTime.prototype.getTimeZoneTransition`, `diffHours` and `diffMinutes` can miss two offset changes less than 6 days apart (none exist in the tz database from 1800 to 2100)

## [1.2.0] - 2026-12-21

### Added

- UTC offset tokens `XXXX`, `XXXXX`, `xxxx` and `xxxxx` in `format` and `parse`: basic and extended formats with seconds when the offset has them (e.g. `+091859`, `+09:18:59` for local mean time), so such dates round-trip. Previously they behaved like `XXX`

### Changed

- `startOfWeek`, `endOfWeek`, `diffWeeks` and `isSameWeek` treat `weekStartsOn: null` as invalid (Invalid Date / `NaN` / `false`) instead of as Sunday, like any other value that is not an integer from 0 to 6
- In a UTC offset change shorter than an hour that repeats local time (e.g. the 30-minute fall-back in `Australia/Lord_Howe`), the repeated span is now its own hour starting at the change, instead of joining the hour of its first occurrence, in `truncHour`, `diffHours`, `isSameHour` and the `unit: "hour"` comparisons. This matches how the second occurrence of a repeated hour is already treated in `America/New_York`

### Fixed

- `parse` returns Invalid Date when `referenceDate` is not a `Date` (e.g. a string or timestamp passed from JavaScript) instead of throwing a `TypeError`
- Importing a single function no longer bundles the `format`/`parse` token tables and the en-US locale (e.g. `import { isValid }` alone: ~9.5 KB → ~0.3 KB minified)
- `startOfMonth`, `startOfYear`, `endOfMonth` and `endOfYear` are as fast as in 1.0.5 again (1.1.0 made them 1.4-1.6x slower)
- `addHours`, `addMinutes`, `addSeconds`, `addMilliseconds` and their `sub*` counterparts add elapsed time, so a result inside a repeated DST hour no longer moves by an extra hour and adding `0` no longer changes the instant
- `truncHour`, `truncMinute` and `truncSecond`, and the functions built on them (`diffHours`/`diffMinutes`/`diffSeconds`, `isSameHour`/`isSameMinute`/`isSameSecond`, and `isAfter`/`isBefore`/`isEqual` with `unit`), no longer return a time in the wrong occurrence of a repeated DST hour, a time later than the input, or results out of the order of their inputs around UTC offset changes off the hour (e.g. `Pacific/Chatham`, `America/St_Johns`, local mean time)
- `isSameHour` and `isSameMinute` no longer treat adjacent local hours (minutes) as the same in one argument order around an offset change shorter than an hour
- `format` with an empty options object (`format(date, pattern, {})`) uses the default locale instead of throwing a `TypeError`; options and locales whose keys are inherited or non-enumerable are recognized
- Functions returned by `createParser` keep the default `locale` and `referenceDate` when a call passes them as `undefined`
- `parse` matches month and weekday names that start with another name of the same width (e.g. `tr` `Pazartesi` after `Pazar`, `vi` `Thg 10` after `Thg 1`, `ja` narrow `10` after `1`), including when the name is followed directly by digits (e.g. `MMMMMyyyy`)
- `diffHours` and `diffMinutes` count the local hour (minute) starts between the two dates, so they no longer depend on argument order or count a local hour (minute) shortened by a UTC offset change as `0` (e.g. `Australia/Lord_Howe`, `Pacific/Chatham`, local mean time). Both functions are about 1.8x slower for differences under 6 days, and slower in proportion to the number of offset changes crossed over longer spans (30 years in `America/New_York`: ~0.4 µs → ~38 µs with `Temporal`); without `Temporal.ZonedDateTime.prototype.getTimeZoneTransition` they check the offset every 6 days of the span instead (30 years: ~0.17 ms in `Asia/Tokyo`, ~0.6 ms in `America/New_York`)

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

## [1.0.5] - 2026-11-11

### Changed

- Build the package with tsdown instead of tsup; the public API, locale data and `exports` paths are unchanged, but the files under `dist/` are now minified and split into different chunks
- Add explicit type annotations to exported constants and objects (required by `isolatedDeclarations`); the resulting public types are unchanged
- Upgrade development tooling: Vitest 5, pnpm 12, TypeScript 7, oxlint and Prettier (replacing ESLint), vite 8 (dev dependencies only)
- Run CI on Node.js 26; Node.js 18 and 20 are verified with a smoke test of the built package (the published library still supports Node.js 18 or higher)

### Fixed

- Add CJS-specific `types` (`.d.cts`) to the `exports` map so TypeScript CommonJS consumers using `moduleResolution: node16` no longer get TS1471/TS1479 errors
- Drop vulnerable development dependencies reported by OSV-Scanner (`vitest` 3.2.4 / GHSA-5xrq-8626-4rwp, `minimatch` via ESLint, `esbuild` 0.27.7 / GHSA-g7r4-m6w7-qqqr, `vite`)

### Removed

- Remove ESLint, typescript-eslint, tsup and `@types/node` from development dependencies
- Remove the unused, skipped validator benchmark (`tests/_lib/validators.bench.ts`)

## [1.0.4] - 2026-04-11

### Changed

- Update `vite` from 7.1.12 to 7.3.2 (indirect dev dependency)
- Update `brace-expansion` from 2.0.2 to 2.0.3 (indirect dev dependency)
- Update `picomatch` from 4.0.3 to 4.0.4 (indirect dev dependency)

### Fixed

- Override `yaml` to `^2.8.3` to drop the vulnerable `yaml@2.8.1` (GHSA-48c2-rrv3-qjmp); `yaml` is only an optional peer dependency of `postcss-load-config`, which this project does not use

## [1.0.3] - 2026-03-25

### Fixed

- Update `flatted` from 3.3.3 to 3.4.2 to fix Prototype Pollution and unbounded recursion DoS via `parse()`
- Update `rollup` from 4.52.5 to 4.60.0 to fix Arbitrary File Write via Path Traversal

## [1.0.2] - 2026-02-25

### Changed

- Upgrade ESLint from v9.x to v10.0.2
- Upgrade typescript-eslint packages to v8.56.0 (ESLint v10 compatibility)

## [1.0.1] - 2025-12-15

### Fixed

- Fix `parse` function incorrectly resetting day when reference date matches parsed day

## [1.0.0] - 2025-12-13

### Added

#### Core Features

- TypeScript-first API with full type definitions
- Dual ESM/CJS module support
- No-exceptions error handling policy (returns Invalid Date instead of throwing)
- Immutable operations (never mutates input dates)
- Support for Date objects, numeric timestamps, and ISO 8601 strings
- 3500+ automated test cases for reliability

#### Arithmetic Functions (14)

- `addYears` - Add years to a date
- `addMonths` - Add months to a date
- `addDays` - Add days to a date
- `addHours` - Add hours to a date
- `addMinutes` - Add minutes to a date
- `addSeconds` - Add seconds to a date
- `addMilliseconds` - Add milliseconds to a date
- `subYears` - Subtract years from a date
- `subMonths` - Subtract months from a date
- `subDays` - Subtract days from a date
- `subHours` - Subtract hours from a date
- `subMinutes` - Subtract minutes from a date
- `subSeconds` - Subtract seconds from a date
- `subMilliseconds` - Subtract milliseconds from a date

#### Difference Functions (7)

- `diffYears` - Calculate the difference in years between two dates
- `diffMonths` - Calculate the difference in months between two dates
- `diffDays` - Calculate the difference in days between two dates
- `diffHours` - Calculate the difference in hours between two dates
- `diffMinutes` - Calculate the difference in minutes between two dates
- `diffSeconds` - Calculate the difference in seconds between two dates
- `diffMilliseconds` - Calculate the difference in milliseconds between two dates

#### Comparison Functions (18)

- `isAfter` - Check if a date is after another
- `isAfterOrEqual` - Check if a date is after or equal to another
- `isBefore` - Check if a date is before another
- `isBeforeOrEqual` - Check if a date is before or equal to another
- `isBetween` - Check if a date is between two dates
- `isEqual` - Check if two dates are equal
- `isSameYear` - Check if two dates are in the same year
- `isSameMonth` - Check if two dates are in the same month
- `isSameDay` - Check if two dates are on the same day
- `isSameHour` - Check if two dates are in the same hour
- `isSameMinute` - Check if two dates are in the same minute
- `isSameSecond` - Check if two dates are in the same second
- `compare` - Compare two dates (-1, 0, or 1)
- `isFuture` - Check if a date is in the future
- `isPast` - Check if a date is in the past
- `isDate` - Check if a value is a Date object instance
- `isValid` - Check if a date is valid
- `isExists` - Check if year, month, and day represent an existing date

#### Getter Functions (8)

- `getYear` - Get the year
- `getMonth` - Get the month (0-11)
- `getDay` - Get the day of the month
- `getHours` - Get the hours
- `getMinutes` - Get the minutes
- `getSeconds` - Get the seconds
- `getMilliseconds` - Get the milliseconds
- `getTime` - Get the timestamp

#### Setter Functions (8)

- `setYear` - Set the year
- `setMonth` - Set the month
- `setDay` - Set the day of the month
- `setHours` - Set the hours
- `setMinutes` - Set the minutes
- `setSeconds` - Set the seconds
- `setMilliseconds` - Set the milliseconds
- `setTime` - Set the timestamp

#### Boundary Functions (6)

- `startOfYear` - Get the start of the year
- `startOfMonth` - Get the start of the month
- `startOfDay` - Get the start of the day
- `endOfYear` - Get the end of the year
- `endOfMonth` - Get the end of the month
- `endOfDay` - Get the end of the day

#### Truncation Functions (7)

- `truncYear` - Truncate to the start of the year
- `truncMonth` - Truncate to the start of the month
- `truncDay` - Truncate to the start of the day
- `truncHour` - Truncate to the start of the hour
- `truncMinute` - Truncate to the start of the minute
- `truncSecond` - Truncate to the start of the second
- `truncMillisecond` - Truncate to the millisecond

#### Formatting Functions (2)

- `format` - Format a date using Unicode date field symbols
- `createFormatter` - Create a pre-compiled formatter for efficient repeated formatting

#### Parsing Functions (2)

- `parse` - Parse a date string using a format pattern
- `createParser` - Create a pre-compiled parser for efficient repeated parsing

#### Utility Functions (4)

- `now` - Get the current date and time
- `min` - Get the earliest date from an array
- `max` - Get the latest date from an array
- `clamp` - Clamp a date between a minimum and maximum

#### Internationalization (39 locales)

**Core:**

- `en-US` - English (United States)
- `ja` - Japanese

**World Languages:**

- `zh-CN` - Chinese (Simplified)
- `ko` - Korean
- `es` - Spanish
- `fr` - French
- `de` - German
- `pt-BR` - Portuguese (Brazil)
- `ru` - Russian
- `ar` - Arabic

**European Languages:**

- `it` - Italian
- `nl` - Dutch
- `pl` - Polish
- `pt` - Portuguese (Portugal)
- `sv` - Swedish
- `tr` - Turkish

**Asian Languages:**

- `zh-TW` - Chinese (Traditional, Taiwan)
- `zh-HK` - Chinese (Traditional, Hong Kong)
- `vi` - Vietnamese
- `id` - Indonesian
- `ms` - Malay
- `th` - Thai
- `hi` - Hindi

**English Variants:**

- `en-GB` - English (United Kingdom)
- `en-AU` - English (Australia)
- `en-CA` - English (Canada)

**Major European Languages:**

- `da` - Danish
- `fi` - Finnish
- `nb` - Norwegian (Bokmål)
- `cs` - Czech
- `el` - Greek
- `he` - Hebrew
- `hu` - Hungarian
- `ro` - Romanian
- `uk` - Ukrainian
- `sk` - Slovak
- `bg` - Bulgarian
- `hr` - Croatian
- `sr` - Serbian
