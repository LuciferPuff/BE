const STOCKHOLM = "Europe/Stockholm";
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function partsInZone(date: Date, timeZone: string): Record<string, string> {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  const bag: Record<string, string> = {};
  for (const part of fmt.formatToParts(date)) {
    if (part.type !== "literal") bag[part.type] = part.value;
  }
  if (bag.hour === "24") bag.hour = "00";
  return bag;
}

/** Minutes to add to UTC to get the wall clock in timeZone. */
function offsetMinutes(date: Date, timeZone: string): number {
  const p = partsInZone(date, timeZone);
  const asUtc = Date.UTC(
    Number(p.year),
    Number(p.month) - 1,
    Number(p.day),
    Number(p.hour),
    Number(p.minute),
    Number(p.second),
  );
  return Math.round((asUtc - date.getTime()) / 60_000);
}

/** Monday 00:00 Europe/Stockholm for the week that contains `now`. */
export function stockholmWeekStart(now = new Date()): Date {
  const p = partsInZone(now, STOCKHOLM);
  const weekday = WEEKDAYS.indexOf(p.weekday);
  const daysFromMonday = weekday === 0 ? 6 : weekday - 1;
  const y = Number(p.year);
  const m = Number(p.month);
  const d = Number(p.day) - daysFromMonday;

  let offset = offsetMinutes(new Date(Date.UTC(y, m - 1, d, 0, 0, 0)), STOCKHOLM);
  let utcMs = Date.UTC(y, m - 1, d, 0, 0, 0) - offset * 60_000;
  offset = offsetMinutes(new Date(utcMs), STOCKHOLM);
  utcMs = Date.UTC(y, m - 1, d, 0, 0, 0) - offset * 60_000;
  return new Date(utcMs);
}
