# isLeapYear

## Overview

The `isLeapYear` function checks whether the year of a given Date object, timestamp, or ISO 8601 string is a leap year in the Gregorian calendar.

## Signature

```typescript
function isLeapYear(date: DateInput): boolean;
```

## Parameters

| Parameter | Type        | Description                                                                |
| --------- | ----------- | -------------------------------------------------------------------------- |
| `date`    | `DateInput` | A Date object, numeric timestamp, or ISO 8601 string whose year is checked |

## Return Value

| Type      | Description                                                                        |
| --------- | ---------------------------------------------------------------------------------- |
| `boolean` | `true` if the year is a leap year, `false` if it is not or if the input is invalid |

## Description

The `isLeapYear` function determines the year of the given date in the local timezone and applies the Gregorian leap year rules:

- Years divisible by 400 are leap years
- Years divisible by 100 but not by 400 are not leap years
- Years divisible by 4 but not by 100 are leap years
- All other years are not leap years

It validates the input before processing and returns `false` for invalid inputs, consistent with other `is*` functions.

### Specification

#### Returns `true` when:

- The input is valid and its year in the local timezone is a leap year

#### Returns `false` when:

- The input is valid and its year in the local timezone is not a leap year
- The argument is an Invalid Date object (e.g., `new Date('invalid')`)
- The argument is `NaN`, `Infinity`, or `-Infinity`
- The argument is an invalid date string

### Behavior Notes

- **A number is a timestamp, not a year**: `isLeapYear(2024)` checks the date 2024 milliseconds after the Unix epoch (1969 or 1970 in local time) and returns `false`. To check a year number, pass a date in that year, such as `isLeapYear(new Date(2024, 0, 1))`
- No exceptions are thrown; invalid values return `false`
- Uses the year in the local timezone
- Follows the proleptic Gregorian calendar, so years 0-99 and negative years are handled correctly (e.g., year 0, which is 1 BC, is a leap year)

## Use Cases

- **Date Validation**: Decide whether February 29 is allowed for a given year.
- **Year Length Calculations**: Determine whether a year has 365 or 366 days.
- **Calendar Display**: Highlight leap years in a calendar or year picker.

## Usage Examples

### Year Length

```typescript
import { isLeapYear } from "chronia";

function daysInYear(date: Date): number {
  return isLeapYear(date) ? 366 : 365;
}

daysInYear(new Date(2024, 0, 1)); // Returns: 366
daysInYear(new Date(2025, 0, 1)); // Returns: 365
```

### Edge Cases

```typescript
import { isLeapYear } from "chronia";

// Leap year rules
isLeapYear(new Date(2024, 0, 1)); // Returns: true
isLeapYear(new Date(2023, 0, 1)); // Returns: false
isLeapYear(new Date(2000, 0, 1)); // Returns: true (divisible by 400)
isLeapYear(new Date(1900, 0, 1)); // Returns: false (divisible by 100 but not 400)

// A number is a timestamp, not a year
isLeapYear(2024); // Returns: false (2024 ms after the Unix epoch)
isLeapYear(new Date(2024, 0, 1).getTime()); // Returns: true

// ISO 8601 string
isLeapYear("2024-06-15T12:00:00"); // Returns: true

// Invalid input returns false
isLeapYear(new Date("invalid")); // Returns: false
isLeapYear(NaN); // Returns: false
```
