# getDaysInMonth

## Overview

The `getDaysInMonth` function returns the number of days (28-31) in the month of a given Date object, timestamp, or ISO 8601 string, accounting for leap years.

## Signature

```typescript
function getDaysInMonth(date: DateInput): number;
```

## Parameters

| Parameter | Type        | Description                                                                   |
| --------- | ----------- | ----------------------------------------------------------------------------- |
| `date`    | `DateInput` | A Date object, numeric timestamp, or ISO 8601 string whose month is inspected |

## Return Value

| Type     | Description                                                               |
| -------- | ------------------------------------------------------------------------- |
| `number` | The number of days in the month (28-31), or `NaN` if the input is invalid |

## Description

The `getDaysInMonth` function determines the month and year of the given date in the local timezone and returns how many days that month has. February has 29 days in leap years and 28 days otherwise. It validates the input before processing and returns `NaN` for invalid inputs rather than throwing exceptions.

### Specification

#### Returns the number of days when:

- The argument is a valid `Date` object
- The argument is a finite numeric timestamp
- The argument is a valid ISO 8601 string

#### Returns `NaN` when:

- The argument is an Invalid Date object (e.g., `new Date('invalid')`)
- The argument is `NaN`, `Infinity`, or `-Infinity`
- The argument is an invalid date string

### Behavior Notes

- No exceptions are thrown; invalid values return `NaN`
- Uses the month and year in the local timezone
- Follows the proleptic Gregorian calendar, so years 0-99 and negative years are handled correctly (e.g., February of year 0 has 29 days)
- The time of day does not affect the result

## Use Cases

- **Calendar Rendering**: Determine how many day cells to render for a month view.
- **Input Validation**: Check that a day entered by a user does not exceed the length of the selected month.
- **Proration**: Calculate daily rates by dividing a monthly amount by the number of days in the month.

## Usage Examples

### Calendar Rendering

```typescript
import { getDaysInMonth } from "chronia";

function getMonthDays(date: Date): number[] {
  const days = getDaysInMonth(date);
  return Array.from({ length: days }, (_, i) => i + 1);
}

getMonthDays(new Date(2024, 1, 1)).length; // Returns: 29
```

### Proration

```typescript
import { getDaysInMonth } from "chronia";

function dailyRate(monthlyAmount: number, date: Date): number {
  return monthlyAmount / getDaysInMonth(date);
}

dailyRate(3000, new Date(2025, 3, 1)); // Returns: 100 (April has 30 days)
```

### Edge Cases

```typescript
import { getDaysInMonth } from "chronia";

// Leap year rules
getDaysInMonth(new Date(2024, 1, 1)); // Returns: 29
getDaysInMonth(new Date(2023, 1, 1)); // Returns: 28
getDaysInMonth(new Date(2000, 1, 1)); // Returns: 29 (divisible by 400)
getDaysInMonth(new Date(1900, 1, 1)); // Returns: 28 (divisible by 100 but not 400)

// Timestamp and ISO 8601 string
getDaysInMonth(new Date(2025, 0, 15).getTime()); // Returns: 31
getDaysInMonth("2025-04-10T12:00:00"); // Returns: 30

// Invalid input returns NaN
getDaysInMonth(new Date("invalid")); // Returns: NaN
getDaysInMonth(NaN); // Returns: NaN
```
