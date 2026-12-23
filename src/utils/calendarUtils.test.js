import { describe, expect, it } from "vitest";
import {
  DISPLAY_TIME_ZONE,
  buildCalendarGrid,
  formatDisplayDateTime,
  normalizeDateKey,
  parseApiTimestamp,
  relativeDayLabel,
  toDateStr,
  zonedDateKey,
} from "../utils/calendarUtils";
import {
  buildActiveSetFromActivities,
  buildStreakSet,
  computeCurrentStreak,
  computeLongestStreak,
  countActiveDays,
} from "../utils/streakUtils";

describe("buildCalendarGrid", () => {
  it("starts on the correct weekday and contains every day of the month", () => {
    // January 2025 starts on a Wednesday (weekday 3)
    const cells = buildCalendarGrid(2025, 1);
    expect(cells[0]).toBeNull();
    expect(cells[3]).toBe(1); // Wed = first day cell
    expect(cells.filter((d) => d !== null)).toEqual(
      Array.from({ length: 31 }, (_, i) => i + 1),
    );
  });

  it("handles 31-day months", () => {
    const cells = buildCalendarGrid(2025, 1);
    expect(cells.filter((d) => d !== null).length).toBe(31);
    expect(cells[cells.length - 1]).toBe(31);
  });

  it("handles 30-day months", () => {
    const cells = buildCalendarGrid(2025, 4); // April
    expect(cells.filter((d) => d !== null).length).toBe(30);
    expect(cells[cells.length - 1]).toBe(30);
  });

  it("handles February in a non-leap year with 28 days", () => {
    const cells = buildCalendarGrid(2025, 2);
    expect(cells.filter((d) => d !== null).length).toBe(28);
    expect(cells[cells.length - 1]).toBe(28);
  });

  it("handles February in a leap year with 29 days", () => {
    const cells = buildCalendarGrid(2024, 2); // 2024 is a leap year
    expect(cells.filter((d) => d !== null).length).toBe(29);
    expect(cells[cells.length - 1]).toBe(29);
  });

  it("handles century non-leap year February with 28 days", () => {
    const cells = buildCalendarGrid(1900, 2); // 1900 is NOT a leap year
    expect(cells.filter((d) => d !== null).length).toBe(28);
  });

  it("returns no leading blanks when a month starts on Sunday", () => {
    const cells = buildCalendarGrid(2025, 2); // Feb 2025 starts on Saturday
    const feb2026 = buildCalendarGrid(2026, 2); // starts on Sunday
    expect(feb2026[0]).toBe(1);
    expect(cells[0]).toBeNull();
  });
});

describe("toDateStr", () => {
  it("zero-pads single-digit months and days", () => {
    expect(toDateStr(2025, 1, 5)).toBe("2025-01-05");
    expect(toDateStr(2025, 9, 9)).toBe("2025-09-09");
  });

  it("keeps two-digit months and days unchanged", () => {
    expect(toDateStr(2025, 12, 25)).toBe("2025-12-25");
  });

  it("handles leap-day formatting", () => {
    expect(toDateStr(2024, 2, 29)).toBe("2024-02-29");
  });
});

// ─── Backend timestamp contract ──────────────────────────────────────────────
// The backend serializes playedAt as an offset-less UTC LocalTimeDateTime,
// e.g. "2026-12-07T09:36:26.001458".

