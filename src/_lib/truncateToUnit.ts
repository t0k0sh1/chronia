export function truncateToUnit(
  date: Date,
  unit: "year" | "month" | "day" | "hour" | "minute" | "second" | "millisecond",
): Date {
  // Fast path: build the result with one constructor call instead of two
  // setters. The constructor maps years 0-99 to 1900-1999, so those years
  // (and negative ones, and invalid dates) take the setter path below.
  if (unit === "year" || unit === "month") {
    const year = date instanceof Date ? date.getFullYear() : NaN;
    if (year >= 100) {
      return new Date(year, unit === "year" ? 0 : date.getMonth(), 1);
    }
  }

  const d = new Date(date);

  switch (unit) {
    case "year":
      d.setMonth(0, 1);
      d.setHours(0, 0, 0, 0);
      break;
    case "month":
      d.setDate(1);
      d.setHours(0, 0, 0, 0);
      break;
    case "day":
      d.setHours(0, 0, 0, 0);
      break;
    case "hour":
      d.setMinutes(0, 0, 0);
      break;
    case "minute":
      d.setSeconds(0, 0);
      break;
    case "second":
      d.setMilliseconds(0);
      break;
    case "millisecond":
      // do nothing
      break;
  }

  return d;
}
