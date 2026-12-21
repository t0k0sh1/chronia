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

const msPer400Years = 146_097 * 86_400_000;

function offsetAt(time: number): number {
  const date = new Date(time);
  const year = date.getFullYear();
  const yearsShifted = year >= 0 && year < 100 ? 400 : 0;
  const wallClockAsUtc = Date.UTC(
    year + yearsShifted,
    date.getMonth(),
    date.getDate(),
    date.getHours(),
    date.getMinutes(),
    date.getSeconds(),
    date.getMilliseconds(),
  );
  return wallClockAsUtc - (yearsShifted ? msPer400Years : 0) - time;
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

export const lessThanShortestGapBetweenOffsetChanges: number =
  6 * 24 * 60 * 60 * 1000;

export function diffUnitStarts(
  left: Date,
  right: Date,
  unit: "hour" | "minute",
): number {
  const leftStart = truncateToUnit(left, unit).getTime();
  const rightStart = truncateToUnit(right, unit).getTime();
  if (isNaN(leftStart) || isNaN(rightStart)) return NaN;
  const unitMs = unit === "hour" ? 3_600_000 : 60_000;
  return leftStart >= rightStart
    ? countUnitStartsAfter(rightStart, leftStart, unitMs)
    : -countUnitStartsAfter(leftStart, rightStart, unitMs);
}

function countUnitStartsAfter(
  from: number,
  to: number,
  unitMs: number,
): number {
  const alignedUpTo = (time: number, offset: number): number =>
    Math.floor((time + offset) / unitMs);
  let count = 0;
  let runStart = from;
  let runOffset = offsetAt(from);
  for (const change of offsetChangesAfter(from, to)) {
    const offset = offsetAt(change);
    if (offset === runOffset) continue;
    count +=
      alignedUpTo(change - 1, runOffset) - alignedUpTo(runStart, runOffset) + 1;
    runStart = change;
    runOffset = offset;
  }
  return count + alignedUpTo(to, runOffset) - alignedUpTo(runStart, runOffset);
}

interface ZonedDateTime {
  readonly epochMilliseconds: number;
  getTimeZoneTransition(direction: "next"): ZonedDateTime | null;
}

interface TemporalNamespace {
  Now?: { timeZoneId?(): string };
  Instant?: {
    fromEpochMilliseconds(epochMilliseconds: number): {
      toZonedDateTimeISO(timeZone: string): ZonedDateTime;
    };
  };
  ZonedDateTime?: { prototype: Partial<ZonedDateTime> };
}

function offsetChangesAfter(from: number, to: number): number[] {
  return (
    (to - from > lessThanShortestGapBetweenOffsetChanges &&
      temporalTransitionsAfter(from, to)) ||
    probedOffsetChangesAfter(from, to)
  );
}

function temporalTransitionsAfter(
  from: number,
  to: number,
): number[] | undefined {
  const temporal = (globalThis as { Temporal?: TemporalNamespace }).Temporal;
  if (
    !temporal?.Instant ||
    typeof temporal.Now?.timeZoneId !== "function" ||
    typeof temporal.ZonedDateTime?.prototype.getTimeZoneTransition !==
      "function"
  )
    return undefined;
  const transitions: number[] = [];
  let transition: ZonedDateTime | null = temporal.Instant.fromEpochMilliseconds(
    from,
  ).toZonedDateTimeISO(temporal.Now.timeZoneId());
  while (
    (transition = transition.getTimeZoneTransition("next")) &&
    transition.epochMilliseconds <= to
  ) {
    transitions.push(transition.epochMilliseconds);
  }
  return transitions;
}

function probedOffsetChangesAfter(from: number, to: number): number[] {
  const changes: number[] = [];
  let lowOffset = offsetAt(from);
  for (
    let low = from;
    low < to;
    low += lessThanShortestGapBetweenOffsetChanges
  ) {
    const high = Math.min(low + lessThanShortestGapBetweenOffsetChanges, to);
    const highOffset = offsetAt(high);
    if (highOffset !== lowOffset) {
      changes.push(earliestTimeWithOffset(low, high, highOffset));
      lowOffset = highOffset;
    }
  }
  return changes;
}
