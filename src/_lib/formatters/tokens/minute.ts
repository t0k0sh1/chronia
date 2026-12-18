import { Formatter } from "../../../types";

export const formatMinute: Formatter = (fields, token) => {
  const minutesStr = String(fields.minutes);
  switch (token) {
    case "mm":
      return minutesStr.padStart(2, "0");
    case "m":
    default:
      return minutesStr;
  }
};
