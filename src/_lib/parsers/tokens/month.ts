import { Parser } from "../../../types";
import { getMonthName } from "../../localeHelpers";
import { findLongestMatch } from "../findLongestMatch";

export const parseMonth: Parser = (
  input,
  position,
  token,
  locale,
  dateComponents,
) => {
  // Handle numeric month formats
  if (token === "M" || token === "MM") {
    let monthStr = "";
    const maxLength = token === "M" ? 2 : 2;

    for (let i = 0; i < maxLength && position + i < input.length; i++) {
      const char = input[position + i];
      if (!/\d/.test(char)) {
        if (i === 0) return null;
        break;
      }
      monthStr += char;
    }

    if (monthStr.length === 0) return null;
    if (token === "MM" && monthStr.length !== 2) return null;

    const month = parseInt(monthStr, 10);
    if (month < 1 || month > 12) return null;

    dateComponents.month = month - 1; // Convert to 0-based index
    dateComponents._monthParsed = true;
    // Reset day to 1 only if day wasn't explicitly parsed
    if (!dateComponents._dayParsed) {
      dateComponents.day = 1;
    }
    return { position: position + monthStr.length };
  }

  // Handle text month formats (MMM, MMMM, MMMMM)
  if (token === "MMM" || token === "MMMM" || token === "MMMMM") {
    const width =
      token === "MMM" ? "abbr" : token === "MMMM" ? "wide" : "narrow";

    const monthNames = Array.from({ length: 12 }, (_, monthIndex) =>
      getMonthName(locale, monthIndex, width),
    );
    const monthIndex = findLongestMatch(
      monthNames,
      (monthName) =>
        input.slice(position, position + monthName.length).toLowerCase() ===
        monthName.toLowerCase(),
    );
    if (monthIndex !== -1) {
      dateComponents.month = monthIndex;
      dateComponents._monthParsed = true;
      if (!dateComponents._dayParsed) {
        dateComponents.day = 1;
      }
      return { position: position + monthNames[monthIndex].length };
    }
  }

  return null;
};
