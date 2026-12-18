import { parseEra } from "./era";
import { parseYear } from "./year";
import { parseMonth } from "./month";
import { parseDay } from "./day";
import { parseHour } from "./hour";
import { parseHour12 } from "./hour12";
import { parseMinute } from "./minute";
import { parseSecond } from "./second";
import { parseMillisecond } from "./millisecond";
import { parseDayPeriod } from "./dayPeriod";
import { parseDayOfYear } from "./dayOfYear";
import { parseWeekday } from "./weekday";
import { parseOffset } from "./offset";

export const tokens: {
  parseEra: typeof parseEra;
  parseYear: typeof parseYear;
  parseMonth: typeof parseMonth;
  parseDay: typeof parseDay;
  parseHour: typeof parseHour;
  parseHour12: typeof parseHour12;
  parseMinute: typeof parseMinute;
  parseSecond: typeof parseSecond;
  parseMillisecond: typeof parseMillisecond;
  parseDayPeriod: typeof parseDayPeriod;
  parseDayOfYear: typeof parseDayOfYear;
  parseWeekday: typeof parseWeekday;
  parseOffset: typeof parseOffset;
} = {
  parseEra,
  parseYear,
  parseMonth,
  parseDay,
  parseHour,
  parseHour12,
  parseMinute,
  parseSecond,
  parseMillisecond,
  parseDayPeriod,
  parseDayOfYear,
  parseWeekday,
  parseOffset,
};
