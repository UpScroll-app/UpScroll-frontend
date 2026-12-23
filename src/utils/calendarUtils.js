/**
 * Builds the cell array for a monthly calendar grid.
 *
 * @param {number} year - full year (e.g. 2026)
 * @param {number} month - 1-indexed month (1 = January)
 * @returns {(number | null)[]} leading nulls for blank cells, then day numbers
 */
export function buildCalendarGrid(year, month) {
  // month is 1-indexed
  const firstDay = new Date(year, month - 1, 1).getDay(); // 0 = Sun
  const daysInMonth = new Date(year, month, 0).getDate();

  const cells = [];
  // leading empty cells
  for (let i = 0; i < firstDay; i++) cells.push(null);
  // date cells
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  return cells;
}

/**
 * Formats a date as "YYYY-MM-DD" with zero-padded month and day.
 *
 * @param {number} year - full year
 * @param {number} month - 1-indexed month
 * @param {number} day - day of month
 * @returns {string} "YYYY-MM-DD"
 */
export function toDateStr(year, month, day) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

// ─── Timestamp & timezone contract ───────────────────────────────────────────
//
// Backend contract (verified from raw API records):
//   playedAt / completedAt are UTC timestamps WITHOUT a timezone designator,
//   e.g. "2026-12-07T09:36:26.001458" (Java LocalDateTime serialized as UTC).
//   The frontend must therefore parse offset-less strings as UTC exactly once
//   and display them in Asia/Kolkata. Strings that DO carry "Z" or an explicit
//   offset are already unambiguous and are parsed as-is.
//
// All calendar day keys ("YYYY-MM-DD") are derived in Asia/Kolkata so a
// timestamp near midnight lands on the correct Indian calendar date.

export const DISPLAY_TIME_ZONE = "Asia/Kolkata";

const OFFSETLESS_TS_RE = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/;
const DATE_PREFIX_RE = /^(\d{4}-\d{2}-\d{2})/;

/**
 * Parse a backend timestamp into a Date.
 *  • offset-less ISO strings are interpreted as UTC (backend contract)
 *  • strings ending in "Z" or with an explicit ±HH:MM offset are parsed as-is
 *  • Date objects pass through; invalid/missing input returns null
 * @param {string | Date | null | undefined} value
 * @returns {Date | null}
 */
export function parseApiTimestamp(value) {
  if (value == null) return null;
  if (value instanceof Date) return isNaN(value.getTime()) ? null : value;
  if (typeof value !== "string") return null;

  const str = value.trim();
  if (!str) return null;

  if (OFFSETLESS_TS_RE.test(str) && !/[Zz]$/.test(str) && !/[+-]\d{2}:?\d{2}$/.test(str)) {
    // Normalize fractional seconds to milliseconds (backend may send 6 digits)
    const normalized = str.replace(
      /(\.\d{3})\d+/,
      "$1",
    );
    const d = new Date(`${normalized}${normalized.length === 16 ? ":00" : ""}Z`);
    return isNaN(d.getTime()) ? null : d;
  }

  const d = new Date(str);
  return isNaN(d.getTime()) ? null : d;
}

/**
 * Build the "YYYY-MM-DD" calendar-day key for a Date in the display
 * timezone (Asia/Kolkata). Uses Intl formatting so it is correct regardless
 * of the browser's own timezone.
 * @param {Date} date
 * @returns {string}
 */
export function zonedDateKey(date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: DISPLAY_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/**
 * Normalize any backend "active day" value to a "YYYY-MM-DD" key in the
 * display timezone. Accepts:
 *   • "2026-12-06"            → used as-is
 *   • "2026-12-23T18:25:00"   → parsed (UTC contract) → IST key "2026-12-23"
 *   • Date objects            → IST key
 * Returns null for values that cannot be interpreted.
 * @param {string | Date} value
 * @returns {string | null}
 */
export function normalizeDateKey(value) {
  if (value instanceof Date) {
    return isNaN(value.getTime()) ? null : zonedDateKey(value);
  }
  if (typeof value !== "string") return null;
  const str = value.trim();
  if (!str) return null;

  // Pure date string — trust it as the backend's canonical day key
  const dateOnly = str.match(/^\d{4}-\d{2}-\d{2}$/);
  if (dateOnly) return str;

  // Timestamp (with or without offset) — resolve to the display-timezone day
  if (OFFSETLESS_TS_RE.test(str)) {
    const d = parseApiTimestamp(str);
    return d ? zonedDateKey(d) : null;
  }

  // Date prefix of a longer string (e.g. "2026-12-06 00:00" variants)
  const prefix = str.match(DATE_PREFIX_RE);
  if (prefix) {
    const d = parseApiTimestamp(str);
    return d ? zonedDateKey(d) : prefix[1];
  }

  return null;
}

/**
 * Current date/time shifted into the display timezone, returned as a Date
 * whose LOCAL components (getFullYear etc.) read as Asia/Kolkata wall time.
 * Useful for "today", month navigation and relative labels.
 * @returns {Date}
 */
export function nowInDisplayZone() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: DISPLAY_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (type) => Number(parts.find((p) => p.type === type)?.value);
  const hour = get("hour") === 24 ? 0 : get("hour");
  return new Date(
    get("year"),
    get("month") - 1,
    get("day"),
    hour,
    get("minute"),
    get("second"),
  );
}

/**
 * Format a timestamp as "Dec 23, 11:55 PM" in Asia/Kolkata.
 * @param {Date} date - already parsed via parseApiTimestamp
 * @returns {string}
 */
export function formatDisplayDateTime(date) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: DISPLAY_TIME_ZONE,
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

/**
 * Relative label ("Today" / "Yesterday") computed against the display
 * timezone, with a configurable reference time for testing.
 * @param {Date} date
 * @param {Date} [reference]
 * @returns {"Today" | "Yesterday" | null}
 */
export function relativeDayLabel(date, reference = nowInDisplayZone()) {
  const key = zonedDateKey(date);
  const todayKey = zonedDateKey(reference);
  if (key === todayKey) return "Today";
  const yesterday = new Date(reference);
  yesterday.setDate(reference.getDate() - 1);
  if (key === zonedDateKey(yesterday)) return "Yesterday";
  return null;
}
