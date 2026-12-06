import { useState, useEffect, useCallback } from "react";
import {
  fetchProfile,
  fetchAura,
  fetchStreaks,
  fetchRecentHistory,
} from "../services/dashboardApi";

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
      setStreaks(streakData);
      setHistory(historyData);
    } catch (err) {
      console.error("Dashboard load error:", err);
      setError("Unable to load dashboard. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [calendarYear, calendarMonth]);

  // Re-fetch when the calendar month changes
  const refetchStreaks = useCallback(async () => {
    try {
      const streakData = await fetchStreaks(calendarYear, calendarMonth);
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
    calendar: {
      year: calendarYear,
      month: calendarMonth,
      isCurrentMonth,
      goToPrevMonth,
      goToNextMonth,
    },
  };
}
