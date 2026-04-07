/**
 * Returns the number of days in a given month/year.
 */
export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

/**
 * Returns the weekday index (0=Sun) of the first day of a month.
 */
export function getFirstDay(year, month) {
  return new Date(year, month, 1).getDay();
}

/**
 * Creates a string key for a date: "Y-M-D"
 */
export function dateKey(y, m, d) {
  return `${y}-${m + 1}-${d}`;
}

/**
 * Creates a string key for a year-month: "Y-M"
 */
export function monthKey(y, m) {
  return `${y}-${m}`;
}

/**
 * Checks if two day objects represent the same calendar day.
 */
export function isSameDay(a, b) {
  return a && b && a.y === b.y && a.m === b.m && a.d === b.d;
}

/**
 * Checks if a day is strictly between two range endpoints.
 */
export function isInRange(day, start, end) {
  if (!start || !end) return false;
  const [s, e] = start.ts <= end.ts ? [start, end] : [end, start];
  return day.ts > s.ts && day.ts < e.ts;
}

/**
 * Creates a day object with a timestamp for comparison.
 */
export function makeDayObj(y, m, d) {
  return { y, m, d, ts: new Date(y, m, d).getTime() };
}

/**
 * Builds the array of cells for the calendar grid.
 * Null entries represent empty leading/trailing cells.
 */
export function buildCalendarCells(year, month) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDay(year, month);
  const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;
  const cells = [];

  for (let i = 0; i < totalCells; i++) {
    const dayNum = i - firstDay + 1;
    if (dayNum < 1 || dayNum > daysInMonth) {
      cells.push(null);
    } else {
      cells.push(makeDayObj(year, month, dayNum));
    }
  }

  return cells;
}

/**
 * Formats a range duration in human-readable form.
 */
export function formatRangeDuration(start, end) {
  if (!start || !end) return null;
  const diff = Math.abs(Math.round((end.ts - start.ts) / 86400000));
  if (diff === 0) return null;
  return `${diff} day${diff !== 1 ? "s" : ""}`;
}
