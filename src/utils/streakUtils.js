/**
 * streakUtils
 * ─────────────────────────────────────────────────────────────────────────────
 * Shared helpers for representing and comparing "active day" dates so every
 * dashboard component (StreakStats, Recent7Days, ActivityCalendar) uses the
 * SAME definition of an active day: a "YYYY-MM-DD" date key in Asia/Kolkata.
 *
 * Date keys are built via the shared calendarUtils helpers so the calendar,
 * streak statistics and relative labels can never disagree about which
 * Indian calendar day an activity belongs to.
 */

import {
  normalizeDateKey,
  nowInDisplayZone,
  parseApiTimestamp,
  zonedDateKey,
} from "./calendarUtils";

/**
 * Builds a Set of active date keys from the streaks API's activeDates array.
 * Accepts pure date strings ("2026-12-06") as well as timestamps
 * ("2026-12-23T18:25:00" — parsed under the backend UTC contract and resolved
 * to the Asia/Kolkata day). Invalid/missing entries are ignored, and multiple
 * activities on one day collapse to a single key (Set semantics).
 * @param {string[]} activeDates - activeDates from /api/dashboard/streaks
 * @returns {Set<string>}
 */
export function buildStreakSet(activeDates = []) {
  const set = new Set();
  for (const entry of activeDates ?? []) {
    const key = normalizeDateKey(entry);
    if (key) set.add(key);
  }
  return set;
}

/**
 * Number of unique active days.
 * @param {string[]} activeDates
 * @returns {number}
 */
export function countActiveDays(activeDates = []) {
  return buildStreakSet(activeDates).size;
}

/** "YYYY-MM-DD" → local Date at midnight for pure date-key arithmetic. */
function parseKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function nextKey(key) {
  const d = parseKey(key);
  d.setDate(d.getDate() + 1);
  return zonedDateKey(d);
}

/**
 * Longest run of consecutive calendar days (handles month/year boundaries,
 * since keys are compared via parsed calendar dates).
 * @param {string[]} activeDates
 * @returns {number}
 */
export function computeLongestStreak(activeDates = []) {
  const set = buildStreakSet(activeDates);
  let longest = 0;
  for (const key of set) {
    // Only start counting at the beginning of a run
    const prev = parseKey(key);
    prev.setDate(prev.getDate() - 1);
    if (set.has(zonedDateKey(prev))) continue;

    let length = 1;
    let cursor = nextKey(key);
    while (set.has(cursor)) {
      length += 1;
      cursor = nextKey(cursor);
    }
    longest = Math.max(longest, length);
  }
  return longest;
}

/**
 * Current streak: consecutive active days ending at (or immediately before)
 * the given reference date (defaults to "now" in Asia/Kolkata).
 * @param {string[]} activeDates
 * @param {Date} [reference]
 * @returns {number}
 */
export function computeCurrentStreak(activeDates = [], reference = nowInDisplayZone()) {
  const set = buildStreakSet(activeDates);
  let cursor = zonedDateKey(reference);
  // If today is not active, the streak may still be alive if yesterday was.
  if (!set.has(cursor)) {
    const d = parseKey(cursor);
    d.setDate(d.getDate() - 1);
    cursor = zonedDateKey(d);
    if (!set.has(cursor)) return 0;
  }
  let streak = 0;
  while (set.has(cursor)) {
    streak += 1;
    const d = parseKey(cursor);
    d.setDate(d.getDate() - 1);
    cursor = zonedDateKey(d);
  }
  return streak;
}

/**
 * Derive the set of active "YYYY-MM-DD" (Asia/Kolkata) day keys directly from
 * raw activity records — used when the API supplies activity objects instead
 * of (or in addition to) a precomputed activeDates list.
 * @param {Array<{playedAt?: string, completedAt?: string, ...}>} activities
 * @returns {Set<string>}
 */
export function buildActiveSetFromActivities(activities = []) {
  const set = new Set();
  for (const item of activities ?? []) {
    const parsed = parseApiTimestamp(item?.playedAt || item?.completedAt);
    if (parsed) set.add(zonedDateKey(parsed));
  }
  return set;
}
