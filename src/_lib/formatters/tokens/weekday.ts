import { Formatter } from "../../../types";
import { getWeekdayName } from "../../localeHelpers";

export const formatWeekday: Formatter = (fields, token, locale) => {
  const weekday = fields.weekday;

  switch (token) {
    case "EEE":
      return getWeekdayName(locale, weekday, "abbr");
    case "EEEE":
      return getWeekdayName(locale, weekday, "wide");
    case "EEEEE":
      return getWeekdayName(locale, weekday, "narrow");
    default: // E, EE, or unknown tokens
      return getWeekdayName(locale, weekday, "abbr");
  }
};
