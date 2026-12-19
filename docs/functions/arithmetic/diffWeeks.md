# diffWeeks

## Overview

The `diffWeeks` function calculates the difference in calendar weeks between two dates. It counts week boundaries crossed, not elapsed 7-day periods. The first day of the week is configurable with `weekStartsOn` and defaults to Sunday.

## Signature

```typescript
function diffWeeks(
  dateLeft: DateInput,
  dateRight: DateInput,
  options?: WeekOptions,
): number;
```

## Parameters

| Parameter              | Type                              | Description                                                                 |
| ---------------------- | --------------------------------- | --------------------------------------------------------------------------- |
| `dateLeft`             | `DateInput`                       | The first date as a Date object, numeric timestamp, or ISO 8601 string      |
| `dateRight`            | `DateInput`                       | The second date as a Date object, numeric timestamp, or ISO 8601 string     |
| `options.weekStartsOn` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | The first day of the week, 0 (Sunday) through 6 (Saturday). Defaults to `0` |

## Return Value

| Type     | Description                                                                                                       |
| -------- | ----------------------------------------------------------------------------------------------------------------- |
| `number` | The difference in calendar weeks (negative if `dateLeft` is before `dateRight`), or `NaN` if any input is invalid |

## Description

Both dates are moved to the start of their week (see [`startOfWeek`](../boundaries/startOfWeek.md)) before subtracting, consistent with the other `diff*` functions, which truncate both dates to the unit first (for example, `diffDays` compares at midnight).

As a result, the function counts week boundaries crossed, not elapsed 7-day periods. With `weekStartsOn: 0`:

- Saturday, June 22, 2024 to Sunday, June 23, 2024 is **1** week (one day apart, but a new week starts)
- Sunday, June 16, 2024 to Saturday, June 22, 2024 is **0** weeks (six days apart, same week)

### Specification

#### Returns an integer when:

- Both dates are valid Date objects, finite timestamps, or valid ISO 8601 strings
- `options` is omitted, or `options.weekStartsOn` is omitted or an integer from 0 to 6

#### Returns `NaN` when:

- Either date is an Invalid Date, `NaN`, `Infinity`, `-Infinity`, or an invalid string
- `options.weekStartsOn` is not an integer from 0 to 6, including `null` (possible when called from JavaScript)

### Behavior Notes

- Uses the local timezone; DST transitions do not affect the result
- Time components are ignored
- The week start is not derived from a locale; pass `weekStartsOn` explicitly
- No exceptions are thrown; invalid inputs return `NaN`

## Use Cases

- **Weekly Reports**: Count how many reporting weeks lie between two dates.
- **Sprint Tracking**: Determine how many weeks ago a task was created, aligned to sprint weeks.

## Usage Examples

```typescript
import { diffWeeks } from "chronia";

// Week boundaries crossed (weeks start on Sunday by default)
diffWeeks(new Date(2024, 5, 23), new Date(2024, 5, 22)); // Returns: 1
diffWeeks(new Date(2024, 5, 22), new Date(2024, 5, 16)); // Returns: 0

// Weeks starting on Monday
diffWeeks(new Date(2024, 5, 23), new Date(2024, 5, 22), { weekStartsOn: 1 }); // Returns: 0

// Negative when the first date is earlier
diffWeeks(new Date(2024, 5, 16), new Date(2024, 6, 1)); // Returns: -2

// Invalid input returns NaN
diffWeeks(new Date("invalid"), new Date(2024, 5, 16)); // Returns: NaN
```