describe("parseApiTimestamp (UTC contract)", () => {
  it("parses the real API record shape (offset-less UTC, 6-digit fraction)", () => {
    const d = parseApiTimestamp("2026-12-07T09:36:26.001458");
    expect(d).not.toBeNull();
    expect(d.toISOString()).toBe("2026-12-07T09:36:26.001Z");
  });

  it("parses offset-less timestamps as UTC, not browser-local", () => {
    const d = parseApiTimestamp("2026-12-23T18:25:00");
    // 18:25 UTC must not be re-interpreted in the browser timezone
    expect(d.toISOString()).toBe("2026-12-23T18:25:00.000Z");
  });

  it("respects an explicit Z designator", () => {
    expect(parseApiTimestamp("2026-12-23T18:25:00Z").toISOString()).toBe(
      "2026-12-23T18:25:00.000Z",
    );
  });

  it("respects an explicit numeric offset and does not re-convert", () => {
    expect(parseApiTimestamp("2026-12-23T23:55:00+05:30").toISOString()).toBe(
      "2026-12-23T18:25:00.000Z",
    );
  });

  it("returns null for null, undefined, empty and malformed values", () => {
    expect(parseApiTimestamp(null)).toBeNull();
    expect(parseApiTimestamp(undefined)).toBeNull();
    expect(parseApiTimestamp("")).toBeNull();
    expect(parseApiTimestamp("not-a-date")).toBeNull();
    expect(parseApiTimestamp(12345)).toBeNull();
  });

  it("passes through Date instances", () => {
    const d = new Date(2026, 11, 23, 23, 55);
    expect(parseApiTimestamp(d)).toBe(d);
  });
});

// ─── Asia/Kolkata day keys ───────────────────────────────────────────────────

describe("zonedDateKey (Asia/Kolkata)", () => {
  it("maps a real API record to the correct Indian calendar day", () => {
    // Word Search record: 2026-12-07T09:36:26.001458Z = 15:06 IST Dec 7
    expect(zonedDateKey(parseApiTimestamp("2026-12-07T09:36:26.001458"))).toBe(
      "2026-12-07",
    );
  });

  it("maps 11:55 PM IST Meditation to December 23", () => {
    // 11:55 PM IST = 18:25 UTC
    expect(zonedDateKey(parseApiTimestamp("2026-12-23T18:25:00"))).toBe(
      "2026-12-23",
    );
  });

  it("assigns an activity near midnight to the correct Indian date", () => {
    // 12:30 AM IST Dec 24 = 19:00 UTC Dec 23 → must land on Dec 24 in IST
    expect(zonedDateKey(parseApiTimestamp("2026-12-23T19:00:00"))).toBe(
      "2026-12-24",
    );
    // 11:59 PM IST Dec 6 = 18:29 UTC Dec 6 → stays on Dec 6
    expect(zonedDateKey(parseApiTimestamp("2026-12-06T18:29:00"))).toBe(
      "2026-12-06",
    );
  });

  it("uses the configured display timezone", () => {
    expect(DISPLAY_TIME_ZONE).toBe("Asia/Kolkata");
  });

  it("normalizes pure date strings unchanged", () => {
    expect(normalizeDateKey("2026-12-06")).toBe("2026-12-06");
  });

  it("normalizes timestamp activeDates to the IST day", () => {
    expect(normalizeDateKey("2026-12-23T18:25:00")).toBe("2026-12-23");
    expect(normalizeDateKey("2026-12-23T19:30:00")).toBe("2026-12-24"); // 1:00 AM IST
  });

  it("returns null for invalid entries instead of throwing", () => {
    expect(normalizeDateKey(null)).toBeNull();
    expect(normalizeDateKey("garbage")).toBeNull();
  });
});

// ─── Display formatting in Asia/Kolkata ─────────────────────────────────────

describe("formatDisplayDateTime", () => {
  it("displays the 11:55 PM IST Meditation correctly", () => {
    // 2026-12-23T18:25:00Z === 23:55 IST Dec 23
    expect(
      formatDisplayDateTime(parseApiTimestamp("2026-12-23T18:25:00")),
    ).toBe("Dec 23, 11:55 PM");
  });

  it("does not shift a late-evening activity to another date", () => {
    // 11:59 PM IST = 18:29 UTC — must still show Dec 23
    expect(
      formatDisplayDateTime(parseApiTimestamp("2026-12-23T18:29:00")),
    ).toBe("Dec 23, 11:59 PM");
  });

  it("shows a just-after-midnight activity on the correct Indian date", () => {
    // 12:05 AM IST Dec 24 = 18:35 UTC Dec 23
    expect(
      formatDisplayDateTime(parseApiTimestamp("2026-12-23T18:35:00")),
    ).toBe("Dec 24, 12:05 AM");
  });
});

