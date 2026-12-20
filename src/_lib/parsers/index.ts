import { Parser } from "../../types";
import { parseEra } from "./tokens/era";
import { parseYear } from "./tokens/year";
import { parseMonth } from "./tokens/month";
import { parseDay } from "./tokens/day";
import { parseHour } from "./tokens/hour";
import { parseHour12 } from "./tokens/hour12";
import { parseMinute } from "./tokens/minute";
import { parseSecond } from "./tokens/second";
import { parseMillisecond } from "./tokens/millisecond";
import { parseDayPeriod } from "./tokens/dayPeriod";
import { parseDayOfYear } from "./tokens/dayOfYear";
import { parseWeekday } from "./tokens/weekday";
import { parseOffset } from "./tokens/offset";

// Plain references (not property reads) so that bundlers can drop this table
// when format/parse is not used.
export const parsers: { [token: string]: Parser } = {
  G: parseEra,
  y: parseYear,
  M: parseMonth,
  d: parseDay,
  H: parseHour,
  h: parseHour12,
  m: parseMinute,
  s: parseSecond,
  S: parseMillisecond,
  a: parseDayPeriod,
  D: parseDayOfYear,
  E: parseWeekday,
  X: parseOffset,
  x: parseOffset,
};

export const parsersWithAlternatives: ReadonlySet<Parser> = new Set([
  parseMonth,
  parseWeekday,
]);
