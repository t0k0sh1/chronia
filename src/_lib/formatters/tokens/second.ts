import { Formatter } from "../../../types";

export const formatSecond: Formatter = (fields, token) => {
  const secondsStr = String(fields.seconds);
  switch (token) {
    case "ss":
      return secondsStr.padStart(2, "0");
    case "s":
    default:
      return secondsStr;
  }
};
