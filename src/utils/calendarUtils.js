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
