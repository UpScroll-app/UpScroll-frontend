/**
 * ActivityCalendar
 * ─────────────────────────────────────────────────────────────────────────────
 * Interactive monthly calendar showing 🔥 on days the user completed at
 * least one qualifying activity.
 *
 * BACKEND INTEGRATION NOTES
 * ─────────────────────────
 * Data comes from /api/dashboard/streaks?year=YYYY&month=M
 * Expected response:
 * {
 *   currentStreak : number,
 *   longestStreak : number,
 *   activeDates   : string[]  // "YYYY-MM-DD"
 * }
 *
 * Activity rules (enforced server-side):
 *   • At least one qualifying activity must be completed for a day to count.
 *   • Simply logging in / opening the app does NOT count.
 *   • Multiple activities on the same day count as one active day.
 */

import React, { useEffect, useMemo } from "react";
import { ChevronLeft, ChevronRight, Flame, Trophy, Zap } from "lucide-react";
import {
  buildCalendarGrid,
  nowInDisplayZone,
  toDateStr,
  zonedDateKey,
} from "../../utils/calendarUtils";
import { buildStreakSet } from "../../utils/streakUtils";

// ─── Helpers ─────────────────────────────────────────────────────────────────

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// ─── Stat Card ────────────────────────────────────────────────────────────────

