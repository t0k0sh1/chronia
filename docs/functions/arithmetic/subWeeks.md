# subWeeks

## Overview

The `subWeeks` function subtracts a specified number of weeks from a given date and returns a new Date object. One week is 7 calendar days.

## Signature

```typescript
function subWeeks(date: DateInput, amount: number): Date;
```

## Parameters

| Parameter | Type        | Description                                                           |
| --------- | ----------- | --------------------------------------------------------------------- |
| `date`    | `DateInput` | The base date as a Date object, numeric timestamp, or ISO 8601 string |
| `amount`  | `number`    | The number of weeks to subtract (can be negative to add)              |

## Return Value

| Type   | Description                                                                                              |
| ------ | -------------------------------------------------------------------------------------------------------- |
| `Date` | A new Date object with the specified number of weeks subtracted, or Invalid Date if any input is invalid |

## Description

The `subWeeks` function performs week-based date arithmetic by moving the date backward by `amount × 7` calendar days. It validates all inputs before processing and always returns a new Date instance without mutating the original date.

### Specification

#### Returns a valid `Date` when:

- `date` is a valid Date object, finite timestamp, or valid ISO 8601 string
- `amount` is a finite number (positive, negative, or zero)

#### Returns Invalid Date when:

- `date` is an Invalid Date, `NaN`, `Infinity`, `-Infinity`, or an invalid string
- `amount` is `NaN`, `Infinity`, or `-Infinity`

### Behavior Notes

- Fractional amounts are truncated toward zero before converting to days (`1.9` → 1 week, `-1.9` → -1 week)
- Weeks are counted in calendar days, so the local time of day is kept across DST transitions
- Equivalent to `addWeeks(date, -amount)`
- No exceptions are thrown; invalid inputs return Invalid Date

## Use Cases

- **Weekly Schedules**: Compute the next or previous occurrence of a weekly meeting or recurring task.
- **Deadlines**: Calculate dates that are a number of weeks backward, such as a two-week sprint end or a notice period.

## Usage Examples

```typescript
import { subWeeks } from "chronia";

subWeeks(new Date(2025, 0, 15), 2); // Returns: Date for January 1, 2025
subWeeks(new Date(2025, 0, 1), -1); // Returns: Date for January 8, 2025
subWeeks(new Date(2025, 0, 8, 14, 30), 1); // Returns: Date for January 1, 2025, 14:30

// Fractional amounts are truncated
subWeeks(new Date(2025, 0, 15), 1.9); // Returns: Date for January 8, 2025

// Invalid inputs return Invalid Date
subWeeks(new Date("invalid"), 1); // Returns: Invalid Date
subWeeks(new Date(2025, 0, 1), NaN); // Returns: Invalid Date
```
