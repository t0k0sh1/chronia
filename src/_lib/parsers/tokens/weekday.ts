import { Parser } from "../../../types";
import { defaultLocale } from "../../defaultLocale";
import { findShortestMatch } from "../findShortestMatch";

export const parseWeekday: Parser = (
  input,
  position,
  token,
  locale,
  _dateComponents,
  longerThan = -1,
) => {
  // Weekday parsing doesn't affect the date components directly
  // It's mainly for validation - ensuring the parsed weekday matches the date

  // Determine width based on token
  const widthMap: { [key: string]: "narrow" | "abbr" | "wide" } = {
    E: "abbr",
    EE: "abbr",
    EEE: "abbr",
    EEEE: "wide",
    EEEEE: "narrow",
  };

  // Use default width "abbr" for unknown tokens when locale is provided
  // Return null for unknown tokens when locale is not provided
  const width = widthMap[token] || (locale ? "abbr" : undefined);

  // Return null for unsupported tokens when no locale
  if (!width) {
    return null;
  }

  const weekdayNames = (locale || defaultLocale).weekday[width];
  const weekdayIndex = findShortestMatch(
    weekdayNames,
    longerThan,
    (weekdayName) => input.startsWith(weekdayName, position),
  );
  return weekdayIndex === -1
    ? null
    : { position: position + weekdayNames[weekdayIndex].length };
};
