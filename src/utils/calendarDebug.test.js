// Simulates the ActivityCalendar active-day lookup with the two CONFIRMED
// real API records, using the exact production code path (buildStreakSet +
// toDateStr cell keys). Run: npx vitest run src/utils/calendarDebug.test.js
import { describe, expect, it } from "vitest";
import { buildCalendarGrid, toDateStr, zonedDateKey } from "./calendarUtils";
import { buildStreakSet } from "./streakUtils";

// Records exactly as Game History receives them from the live API
const REAL_RECORDS = [
  {
    id: 14,
    gameType: "WORD_SEARCH",
    auraEarned: 26,
    playedAt: "2026-12-06T11:20:00",
  },
  {
    id: 15,
    gameType: "MEDITATION",
    auraEarned: 40,
    playedAt: "2026-12-23T18:25:00",
  }, // 11:55 PM IST
];

describe("ActivityCalendar fire-icon lookup (real API data)", () => {
  // The streaks endpoint returns activeDates; Game History returns records.
  // Cover BOTH shapes the backend might send:
  const activeDatesFromDateStrings = REAL_RECORDS.map((r) =>
    zonedDateKey(new Date(`${r.playedAt}Z`)),
  );

  it("derives the same active keys from date strings and raw records", () => {
    const fromDates = buildStreakSet(activeDatesFromDateStrings);
    const fromRecords = buildActiveSetFrom(REAL_RECORDS);
    expect([...fromDates].sort()).toEqual([...fromRecords].sort());
  });

  it("December 2026 grid: Dec 6 and Dec 23 cells evaluate active", () => {
    const activeSet = buildStreakSet(activeDatesFromDateStrings);
    const cells = buildCalendarGrid(2026, 12);

    // Reproduce the component's exact per-cell comparison
    const results = {};
    for (const day of cells) {
      if (day === null) continue;
      const key = toDateStr(2026, 12, day);
      results[key] = activeSet.has(key);
    }

    expect(results["2026-12-06"]).toBe(true);
    expect(results["2026-12-23"]).toBe(true);
    // No other day in December lights up
    expect(Object.values(results).filter(Boolean).length).toBe(2);
    expect(activeSet.size).toBe(2); // multiple activities → one fire each
  });

  it("lookup keys match cell keys byte-for-byte (no Date-vs-string compare)", () => {
    const activeSet = buildStreakSet(activeDatesFromDateStrings);
    for (const key of activeSet) {
      expect(typeof key).toBe("string");
      expect(key).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      // The same key must be reproducible by the cell generator
      const [y, m, d] = key.split("-").map(Number);
      expect(toDateStr(y, m, d)).toBe(key);
    }
  });
});

// Local helper mirroring streakUtils.buildActiveSetFromActivities
import { parseApiTimestamp } from "./calendarUtils";
function buildActiveSetFrom(activities) {
  const set = new Set();
  for (const a of activities) {
    const parsed = parseApiTimestamp(a.playedAt);
    if (parsed) set.add(zonedDateKey(parsed));
  }
  return set;
}