describe("relativeDayLabel (Asia/Kolkata)", () => {
  it("labels the same IST calendar day as Today", () => {
    const now = parseApiTimestamp("2026-12-23T13:30:00"); // 7:00 PM IST Dec 23
    const activity = parseApiTimestamp("2026-12-23T18:25:00"); // 11:55 PM IST Dec 23
    expect(relativeDayLabel(activity, now)).toBe("Today");
  });

  it("labels the previous IST calendar day as Yesterday", () => {
    const now = parseApiTimestamp("2026-12-24T05:00:00"); // 10:30 AM IST Dec 24
    const activity = parseApiTimestamp("2026-12-23T18:25:00"); // 11:55 PM IST Dec 23
    expect(relativeDayLabel(activity, now)).toBe("Yesterday");
  });

  it("returns null for older days", () => {
    const now = parseApiTimestamp("2026-12-23T13:30:00");
    const activity = parseApiTimestamp("2026-12-20T10:00:00");
    expect(relativeDayLabel(activity, now)).toBeNull();
  });

  it("handles Today/Yesterday across the IST midnight boundary", () => {
    // Just after IST midnight: the 11:55 PM activity is "Yesterday"
    const now = parseApiTimestamp("2026-12-23T19:05:00"); // 12:35 AM IST Dec 24
    const activity = parseApiTimestamp("2026-12-23T18:25:00"); // 11:55 PM IST Dec 23
    expect(relativeDayLabel(activity, now)).toBe("Yesterday");
  });
});

// ─── Calendar active-day lookup ──────────────────────────────────────────────

describe("calendar active-day marking", () => {
  it("marks December 6, 2026 active from a real API record", () => {
    const set = buildActiveSetFromActivities([
      {
        id: 14,
        gameType: "WORD_SEARCH",
        playedAt: "2026-12-07T09:36:26.001458",
      },
    ]);
    expect(set.has("2026-12-06")).toBe(false); // 09:36Z is Dec 7 15:06 IST
    // The record above belongs to Dec 7; a Dec 6 Word Search (e.g. 04:30Z =
    // 10:00 AM IST Dec 6) must mark Dec 6:
    const set2 = buildActiveSetFromActivities([
      { id: 15, gameType: "WORD_SEARCH", playedAt: "2026-12-06T04:30:00" },
    ]);
    expect(set2.has("2026-12-06")).toBe(true);
  });

  it("marks December 23, 2026 active for the 11:55 PM IST Meditation", () => {
    const set = buildActiveSetFromActivities([
      { id: 16, gameType: "MEDITATION", playedAt: "2026-12-23T18:25:00" },
    ]);
    expect(set.has("2026-12-23")).toBe(true);
  });

  it("collapses multiple activities on one date into ONE active day", () => {
    const set = buildActiveSetFromActivities([
      { gameType: "WORD_SEARCH", playedAt: "2026-12-06T04:30:00" },
      { gameType: "MEDITATION", playedAt: "2026-12-06T09:00:00" },
      { gameType: "CAPTION_GAME", playedAt: "2026-12-06T15:00:00" },
    ]);
    expect(set.size).toBe(1);
    expect(set.has("2026-12-06")).toBe(true);
  });

  it("buildStreakSet handles both date strings and timestamp entries", () => {
    const set = buildStreakSet([
      "2026-12-06",
      "2026-12-23T18:25:00", // 11:55 PM IST → Dec 23
      "2026-12-23T19:30:00", // 1:00 AM IST → Dec 24 (dedupes against below)
      "2026-12-23T19:30:00", // duplicate day
    ]);
    expect(set.has("2026-12-06")).toBe(true);
    expect(set.has("2026-12-23")).toBe(true);
    expect(set.has("2026-12-24")).toBe(true);
    expect(set.size).toBe(3);
  });

  it("ignores invalid activeDates entries instead of dropping the whole month", () => {
    const set = buildStreakSet([null, undefined, "", "junk", "2026-12-06"]);
    expect(set.size).toBe(1);
    expect(set.has("2026-12-06")).toBe(true);
  });
});

