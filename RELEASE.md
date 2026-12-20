## [1.2.0] - 2026-12-21

### Added

- UTC offset tokens `XXXX`, `XXXXX`, `xxxx` and `xxxxx` in `format` and `parse`: basic and extended formats with seconds when the offset has them (e.g. `+091859`, `+09:18:59` for local mean time), so such dates round-trip. Previously they behaved like `XXX`

### Changed

- `startOfWeek`, `endOfWeek`, `diffWeeks` and `isSameWeek` treat `weekStartsOn: null` as invalid (Invalid Date / `NaN` / `false`) instead of as Sunday, like any other value that is not an integer from 0 to 6
- In a UTC offset change shorter than an hour that repeats local time (e.g. the 30-minute fall-back in `Australia/Lord_Howe`), the repeated span is now its own hour starting at the change, instead of joining the hour of its first occurrence, in `truncHour`, `diffHours`, `isSameHour` and the `unit: "hour"` comparisons. This matches how the second occurrence of a repeated hour is already treated in `America/New_York`

### Fixed

- `parse` returns Invalid Date when `referenceDate` is not a `Date` (e.g. a string or timestamp passed from JavaScript) instead of throwing a `TypeError`
- Importing a single function no longer bundles the `format`/`parse` token tables and the en-US locale (e.g. `import { isValid }` alone: ~9.5 KB → ~0.3 KB minified)
- `startOfMonth`, `startOfYear`, `endOfMonth` and `endOfYear` are as fast as in 1.0.5 again (1.1.0 made them 1.4-1.6x slower)
- `addHours`, `addMinutes`, `addSeconds`, `addMilliseconds` and their `sub*` counterparts add elapsed time, so a result inside a repeated DST hour no longer moves by an extra hour and adding `0` no longer changes the instant
- `truncHour`, `truncMinute` and `truncSecond`, and the functions built on them (`diffHours`/`diffMinutes`/`diffSeconds`, `isSameHour`/`isSameMinute`/`isSameSecond`, and `isAfter`/`isBefore`/`isEqual` with `unit`), no longer return a time in the wrong occurrence of a repeated DST hour, a time later than the input, or results out of the order of their inputs around UTC offset changes off the hour (e.g. `Pacific/Chatham`, `America/St_Johns`, local mean time)
- `isSameHour` and `isSameMinute` no longer treat adjacent local hours (minutes) as the same in one argument order around an offset change shorter than an hour
- `format` with an empty options object (`format(date, pattern, {})`) uses the default locale instead of throwing a `TypeError`; options and locales whose keys are inherited or non-enumerable are recognized
- Functions returned by `createParser` keep the default `locale` and `referenceDate` when a call passes them as `undefined`
- `parse` matches month and weekday names that start with another name of the same width (e.g. `tr` `Pazartesi` after `Pazar`, `vi` `Thg 10` after `Thg 1`, `ja` narrow `10` after `1`), including when the name is followed directly by digits (e.g. `MMMMMyyyy`)
- `diffHours` and `diffMinutes` count the local hour (minute) starts between the two dates, so they no longer depend on argument order or count a local hour (minute) shortened by a UTC offset change as `0` (e.g. `Australia/Lord_Howe`, `Pacific/Chatham`, local mean time). Both functions are about 1.8x slower for differences under 6 days, and slower in proportion to the number of offset changes crossed over longer spans (30 years in `America/New_York`: ~0.4 µs → ~38 µs with `Temporal`); without `Temporal.ZonedDateTime.prototype.getTimeZoneTransition` they check the offset every 6 days of the span instead (30 years: ~0.17 ms in `Asia/Tokyo`, ~0.6 ms in `America/New_York`)

