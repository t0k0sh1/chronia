## [1.2.1] - 2026-12-21

### Changed

- README documents two known limitations: on V8, `Date` can return a different UTC offset for the same instant depending on earlier calls, around offset changes a few days apart (e.g. `Europe/Riga` in October 1944), which affects functions that read local date fields; and without `Temporal.ZonedDateTime.prototype.getTimeZoneTransition`, `diffHours` and `diffMinutes` can miss two offset changes less than 6 days apart (none exist in the tz database from 1800 to 2100)

