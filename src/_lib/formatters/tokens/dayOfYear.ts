import { Formatter } from "../../../types";
import { truncateToUnit } from "../../truncateToUnit";
import { diffDays } from "../../../diffDays";

function getDayOfYear(date: Date): number {
  return diffDays(date, truncateToUnit(date, "year")) + 1;
}

export const formatDayOfYear: Formatter = (date, token) => {
  const dayOfYear = getDayOfYear(date);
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
