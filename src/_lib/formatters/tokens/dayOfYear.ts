import { DateFields, Formatter } from "../../../types";
import { daysInMonth } from "../../calendar";

function getDayOfYear(fields: DateFields): number {
  let dayOfYear = fields.day;
  for (let month = 1; month <= fields.month; month++) {
    dayOfYear += daysInMonth(fields.year, month);
  }
  return dayOfYear;
}

export const formatDayOfYear: Formatter = (fields, token) => {
  const dayOfYear = getDayOfYear(fields);
  switch (token) {
    case "D":
      return String(dayOfYear);
    case "DD":
      return String(dayOfYear).padStart(2, "0");
    case "DDD":
      return String(dayOfYear).padStart(3, "0");
    default:
      return String(dayOfYear);
  }
};
