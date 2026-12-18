# getWeekday

## Overview

The `getWeekday` function returns the day of the week (0-6, Sunday to Saturday) of a given Date object, timestamp, or ISO 8601 string, matching the native `Date.prototype.getDay()` with Chronia's input validation.

> **Note:** Chronia's [`getDay`](./getDay.md) returns the day of the month (1-31), not the day of the week. Use `getWeekday` for the day of the week.

## Signature

```typescript
function getWeekday(date: DateInput): number;
```

## Parameters

| Parameter | Type        | Description                                                                  |
| --------- | ----------- | ---------------------------------------------------------------------------- |
| `date`    | `DateInput` | A Date object, numeric timestamp, or ISO 8601 string whose weekday is needed |

## Return Value

| Type     | Description                                                                      |
| -------- | -------------------------------------------------------------------------------- |
| `number` | The day of the week (0 = Sunday, 6 = Saturday), or `NaN` if the input is invalid |

## Description

The `getWeekday` function returns the day of the week of the given date in the local timezone. The numbering matches the native `Date.prototype.getDay()` and the index of the locale `weekday` arrays used by `format`.

### Specification

#### Returns a number (0-6) when:

- The argument is a valid `Date` object
- The argument is a finite numeric timestamp
- The argument is a valid ISO 8601 string

#### Returns `NaN` when:

- The argument is an Invalid Date object (e.g., `new Date('invalid')`)
- The argument is `NaN`, `Infinity`, or `-Infinity`
- The argument is an invalid date string

### Behavior Notes

- No exceptions are thrown; invalid values return `NaN`
- Returns the weekday in the **local timezone**, not UTC
- Numbering: 0 = Sunday, 1 = Monday, 2 = Tuesday, 3 = Wednesday, 4 = Thursday, 5 = Friday, 6 = Saturday

## Use Cases

- **Business Day Checks**: Determine whether a date falls on a weekend.
- **Scheduling**: Run logic only on specific days of the week.
- **Calendar Layout**: Find the column of the first day of a month in a calendar grid.

## Usage Examples

### Business Day Checks

```typescript
import { getWeekday } from "chronia";

function isWeekend(date: Date): boolean {
  const weekday = getWeekday(date);
  return weekday === 0 || weekday === 6;
}

isWeekend(new Date(2024, 5, 22)); // Returns: true (Saturday)
isWeekend(new Date(2024, 5, 24)); // Returns: false (Monday)
```

### Calendar Layout

```typescript
import { getWeekday, startOfMonth } from "chronia";

// Number of empty cells before the 1st in a Sunday-first calendar grid
const offset = getWeekday(startOfMonth(new Date(2024, 5, 15)));
// Returns: 6 (June 1, 2024 is a Saturday)
```

### Edge Cases

```typescript
import { getWeekday } from "chronia";

getWeekday(new Date(2024, 5, 16)); // Returns: 0 (Sunday)
getWeekday(new Date(2024, 0, 1).getTime()); // Returns: 1 (Monday)
getWeekday("2024-01-01T12:00:00"); // Returns: 1 (Monday)

// Invalid input returns NaN
getWeekday(new Date("invalid")); // Returns: NaN
getWeekday(NaN); // Returns: NaN
```
