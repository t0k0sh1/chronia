# Chronia

![Chronia](./docs/logo.png)

![npm version](https://badge.fury.io/js/chronia.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![GitHub Actions Workflow Status](https://img.shields.io/github/actions/workflow/status/t0k0sh1/chronia/ci.yaml)
![snyk](https://snyk.io/test/github/t0k0sh1/chronia/badge.svg)
![Node Current](https://img.shields.io/node/v/chronia)
![NPM Downloads](https://img.shields.io/npm/dm/chronia)
[![codecov](https://codecov.io/gh/t0k0sh1/chronia/graph/badge.svg?token=679LKV16RZ)](https://codecov.io/gh/t0k0sh1/chronia)

A modern, lightweight TypeScript date/time utility library with comprehensive formatting, parsing, and manipulation capabilities.

## Overview

Chronia is a modern date and time utility library for JavaScript and TypeScript.
It offers a simple, consistent, and functional API that makes working with dates and times more predictable than the native `Date` object.

### Key Features

- 🚀 **TypeScript-first** – Strict typings with TypeScript 5.9+
- 📦 **Lightweight** – ESM/CJS dual modules, fully tree-shakable
- 🌍 **Internationalization** – Built-in locale support (39 locales)
- 🕒 **Time Zones** – Format and parse in any IANA time zone and with UTC offsets, using the runtime's `Intl` data
- 📅 **Comprehensive Utilities** – Formatting, parsing, arithmetic, comparison, ranges, differences
- 🎯 **Consistent API** – Unified support for `Date` objects, timestamps, and ISO 8601 strings
- ✅ **Safe Error Handling** – Errors are returned as standardized values (`Invalid Date`, `NaN`, `false`) instead of exceptions
- ⚡ **Well-tested** – 3500+ automated test cases ensure reliability

## Installation

Chronia requires **Node.js v18 or higher**.

```bash
# Using pnpm (recommended)
pnpm add chronia

# Using npm
npm install chronia

# Using yarn
yarn add chronia
```

## Quick Start

```typescript
import { now, format, addDays, isAfter } from "chronia";

// Get the current time
const current = now();

// Format dates
console.log(format(current, "yyyy-MM-dd HH:mm:ss"));

// Date arithmetic
const nextWeek = addDays(current, 7);

// Comparison
console.log(isAfter(nextWeek, current)); // true
```

## Function Categories

Chronia provides 85 functions organized into 11 categories:

> 📚 **For AI Agents**: Detailed documentation optimized for AI comprehension is available in the [`docs/`](docs/) directory. See [`docs/README.md`](docs/README.md) for a complete guide.

### 1. Arithmetic (16 functions)

Add or subtract time units from dates.

**Addition:**

- `addYears` - Add years to a date
- `addMonths` - Add months to a date
- `addWeeks` - Add weeks to a date
- `addDays` - Add days to a date
- `addHours` - Add hours to a date
- `addMinutes` - Add minutes to a date
- `addSeconds` - Add seconds to a date
- `addMilliseconds` - Add milliseconds to a date

**Subtraction:**

- `subYears` - Subtract years from a date
- `subMonths` - Subtract months from a date
- `subWeeks` - Subtract weeks from a date
- `subDays` - Subtract days from a date
- `subHours` - Subtract hours from a date
- `subMinutes` - Subtract minutes from a date
- `subSeconds` - Subtract seconds from a date
- `subMilliseconds` - Subtract milliseconds from a date

📖 _Detailed documentation_: [Arithmetic](docs/functions/arithmetic/)

### 2. Comparison (20 functions)

Compare dates and check for equality or relative ordering.

**Relational:**

- `isAfter` - Check if a date is after another
- `isAfterOrEqual` - Check if a date is after or equal to another
- `isBefore` - Check if a date is before another
- `isBeforeOrEqual` - Check if a date is before or equal to another
- `isBetween` - Check if a date is within a range
- `compare` - Compare two dates for sorting

**Equality:**

- `isEqual` - Check if two dates are exactly equal
- `isSameYear` - Check if dates are in the same year
- `isSameMonth` - Check if dates are in the same month
- `isSameWeek` - Check if dates are in the same week
- `isSameDay` - Check if dates are on the same day
- `isSameHour` - Check if dates are in the same hour
- `isSameMinute` - Check if dates are in the same minute
- `isSameSecond` - Check if dates are in the same second

**Current Time Comparison:**

- `isFuture` - Check if a date is in the future relative to current time
- `isPast` - Check if a date is in the past relative to current time

**Validation:**

- `isDate` - Check if a value is a Date object instance
- `isValid` - Check if a date is valid
- `isExists` - Check if year, month, and day represent an existing date
- `isLeapYear` - Check if the year of a date is a leap year

📖 _Detailed documentation_: [Comparison & Validation](docs/functions/validations/) | [compare](docs/functions/comparisons/compare.md)

### 3. Difference (8 functions)

Calculate the difference between two dates in specific units.

- `diffYears` - Calculate the difference in years
- `diffMonths` - Calculate the difference in months
- `diffWeeks` - Calculate the difference in calendar weeks
- `diffDays` - Calculate the difference in days
- `diffHours` - Calculate the difference in hours
- `diffMinutes` - Calculate the difference in minutes
- `diffSeconds` - Calculate the difference in seconds
- `diffMilliseconds` - Calculate the difference in milliseconds

📖 _Detailed documentation_: [Arithmetic](docs/functions/arithmetic/)

### 4. Getter (10 functions)

Extract specific components from dates.

- `getYear` - Get the year
- `getMonth` - Get the month (0-11)
- `getDay` - Get the day of the month
- `getWeekday` - Get the day of the week (0-6, Sunday to Saturday)
- `getHours` - Get the hours
- `getMinutes` - Get the minutes
- `getSeconds` - Get the seconds
- `getMilliseconds` - Get the milliseconds
- `getTime` - Get the Unix timestamp
- `getDaysInMonth` - Get the number of days in the month

📖 _Detailed documentation_: [Accessors](docs/functions/accessors/)

### 5. Setter (8 functions)

Set specific components of dates.

- `setYear` - Set the year
- `setMonth` - Set the month
- `setDay` - Set the day of the month
- `setHours` - Set the hours
- `setMinutes` - Set the minutes
- `setSeconds` - Set the seconds
- `setMilliseconds` - Set the milliseconds
- `setTime` - Set the date from Unix timestamp

📖 _Detailed documentation_: [Mutators](docs/functions/mutators/)

### 6. Boundary (8 functions)

Get the start or end of a time period.

- `startOfYear` - Get the start of the year
- `endOfYear` - Get the end of the year
- `startOfMonth` - Get the start of the month
- `endOfMonth` - Get the end of the month
- `startOfWeek` - Get the start of the week
- `endOfWeek` - Get the end of the week
- `startOfDay` - Get the start of the day
- `endOfDay` - Get the end of the day

📖 _Detailed documentation_: [Boundaries](docs/functions/boundaries/)

### 7. Truncation (7 functions)

Zero out time components below a specified unit.

- `truncYear` - Truncate to year (zero out month, day, time)
- `truncMonth` - Truncate to month (zero out day, time)
- `truncDay` - Truncate to day (zero out time)
- `truncHour` - Truncate to hour (zero out minutes, seconds, ms)
- `truncMinute` - Truncate to minute (zero out seconds, ms)
- `truncSecond` - Truncate to second (zero out milliseconds)
- `truncMillisecond` - Truncate to millisecond

📖 _Detailed documentation_: [Truncations](docs/functions/truncations/)

### 8. Formatting (2 functions)

Convert dates to strings.

- `format` - Format a date to a string
- `createFormatter` - Create a pre-compiled formatter for efficient repeated formatting

📖 _Detailed documentation_: [Formatting](docs/functions/formatting/)

### 9. Parsing (2 functions)

Convert strings to dates.

- `parse` - Parse a string to a date
- `createParser` - Create a pre-compiled parser for efficient repeated parsing

📖 _Detailed documentation_: [Parsing](docs/functions/parsing/)

### 10. Utility (4 functions)

Miscellaneous helper functions.

- `now` - Get the current date and time
- `min` - Get the earliest date from multiple dates
- `max` - Get the latest date from multiple dates
- `clamp` - Clamp a date within a range

📖 _Detailed documentation_: [now](docs/functions/utilities/now.md) | [min, max, clamp](docs/functions/comparisons/)

### 11. Constants & Types

Exported constants and TypeScript type definitions.

- `constants` - Library constants
- `DateInput` - Flexible input type (`Date | number | string`)
- `Interval` - Type for date intervals
- `Locale` - Type for locale configuration
- `TimeUnit` - Type for time units
- `BoundsType` - Type for boundary options
- `BetweenOption` - Type for between operation options
- `CompareOptions` - Type for compare function options
- `ComparisonOptions` - Type for comparison function options
- `WeekOptions` - Type for week function options
- `WeekStartsOn` - Type for the first day of the week (`0`-`6`)
- `FormatOptions` - Type for `format` and `createFormatter` options
- `ParseOptions` - Type for `parse` and `createParser` options

📖 _Detailed documentation_: [Types](src/types.ts)

## Core Functions

### Current Time

```typescript
import { now } from "chronia";

const current = now(); // Equivalent to new Date(), but more semantic
```

### Formatting & Parsing

```typescript
import { format, parse } from "chronia";

const date = new Date(2024, 0, 15);

format(date, "yyyy-MM-dd HH:mm:ss"); // "2024-01-15 00:00:00"
parse("2024-01-15", "yyyy-MM-dd"); // Date object

// Time zones and UTC offsets
const instant = new Date(Date.UTC(2024, 0, 15, 5, 30));
format(instant, "yyyy-MM-dd HH:mm XXX", { timeZone: "Asia/Tokyo" }); // "2024-01-15 14:30 +09:00"
parse("2024-01-15 14:30", "yyyy-MM-dd HH:mm", { timeZone: "Asia/Tokyo" }); // 2024-01-15T05:30:00Z
parse("2024-01-15T14:30:00+09:00", "yyyy-MM-dd'T'HH:mm:ssXXX"); // 2024-01-15T05:30:00Z
```

Supports standard Unicode tokens. See [API Reference](https://t0k0sh1.github.io/chronia/site/) for full list.

### Date Arithmetic

```typescript
import { addDays, subMonths } from "chronia";

addDays(new Date(), 7); // +7 days
subMonths(Date.now(), 3); // -3 months (timestamp input also supported)
```

### Comparison

```typescript
import { isAfter, compare } from "chronia";

isAfter(new Date(2025, 0, 1), new Date(2024, 0, 1)); // true

const dates = [new Date(2024, 0, 10), new Date(2024, 0, 20)];
dates.sort(compare); // ascending order (default)
dates.sort((a, b) => compare(a, b, { order: "DESC" })); // descending order
```

### Ranges & Differences

```typescript
import { isBetween, diffDays } from "chronia";

isBetween(new Date(2024, 0, 15), new Date(2024, 0, 10), new Date(2024, 0, 20)); // true
diffDays(new Date(2024, 6, 20), new Date(2024, 0, 15)); // ~186
```

### Utilities

```typescript
import { startOfMonth, getYear, isValid } from "chronia";

startOfMonth(new Date(2024, 5, 15)); // 2024-06-01
getYear(Date.now()); // 2024
isValid(new Date("invalid")); // false
```

⸻

👉 For full API docs and more examples, see the [TypeDoc documentation](https://t0k0sh1.github.io/chronia/site/).

## Error Handling Policy

- This library **does not use exceptions** for error reporting
- Errors are always indicated by the return value:
  - **Date**: `Invalid Date`
  - **number**: `NaN`
  - **boolean**: `false` (Note: may also indicate a valid negative result; check input validity when needed)
- Use the `isValid` function to detect invalid values for `Date` and `number` results
- This ensures consistent and predictable error handling across all APIs
- The one exception is `createFormatter` and `createParser`, which throw a `TypeError` when the pattern is not a string or the `timeZone` option is not a valid IANA time zone name, so that a misconfigured formatter or parser fails when it is created

Example: `isAfter(date1, date2)` returns `false` if `date1` is **before** `date2` (valid),
but also `false` if either input is invalid (error).
Use `isValid()` to distinguish these cases.

## Known Limitations

### Local time near closely spaced UTC offset changes on V8

Functions that read local date fields (for example `getHours`, `truncHour`, `isSameHour`, `diffHours`) rely on the runtime's `Date`. On V8-based runtimes (observed on Node.js v26), `Date` can return a different UTC offset for the same instant depending on which instants the process queried before. This happens in periods where UTC offset changes are only a few days apart, such as `Europe/Riga` in October 1944 (+02:00 → +01:00 → +03:00 within 11 days). For dates in such periods, results can differ from the tz database and from one call to the next. `Intl.DateTimeFormat` and `Temporal` are not affected. See [#205](https://github.com/t0k0sh1/chronia/issues/205).

### `diffHours` and `diffMinutes` without `Temporal`

On runtimes without `Temporal.ZonedDateTime.prototype.getTimeZoneTransition`, `diffHours` and `diffMinutes` find UTC offset changes by checking the offset every 6 days. Two offset changes less than 6 days apart can be missed, and the result can then be off. The tz database has no such pair from 1800 to 2100 (the closest are 6.96 days apart, e.g. `America/Recife` in October 2000), but a future tz data release could add one. See [#206](https://github.com/t0k0sh1/chronia/issues/206).

## Node.js Version Support Policy

- Support includes **LTS releases (even-numbered major versions)** (e.g., v18, v20, v22, v24, ...) and **Current releases** that are actively maintained.
- For LTS versions that have reached end-of-life (EOL), support will continue **as long as the following conditions are not met**:
  - Updates to dependencies become impossible
  - Changes in the Node.js core make it impossible to maintain compatibility
- CI tests include all supported LTS releases and the latest Node.js version (including Current releases when available)

## Versioning and Backward Compatibility Policy

- This library follows **Semantic Versioning (SemVer)**
  - **MAJOR** version (e.g., 1.x → 2.0): Introduced when backward-incompatible changes are made
  - **MINOR** version (e.g., 1.1 → 1.2): Introduced when new features are added while maintaining backward compatibility
  - **PATCH** version (e.g., 1.1.0 → 1.1.1): Introduced for bug fixes or improvements that do not break backward compatibility

- The fundamental policy is to maintain backward compatibility, and **only MAJOR version updates may include breaking changes**
- Any breaking changes must be explicitly documented in the release notes and changelog
- The official release of this library starts from **v1.0.0**
  - Versions in the **0.x.x range are considered beta releases** and do not strictly follow the above rules

## AI Documentation

This library includes comprehensive AI-optimized documentation in the [`docs/`](docs/) directory.
See [`docs/README.md`](docs/README.md) for a complete guide designed for AI agents.

## Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details on:

- Development environment setup
- Coding standards and commit conventions
- Testing requirements
- Pull request process

For security vulnerabilities, see our [Security Policy](SECURITY.md).

## Changelog

See [CHANGELOG.md](./CHANGELOG.md) for details.

## License

MIT License - see [LICENSE](LICENSE) file for details.

---

Made with ❤️ by [Takashi Yamashina](https://github.com/t0k0sh1)
