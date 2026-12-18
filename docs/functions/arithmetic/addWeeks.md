# addWeeks

## Overview

The `addWeeks` function adds a specified number of weeks to a given date and returns a new Date object. One week is 7 calendar days.

## Signature

```typescript
function addWeeks(date: DateInput, amount: number): Date;
```

## Parameters

| Parameter | Type        | Description                                                           |
| --------- | ----------- | --------------------------------------------------------------------- |
| `date`    | `DateInput` | The base date as a Date object, numeric timestamp, or ISO 8601 string |
| `amount`  | `number`    | The number of weeks to add (can be negative to subtract)              |

## Return Value

| Type   | Description                                                                                         |
| ------ | --------------------------------------------------------------------------------------------------- |
| `Date` | A new Date object with the specified number of weeks added, or Invalid Date if any input is invalid |

## Description

The `addWeeks` function performs week-based date arithmetic by moving the date forward by `amount × 7` calendar days. It validates all inputs before processing and always returns a new Date instance without mutating the original date.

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
- Equivalent to `addDays(date, Math.trunc(amount) * 7)`
- No exceptions are thrown; invalid inputs return Invalid Date

## Use Cases

- **Weekly Schedules**: Compute the next or previous occurrence of a weekly meeting or recurring task.
- **Deadlines**: Calculate dates that are a number of weeks forward, such as a two-week sprint end or a notice period.

## Usage Examples

```typescript
import { addWeeks } from "chronia";

addWeeks(new Date(2025, 0, 1), 2); // Returns: Date for January 15, 2025
addWeeks(new Date(2025, 0, 15), -1); // Returns: Date for January 8, 2025
addWeeks(new Date(2025, 0, 1, 14, 30), 1); // Returns: Date for January 8, 2025, 14:30

// Fractional amounts are truncated
addWeeks(new Date(2025, 0, 15), 1.9); // Returns: Date for January 22, 2025

// Invalid inputs return Invalid Date
addWeeks(new Date("invalid"), 1); // Returns: Invalid Date
addWeeks(new Date(2025, 0, 1), NaN); // Returns: Invalid Date
```
