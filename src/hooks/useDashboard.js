import { useState, useEffect, useCallback } from "react";
import {
  fetchProfile,
  fetchAura,
  fetchStreaks,
  fetchRecentHistory,
} from "../services/dashboardApi";
import {
  buildStreakSet,
  computeCurrentStreak,
  computeLongestStreak,
} from "../utils/streakUtils";
import {
  zonedDateKey,
  nowInDisplayZone,
  parseApiTimestamp,
} from "../utils/calendarUtils";

export function useDashboard() {
  const today = new Date();
  const [calendarYear, setCalendarYear] = useState(today.getFullYear());
  const [calendarMonth, setCalendarMonth] = useState(today.getMonth() + 1); // 1-indexed

  const [profile, setProfile] = useState(null);
  const [aura, setAura] = useState(null);
  const [streaks, setStreaks] = useState(null);
  const [history, setHistory] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [profileData, auraData, streakData, historyData] =
        await Promise.all([
          fetchProfile(),
          fetchAura(),
          fetchStreaks(calendarYear, calendarMonth),
          fetchRecentHistory(10),
        ]);
      setProfile(profileData);
      setAura(auraData);
      setHistory(historyData);
      // Merge the streaks endpoint's activeDates with the IST day keys of
      // TODAY'S records from the history endpoint. The backend groups by UTC
      // day, so activities completed after IST midnight (e.g. 12:14 AM Dec 24
      // = 18:44Z Dec 23) land in the WRONG day bucket — or are excluded
      // entirely — leaving today without a fire icon and understating the
      // streaks. The history records carry playedAt, which is authoritative.
      const merged = { ...streakData };
      const todayKey = zonedDateKey(nowInDisplayZone());
      const dayKeyOf = (a) => {
        const parsed = parseApiTimestamp(a?.playedAt || a?.completedAt);
        return parsed ? zonedDateKey(parsed) : null;
      };
      const todayRecords = (historyData?.activities ?? []).filter((a) => {
        return dayKeyOf(a) === todayKey;
      });
      // ── TEMPORARY DEBUG LOGGING (remove after verification) ───────────
      console.log("[useDashboard DEBUG] today (Asia/Kolkata):", todayKey);
      console.log(
        "[useDashboard DEBUG] streaks.activeDates (API):",
        streakData?.activeDates,
      );
      console.log(
        "[useDashboard DEBUG] today's records from history API:",
        todayRecords,
      );
      const set = buildStreakSet(merged.activeDates ?? []);
      for (const a of todayRecords) {
        const key = dayKeyOf(a);
        if (key) set.add(key);
      }
      console.log("[useDashboard DEBUG] merged active-date Set:", [...set]);
      console.log("[useDashboard DEBUG] has(todayKey):", set.has(todayKey));
      // ──────────────────────────────────────────────────────────────────
      merged.activeDates = [...set];
      // Recompute streaks from the MERGED day set so today is counted.
      // (Only when the backend did not already include today — otherwise
      // trust the server, which is the source of truth for streak rules.)
      if (!buildStreakSet(streakData?.activeDates ?? []).has(todayKey)) {
        merged.currentStreak = computeCurrentStreak(
          [...set],
          nowInDisplayZone(),
        );
        merged.longestStreak = Math.max(
          streakData?.longestStreak ?? 0,
          computeLongestStreak([...set]),
        );
        console.log(
          "[useDashboard DEBUG] backend missing today → recomputed streaks:",
          {
            currentStreak: merged.currentStreak,
            longestStreak: merged.longestStreak,
          },
        );
      }
      setStreaks(merged);
    } catch (err) {
      console.error("Dashboard load error:", err);
      setError("Unable to load dashboard. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [calendarYear, calendarMonth]);

  // Re-fetch when the calendar month changes (also refreshes merged streaks
  // after a new activity is completed and the user returns to the dashboard)
  const refetchStreaks = useCallback(async () => {
    try {
      const [streakData, historyData] = await Promise.all([
        fetchStreaks(calendarYear, calendarMonth),
        fetchRecentHistory(10),
      ]);
      setHistory(historyData);
      setStreaks(streakData);
    } catch (err) {
      console.error("Streak refetch error:", err);
    }
  }, [calendarYear, calendarMonth]);

  useEffect(() => {
    load();
  }, [load]);

  // NOTE: never call setState inside another setState updater — React may
  // invoke the updater twice (StrictMode), applying the year change twice.
  const goToPrevMonth = useCallback(() => {
    if (calendarMonth === 1) {
      setCalendarMonth(12);
      setCalendarYear((y) => y - 1);
    } else {
      setCalendarMonth(calendarMonth - 1);
    }
  }, [calendarMonth]);

  const goToNextMonth = useCallback(() => {
    const now = new Date();
    // Don't navigate past the current month
    if (
      calendarYear > now.getFullYear() ||
      (calendarYear === now.getFullYear() &&
        calendarMonth >= now.getMonth() + 1)
    )
      return;
    if (calendarMonth === 12) {
      setCalendarMonth(1);
      setCalendarYear((y) => y + 1);
    } else {
      setCalendarMonth(calendarMonth + 1);
    }
  }, [calendarYear, calendarMonth]);

  const isCurrentMonth =
    calendarYear === today.getFullYear() &&
    calendarMonth === today.getMonth() + 1;

  return {
    profile,
    setProfile,
    aura,
    setAura,
    streaks,
    history,
    setHistory,
    loading,
    error,
    refetch: load,
    refetchStreaks,
    calendar: {
      year: calendarYear,
      month: calendarMonth,
      isCurrentMonth,
      goToPrevMonth,
      goToNextMonth,
    },
  };
}
