import { Formatter } from "../../../types";

export const formatDay: Formatter = (fields, token) => {
  const dayStr = String(fields.day);
  switch (token) {
    case "dd":
      return dayStr.padStart(2, "0");
    case "d":
    default:
      return dayStr;
  }
};
