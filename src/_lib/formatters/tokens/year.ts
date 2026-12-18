import { Formatter } from "../../../types";

export const formatYear: Formatter = (fields, token) => {
  const rawYear = fields.year;
  const displayYear = rawYear > 0 ? rawYear : Math.abs(rawYear) + 1;
  const yearStr = String(displayYear);

  switch (token) {
    case "yyyy":
      return yearStr.padStart(4, "0");
    case "yyy":
      // Unicode standard (TR35): minimum 3 digits for 'yyy' token
      return yearStr.padStart(3, "0");
    case "yy":
      return yearStr.slice(-2).padStart(2, "0");
    case "y":
    default:
      return yearStr;
  }
};
