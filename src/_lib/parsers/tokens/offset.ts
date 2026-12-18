import { Parser } from "../../../types";

const MINUTE_MS = 60 * 1000;

const offsetPatterns: RegExp[] = [
  /([+-])(\d{2})(\d{2})?/y,
  /([+-])(\d{2})(\d{2})/y,
  /([+-])(\d{2}):(\d{2})/y,
];

export const parseOffset: Parser = (
  input,
  position,
  token,
  _locale,
  dateComponents,
) => {
  if (token[0] === "X" && input[position] === "Z") {
    dateComponents.offset = 0;
    return { position: position + 1 };
  }

  const pattern = offsetPatterns[Math.min(token.length, 3) - 1];
  pattern.lastIndex = position;
  const match = pattern.exec(input);
  if (match === null) return null;

  const [text, sign, hoursStr, minutesStr = "00"] = match;
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr);
  if (hours > 23 || minutes > 59) return null;

  dateComponents.offset =
    (sign === "-" ? -1 : 1) * (hours * 60 + minutes) * MINUTE_MS;
  return { position: position + text.length };
};