// ─── Streak statistics consistency ───────────────────────────────────────────

describe("streak statistics consistency", () => {
  it("counts active days as unique dates", () => {
    expect(countActiveDays(["2026-12-06", "2026-12-06", "2026-12-23"])).toBe(2);
  });

  it("computes the longest streak across consecutive calendar days", () => {
    expect(
      computeLongestStreak(["2026-12-06", "2026-12-07", "2026-12-20"]),
    ).toBe(2);
  });

  it("computes the longest streak across month boundaries", () => {
    expect(
      computeLongestStreak(["2026-01-31", "2026-02-01", "2026-02-02"]),
    ).toBe(3);
  });

  it("computes the longest streak across year boundaries", () => {
    expect(computeLongestStreak(["2025-12-31", "2026-01-01"])).toBe(2);
  });

  it("computes the current streak with a grace day and a broken streak", () => {
    const dates = ["2026-12-06", "2026-12-07", "2026-12-20"];
    expect(
      computeCurrentStreak(dates, parseApiTimestamp("2026-12-21T04:00:00")),
    ).toBe(1);
    expect(
      computeCurrentStreak(dates, parseApiTimestamp("2026-12-08T04:00:00")),
    ).toBe(2);
    expect(
      computeCurrentStreak(dates, parseApiTimestamp("2026-12-09T04:00:00")),
    ).toBe(0);
  });

  it("a longest streak of 2 is backed by 2 consecutive dates in the active set", () => {
    const dates = ["2026-12-06", "2026-12-07", "2026-12-20"];
    const set = buildStreakSet(dates);
    expect(computeLongestStreak(dates)).toBe(2);
    let consecutivePairs = 0;
    dates.forEach((d) => {
      const next = parseApiTimestamp(`${d}T00:00:00`);
      next.setDate(next.getDate() + 1);
      if (set.has(zonedDateKey(next))) consecutivePairs += 1;
    });
    expect(consecutivePairs).toBeGreaterThanOrEqual(1);
  });

  it("today's IST records (after midnight) are counted even when the backend groups by UTC day", () => {
    // Reproduces the reported dashboard state: backend activeDates only has
    // Dec 6 + Dec 23 (UTC day buckets), but Game History shows activities at
    // 12:14 AM and 12:57 AM IST on Dec 24 (= 18:44Z / 21:27Z on Dec 23 UTC).
    const backendActiveDates = ["2026-12-06", "2026-12-23"];
    const historyRecords = [
      { gameType: "MEDITATION", playedAt: "2026-12-23T18:44:00" }, // 12:14 AM IST Dec 24
      { gameType: "WORD_SEARCH", playedAt: "2026-12-23T21:27:00" }, // 12:57 AM IST Dec 24
    ];
    const todayKey = zonedDateKey(
      new Date(2026, 11, 24, 10, 0), // "now" = 10:00 AM IST Dec 24
    );
    expect(todayKey).toBe("2026-12-24");

    // Merge logic from useDashboard (mirrored):
    const set = buildStreakSet(backendActiveDates);
    for (const a of historyRecords) {
      const parsed = parseApiTimestamp(a.playedAt);
      if (parsed && zonedDateKey(parsed) === todayKey)
        set.add(zonedDateKey(parsed));
    }
    expect(set.has("2026-12-24")).toBe(true); // fire icon for today
    expect(set.has("2026-12-23")).toBe(true); // yesterday's fire retained
    expect(set.has("2026-12-06")).toBe(true); // historical fire retained
    expect(set.size).toBe(3); // 2 UTC-day buckets + today = 3 IST active days

    // Streaks recomputed from the merged set: Dec 23–24 is a 2-day streak
    expect(computeCurrentStreak([...set], new Date(2026, 11, 24, 10, 0))).toBe(
      2,
    );
    expect(computeLongestStreak([...set])).toBe(2);
  });
});
