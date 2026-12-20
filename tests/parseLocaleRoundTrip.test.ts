import { describe, it, expect } from "vitest";
import { format, parse } from "../src";
import * as locales from "../src/i18n";

const bundledLocales = Object.entries(locales);
const months = Array.from(
  { length: 12 },
  (_, month) => new Date(2024, month, 1),
);
const monthsOnFifth = Array.from(
  { length: 12 },
  (_, month) => new Date(2024, month, 5),
);
const weekdays = Array.from(
  { length: 7 },
  (_, day) => new Date(2024, 0, 7 + day),
);

describe("parse reads back what format writes with each bundled locale", () => {
  it.each(bundledLocales)("month names in %s", (_, locale) => {
    for (const pattern of ["MMM yyyy", "MMMM yyyy", "MMMyyyy", "MMMMyyyy"]) {
      for (const date of months) {
        const text = format(date, pattern, locale);
        expect(parse(text, pattern, { locale }), text).toEqual(date);
      }
    }
  });

  it.each(
    bundledLocales.filter(
      ([, locale]) => new Set(locale.month.narrow).size === 12,
    ),
  )("distinct narrow month names in %s", (_, locale) => {
    for (const pattern of ["MMMMM yyyy", "MMMMMyyyy"]) {
      for (const date of months) {
        const text = format(date, pattern, locale);
        expect(parse(text, pattern, { locale }), text).toEqual(date);
      }
    }
    for (const date of monthsOnFifth) {
      const text = format(date, "MMMMMdd yyyy", locale);
      expect(parse(text, "MMMMMdd yyyy", { locale }), text).toEqual(date);
    }
  });

  it.each(bundledLocales)("weekday names in %s", (_, locale) => {
    for (const pattern of [
      "EEE yyyy-MM-dd",
      "EEEE yyyy-MM-dd",
      "EEEEE yyyy-MM-dd",
    ]) {
      for (const date of weekdays) {
        const text = format(date, pattern, locale);
        expect(parse(text, pattern, { locale }), text).toEqual(date);
      }
    }
  });
});
