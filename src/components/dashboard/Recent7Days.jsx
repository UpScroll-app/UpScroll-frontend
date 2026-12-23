/**
 * Recent7Days
 * ─────────────────────────────────────────────────────────────────────────────
 * Compact seven-day activity tracker matching the reference design:
 *   • Heading: RECENT 7 DAYS with "See All →" link
 *   • Exactly seven day cards horizontally
 *   • Abbreviated weekday, date, and flame icon
 *   • Active day highlighted with subtle warm borders/backgrounds
 *   • Today highlighted with purple accent treatment
 *   • Active Day and Today legend at bottom
 */

import React, { useMemo } from "react";
import { Flame, ArrowRight } from "lucide-react";
import {
  nowInDisplayZone,
  toDateStr,
  zonedDateKey,
} from "../../utils/calendarUtils";

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

/**
 * Returns the 7 days of the current week (Mon-Sun or ending on today).
 * Matches the reference layout (Mon 12, Tue 13, Wed 14, Thu 15, Fri 16, Sat 17, Sun 18).
 */
function getRecent7Days(activeDates = []) {
  const activeSet = new Set(
    activeDates
      .map((d) => (typeof d === "string" ? d.slice(0, 10) : null))
      .filter(Boolean),
  );
  // Reference "now" is in Asia/Kolkata so the 7-day window and the Today
  // highlight can never drift across the UTC/IST midnight boundary.
  const now = nowInDisplayZone();
  const todayStr = zonedDateKey(now);

  // We want a stable 7-day window. If today is Sunday (day 0), adjust.
  // Standard Monday-to-Sunday week containing today:
  const dayOfWeek = now.getDay(); // 0 is Sun, 1 is Mon...
  const distanceToMonday = (dayOfWeek + 6) % 7; // days since Monday

  const monday = new Date(now);
  monday.setDate(now.getDate() - distanceToMonday);

  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const dateStr = toDateStr(
      d.getFullYear(),
      d.getMonth() + 1,
      d.getDate(),
    );
    const isToday = dateStr === todayStr;

    // Check if this date is in activeSet
    const isActive = activeSet.has(dateStr);

    days.push({
      weekday: WEEKDAYS[d.getDay()],
      dayNum: d.getDate(),
      dateStr,
      isActive,
      isToday,
    });
  }

  return days;
}

export default function Recent7Days({ streaks, onSeeAll }) {
  const activeDates = streaks?.activeDates ?? [];
  const days = useMemo(() => getRecent7Days(activeDates), [activeDates]);

  return (
    <div className="rounded-2xl bg-white/70 dark:bg-[#121424] border border-slate-200/60 dark:border-[#1F233E] p-5 md:p-6 shadow-xl relative overflow-hidden transition-all duration-300 hover:border-indigo-500/40 dark:hover:border-[#2b3054]">
      {/* Header row */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
          RECENT 7 DAYS
        </h3>
        {onSeeAll && (
          <button
            onClick={onSeeAll}
            className="group flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <span>See All</span>
            <ArrowRight
              size={12}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </button>
        )}
      </div>

      {/* 7 Day Cards */}
      <div className="grid grid-cols-7 gap-2 md:gap-3 overflow-x-auto pb-1">
        {days.map((day) => {
          // Style variants matching reference
          const cardStyle = day.isToday
            ? "border border-violet-400/60 dark:border-purple-500/60 bg-violet-50 dark:bg-[#1D172E] shadow-sm shadow-violet-200/60 dark:shadow-purple-950/40"
            : day.isActive
              ? "border border-amber-400/40 dark:border-amber-500/25 bg-amber-50/80 dark:bg-[#1C1724]/80 hover:border-amber-500/50 dark:hover:border-amber-500/40"
              : "border border-slate-100 dark:border-white/[0.04] bg-slate-50/80 dark:bg-[#161829]/50 text-slate-400 dark:text-slate-500";

          return (
            <div
              key={day.dateStr}
              className={`flex flex-col items-center justify-between py-3.5 px-1 rounded-xl transition-all duration-200 select-none min-w-10.5 ${cardStyle}`}
            >
              {/* Abbreviated Weekday */}
              <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {day.weekday}
              </span>

              {/* Date Number */}
              <span
                className={`text-base md:text-lg font-black mt-1.5 tracking-tight ${
                  day.isToday
                    ? "text-violet-700 dark:text-white"
                    : "text-slate-800 dark:text-slate-100"
                }`}
              >
                {day.dayNum}
              </span>

              {/* Flame icon */}
              <div className="mt-2.5 h-4 flex items-center justify-center">
                {day.isActive ? (
                  <Flame
                    size={16}
                    className="text-orange-500 fill-orange-400 animate-pulse"
                  />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700/60" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 mt-4 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500 ring-2 ring-orange-500/25 shrink-0" />
          <span>Active Day</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full border-2 border-violet-500 dark:border-purple-400 shrink-0" />
          <span>Today</span>
        </div>
      </div>
    </div>
  );
}
