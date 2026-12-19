# isSameWeek

## Overview

The `isSameWeek` function checks whether two dates fall in the same week. The first day of the week is configurable with `weekStartsOn` and defaults to Sunday.

## Signature

```typescript
function isSameWeek(
  dateLeft: DateInput,
  dateRight: DateInput,
  options?: WeekOptions,
): boolean;
```

## Parameters

| Parameter              | Type                              | Description                                                                 |
| ---------------------- | --------------------------------- | --------------------------------------------------------------------------- |
| `dateLeft`             | `DateInput`                       | The first date as a Date object, numeric timestamp, or ISO 8601 string      |
| `dateRight`            | `DateInput`                       | The second date as a Date object, numeric timestamp, or ISO 8601 string     |
| `options.weekStartsOn` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | The first day of the week, 0 (Sunday) through 6 (Saturday). Defaults to `0` |

## Return Value

| Type      | Description                                                                             |
| --------- | --------------------------------------------------------------------------------------- |
| `boolean` | `true` if both dates are in the same week, `false` otherwise or if any input is invalid |

## Description

Two dates are in the same week when they have the same [`startOfWeek`](../boundaries/startOfWeek.md) for the given `weekStartsOn`. This is equivalent to `diffWeeks(dateLeft, dateRight, options) === 0`, in the same way that `isSameDay` is based on `diffDays`.

### Specification

#### Returns `true` when:

- Both inputs are valid and fall in the same week in the local timezone

#### Returns `false` when:

- The dates fall in different weeks
- Either date is an Invalid Date, `NaN`, `Infinity`, `-Infinity`, or an invalid string
- `options.weekStartsOn` is not an integer from 0 to 6, including `null` (possible when called from JavaScript)

### Behavior Notes

- Uses the local timezone
- A week can span two months or two years
- The week start is not derived from a locale; pass `weekStartsOn` explicitly
- No exceptions are thrown; invalid inputs return `false`

## Use Cases

- **Weekly Grouping**: Group events or records that belong to the same week.
- **Calendar Highlighting**: Highlight all days in the currently selected week.

## Usage Examples

```typescript
import { isSameWeek } from "chronia";

// Weeks start on Sunday by default
isSameWeek(new Date(2024, 5, 16), new Date(2024, 5, 22)); // Returns: true
isSameWeek(new Date(2024, 5, 22), new Date(2024, 5, 23)); // Returns: false

// Weeks starting on Monday
isSameWeek(new Date(2024, 5, 22), new Date(2024, 5, 23), { weekStartsOn: 1 }); // Returns: true

// A week can span two years
isSameWeek(new Date(2024, 11, 31), new Date(2025, 0, 4)); // Returns: true

// Invalid input returns false
isSameWeek(new Date("invalid"), new Date(2024, 5, 16)); // Returns: false
```
