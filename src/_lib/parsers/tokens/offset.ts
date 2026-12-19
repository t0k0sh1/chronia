import { Parser } from "../../../types";

const SECOND_MS = 1000;

// Indexed by token length - 1; the 4- and 5-letter forms accept seconds.
const offsetPatterns: RegExp[] = [
  /([+-])(\d{2})(\d{2})?/y,
  /([+-])(\d{2})(\d{2})/y,
  /([+-])(\d{2}):(\d{2})/y,
  /([+-])(\d{2})(\d{2})(\d{2})?/y,
  /([+-])(\d{2}):(\d{2})(?::(\d{2}))?/y,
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

  const pattern = offsetPatterns[Math.min(token.length, 5) - 1];
  pattern.lastIndex = position;
  const match = pattern.exec(input);
  if (match === null) return null;

  const [text, sign, hoursStr, minutesStr = "00", secondsStr = "00"] = match;
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr);
  const seconds = Number(secondsStr);
  if (hours > 23 || minutes > 59 || seconds > 59) return null;

  dateComponents.offset =
    (sign === "-" ? -1 : 1) *
    (hours * 3600 + minutes * 60 + seconds) *
    SECOND_MS;
  return { position: position + text.length };
};