function StatCard({ icon, label, value, accent }) {
  const accentMap = {
    orange:
      "text-orange-500 dark:text-orange-400 bg-orange-100 dark:bg-orange-500/10",
    violet:
      "text-violet-600 dark:text-violet-400 bg-violet-100 dark:bg-violet-500/10",
  };
  return (
    <div className="flex-1 min-w-0 flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/50 dark:bg-zinc-900/40 border border-slate-200/50 dark:border-zinc-800/50">
      <div
        className={`w-8 h-8 rounded-xl flex items-center justify-center ${accentMap[accent] ?? accentMap.orange}`}
      >
        {icon}
      </div>
      <p className="text-2xl font-black italic tracking-tight text-slate-900 dark:text-white">
        {value}
      </p>
      <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 dark:text-zinc-500 text-center leading-tight">
        {label}
      </p>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

/**
 * @typedef {Object} Streaks
 * @property {number}   currentStreak
 * @property {number}   longestStreak
 * @property {string[]} activeDates  - "YYYY-MM-DD" strings
 *
 * @typedef {Object} Calendar
 * @property {number}   year           - full year (e.g. 2026)
 * @property {number}   month          - 1-indexed month (1 = January)
 * @property {boolean}  isCurrentMonth
 * @property {() => void} goToPrevMonth
 * @property {() => void} goToNextMonth
 */

/**
 * @param {{ streaks?: Streaks | null, calendar?: Calendar | null }} props
 * @returns {import("react").JSX.Element}
 */
export default function ActivityCalendar({ streaks, calendar }) {
  const { year, month, isCurrentMonth, goToPrevMonth, goToNextMonth } =
    calendar ?? {};

  const activeSet = useMemo(
    () => buildStreakSet(streaks?.activeDates ?? streaks?.activities ?? []),
    [streaks?.activeDates, streaks?.activities],
  );
  const cells = useMemo(() => buildCalendarGrid(year, month), [year, month]);

  // ── TEMPORARY DEBUG LOGGING (remove after verifying fire icons) ──────────
  useEffect(() => {
    const source = streaks?.activeDates ?? streaks?.activities ?? [];
    const activeKeys = [...activeSet];
    console.group("[ActivityCalendar DEBUG]");
    console.log("streaks prop:", streaks);
    console.log("raw activeDates/activities from API:", source);
    console.log("resolved active-day Set (YYYY-MM-DD, Asia/Kolkata):", activeKeys);
    if (year && month) {
      const sample = cells.filter(Boolean).slice(0, 5);
      sample.forEach((day) => {
        const key = toDateStr(year, month, day);
        console.log(`cell ${key} → activeSet.has(${key}) =`, activeSet.has(key));
      });
    }
    console.groupEnd();
  }, [streaks, activeSet, cells, year, month]);

  if (!year || !month) {
    return (
      <div className="rounded-3xl bg-white/60 dark:bg-zinc-900/40 backdrop-blur-xl border border-slate-200/60 dark:border-zinc-800/60 shadow-lg p-4 md:p-5 flex items-center justify-center min-h-48">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-zinc-500 animate-pulse">
          Loading calendar…
        </p>
      </div>
    );
  }

  const currentStreak = streaks?.currentStreak ?? 0;
  const longestStreak = streaks?.longestStreak ?? 0;

  // "Today" is determined in the display timezone (Asia/Kolkata), not the
  // browser's timezone or UTC — otherwise the highlight can land on the wrong
  // day for users outside UTC.
  const today = nowInDisplayZone();
  const todayStr = zonedDateKey(today);

  return (
    <div className="rounded-3xl bg-white/60 dark:bg-zinc-900/40 backdrop-blur-xl border border-slate-200/60 dark:border-zinc-800/60 shadow-lg p-2 md:p-5 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-orange-400/10 dark:bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header row */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Flame
            size={16}
            className="text-orange-500 fill-orange-400 animate-pulse"
          />
          <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500 dark:text-zinc-400">
            Activity Calendar
          </h3>
        </div>

        {/* Month navigation */}
        <div className="flex items-center gap-2">
          <button
            onClick={goToPrevMonth}
            className="w-7 h-7 flex items-center justify-center rounded-full border border-slate-200 dark:border-zinc-700 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:border-indigo-500 dark:hover:border-cyan-500 transition-all cursor-pointer"
            aria-label="Previous month"
          >
            <ChevronLeft size={14} />
          </button>
          <span className="text-xs font-bold text-slate-700 dark:text-zinc-300 min-w-28 text-center">
            {MONTH_NAMES[month - 1]} {year}
          </span>
          <button
            onClick={goToNextMonth}
            disabled={isCurrentMonth}
            className="w-7 h-7 flex items-center justify-center rounded-full border border-slate-200 dark:border-zinc-700 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:border-indigo-500 dark:hover:border-cyan-500 transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Next month"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Streak stats */}
      {/* <div className="flex gap-3 mb-6">
        <StatCard
          icon={<Flame size={16} />}
          label="Current Streak"
          value={currentStreak}
          accent="orange"
        />
        <StatCard
          icon={<Trophy size={16} />}
          label="Longest Streak"
          value={longestStreak}
          accent="violet"
        />
        <StatCard
          icon={<Zap size={16} />}
          label="Days Active"
          value={activeDates.length}
          accent="violet"
        />
      </div> */}

      {/* Day-of-week headers */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {DAY_LABELS.map((d) => (
          <div
            key={d}
            className="text-center text-[9px] font-black uppercase tracking-widest text-slate-400 dark:text-zinc-600 py-1"
          >
            {d}
          </div>
        ))}
      </div>

      {/* Date cells */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, idx) => {
          if (!day) {
            return <div key={`e-${idx}`} />;
          }
          const dateStr = toDateStr(year, month, day);
          const isActive = activeSet.has(dateStr);
          const isToday = dateStr === todayStr;

          return (
            <div
              key={dateStr}
              className={`
                aspect-square flex flex-col items-center justify-center rounded-xl text-[11px] font-bold transition-all duration-200 select-none
                ${
                  isActive
                    ? "bg-orange-100 dark:bg-orange-500/15 border border-orange-300/60 dark:border-orange-500/30"
                    : isToday
                      ? "border-2 border-indigo-400 dark:border-cyan-500 bg-indigo-50/50 dark:bg-cyan-500/5"
                      : "bg-slate-50/80 dark:bg-zinc-800/30 border border-slate-100/80 dark:border-zinc-800/40"
                }
              `}
            >
              {isActive ? (
                <>
                  <span className="text-[14px] leading-none">🔥</span>
                  <span className="text-[8px] font-black text-orange-600 dark:text-orange-400 leading-none mt-0.5">
                    {day}
                  </span>
                </>
              ) : (
                <span
                  className={
                    isToday
                      ? "text-indigo-600 dark:text-cyan-400 font-black"
                      : "text-slate-400 dark:text-zinc-500"
                  }
                >
                  {day}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-3 flex items-center gap-4 text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-zinc-500">
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-md bg-orange-100 dark:bg-orange-500/15 border border-orange-300/60 dark:border-orange-500/30 text-center text-[10px]">
            🔥
          </div>
          <span>Active day</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-md border-2 border-indigo-400 dark:border-cyan-500" />
          <span>Today</span>
        </div>
      </div>
    </div>
  );
}
