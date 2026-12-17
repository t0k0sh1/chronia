import { Parser } from "../../../types";

export const parseDayOfYear: Parser = (
  input,
  position,
  token,
  _locale,
  dateComponents,
) => {
  const maxLength = token.length <= 3 ? 3 : token.length;
  let dayStr = "";

  for (let i = 0; i < maxLength && position + i < input.length; i++) {
    const char = input[position + i];
    if (!/\d/.test(char)) {
      if (i === 0) return null;
      break;
    }
    dayStr += char;
  }

  if (dayStr.length === 0) return null;

  // For DD and DDD tokens, require exact length
  if (token === "DD" && dayStr.length !== 2) return null;
  if (token === "DDD" && dayStr.length !== 3) return null;

  const dayOfYear = parseInt(dayStr, 10);
  if (dayOfYear < 1 || dayOfYear > 366) return null;

  dateComponents.dayOfYear = dayOfYear;

  return { position: position + dayStr.length };
};

export function resolveDayOfYear(
  year: number,
  dayOfYear: number,
): { month: number; day: number } | null {
  const isLeapYear = new Date(year, 1, 29).getDate() === 29;
  const maxDaysInYear = isLeapYear ? 366 : 365;
  if (dayOfYear > maxDaysInYear) return null;

  const date = new Date(year, 0, dayOfYear);
  return { month: date.getMonth(), day: date.getDate() };
}
