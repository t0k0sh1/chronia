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
      return truncateTime(d, msIntoHour);
    case "minute":
      return truncateTime(d, msIntoMinute);
    case "second":
      return new Date(d.getTime() - d.getMilliseconds());
    case "millisecond":
      // do nothing
      break;
  }

  return d;
}

const msIntoMinute = (date: Date): number =>
  date.getSeconds() * 1_000 + date.getMilliseconds();
const msIntoHour = (date: Date): number =>
  date.getMinutes() * 60_000 + msIntoMinute(date);

function truncateTime(date: Date, msIntoUnit: (date: Date) => number): Date {
  const time = date.getTime();
  const unitStart = new Date(time - msIntoUnit(date));
  if (
    isNaN(unitStart.getTime()) ||
    (msIntoUnit(unitStart) === 0 &&
      unitStart.getTimezoneOffset() === date.getTimezoneOffset())
  )
    return unitStart;
  return new Date(
    earliestTimeWithOffset(unitStart.getTime(), time, offsetAt(time)),
  );
}

function offsetAt(time: number): number {
  const date = new Date(time);
  const wallClockAsUtc = new Date(0);
  wallClockAsUtc.setUTCFullYear(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );
  wallClockAsUtc.setUTCHours(
    date.getHours(),
    date.getMinutes(),
    date.getSeconds(),
    date.getMilliseconds(),
  );
  return wallClockAsUtc.getTime() - time;
}

function earliestTimeWithOffset(
  before: number,
  time: number,
  offset: number,
): number {
  let low = before;
  let high = time;
  while (high - low > 1) {
    const middle = Math.floor((low + high) / 2);
    if (offsetAt(middle) === offset) high = middle;
    else low = middle;
  }
  return high;
}
