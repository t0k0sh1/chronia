# startOfWeek

## Overview

The `startOfWeek` function returns a new Date set to 00:00:00.000 on the first day of the week that contains the given date, in the local timezone. The first day of the week is configurable with `weekStartsOn` and defaults to Sunday.

## Signature

```typescript
function startOfWeek(date: DateInput, options?: WeekOptions): Date;
```

## Parameters

| Parameter              | Type                              | Description                                                                 |
| ---------------------- | --------------------------------- | --------------------------------------------------------------------------- |
| `date`                 | `DateInput`                       | A Date object, numeric timestamp, or ISO 8601 string                        |
| `options.weekStartsOn` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | The first day of the week, 0 (Sunday) through 6 (Saturday). Defaults to `0` |

## Return Value

| Type   | Description                                                                                      |
| ------ | ------------------------------------------------------------------------------------------------ |
| `Date` | A new Date at 00:00:00.000 on the first day of the week, or Invalid Date if any input is invalid |

## Description

The week containing `date` starts on the most recent `weekStartsOn` day on or before `date` and lasts seven days. `startOfWeek` returns 00:00:00.000 on the first day of that week. The week start is not derived from a locale; pass `weekStartsOn` explicitly (for example `1` for weeks starting on Monday).

### Specification

#### Returns a valid `Date` when:

- `date` is a valid Date object, finite timestamp, or valid ISO 8601 string
- `options` is omitted, or `options.weekStartsOn` is omitted or an integer from 0 to 6

#### Returns Invalid Date when:

- `date` is an Invalid Date, `NaN`, `Infinity`, `-Infinity`, or an invalid string
- `options.weekStartsOn` is not an integer from 0 to 6, including `null` (possible when called from JavaScript)

### Behavior Notes

- Uses the local timezone; the result is local midnight (00:00:00.000) on the first day of the week, also across DST transitions
- Crosses month and year boundaries as needed
- Supports years 0-99 without the two-digit year mapping of the `Date` constructor
- Always returns a new Date instance (does not mutate input)
- No exceptions are thrown; invalid inputs return Invalid Date

## Use Cases

- **Weekly Reports**: Determine the start of a reporting week.
- **Calendar Views**: Find the first day to render in a week view.

## Usage Examples

```typescript
import { startOfWeek } from "chronia";

// June 19, 2024 is a Wednesday
startOfWeek(new Date(2024, 5, 19, 14, 30)); // Returns: June 16, 2024 00:00:00.000 (Sunday)
startOfWeek(new Date(2024, 5, 19), { weekStartsOn: 1 }); // Returns: June 17, 2024 00:00:00.000 (Monday)

// Crosses year boundaries
startOfWeek(new Date(2025, 0, 1)); // Returns: December 29, 2024 00:00:00.000

// Invalid input returns Invalid Date
startOfWeek(new Date("invalid")); // Returns: Invalid Date
```
