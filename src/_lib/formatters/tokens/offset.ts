import { Formatter } from "../../../types";
import { wallClockAsUtc } from "../../timeZone";

const MINUTE_MS = 60 * 1000;

export const formatOffset: Formatter = (fields, token, _locale, date) => {
  const offsetMinutes = Math.trunc(
    (wallClockAsUtc(fields) - date.getTime()) / MINUTE_MS,
  );
  if (offsetMinutes === 0 && token[0] === "X") {
    return "Z";
  }
  const sign = offsetMinutes < 0 ? "-" : "+";
  const absolute = Math.abs(offsetMinutes);
  const hours = String(Math.floor(absolute / 60)).padStart(2, "0");
  const minutes = String(absolute % 60).padStart(2, "0");
  switch (token.length) {
    case 1:
      return minutes === "00" ? sign + hours : sign + hours + minutes;
    case 2:
      return sign + hours + minutes;
    default:
      return `${sign}${hours}:${minutes}`;
  }
};
