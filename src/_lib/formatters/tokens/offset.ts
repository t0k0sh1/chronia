import { Formatter } from "../../../types";
import { wallClockAsUtc } from "../../timeZone";

const SECOND_MS = 1000;

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export const formatOffset: Formatter = (fields, token, _locale, date) => {
  const offsetSeconds = Math.trunc(
    (wallClockAsUtc(fields) - date.getTime()) / SECOND_MS,
  );
  // Offsets are truncated to minutes except in the 4- and 5-letter forms,
  // which add seconds when there are any (local mean time).
  const withSeconds = token.length >= 4;
  const shown = withSeconds
    ? offsetSeconds
    : Math.trunc(offsetSeconds / 60) * 60;
  if (shown === 0 && token[0] === "X") {
    return "Z";
  }
  const sign = shown < 0 ? "-" : "+";
  const absolute = Math.abs(shown);
  const hours = pad(Math.floor(absolute / 3600));
  const minutes = pad(Math.floor(absolute / 60) % 60);
  const seconds = absolute % 60 === 0 ? "" : pad(absolute % 60);
  switch (token.length) {
    case 1:
      return minutes === "00" ? sign + hours : sign + hours + minutes;
    case 2:
      return sign + hours + minutes;
    case 3:
      return `${sign}${hours}:${minutes}`;
    case 4:
      return sign + hours + minutes + seconds;
    default:
      return `${sign}${hours}:${minutes}${seconds && `:${seconds}`}`;
  }
};
