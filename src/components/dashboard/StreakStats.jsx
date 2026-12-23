/**
 * StreakStats
 * ─────────────────────────────────────────────────────────────────────────────
 * Three compact stat cards in a single horizontal row:
 *   1. Current Streak (Orange Flame)
 *   2. Longest Streak (Purple Trophy)
 *   3. Days Active (Purple Lightning)
 */

import React from "react";
import { Flame, Trophy, Zap } from "lucide-react";
import {
  computeCurrentStreak,
  computeLongestStreak,
} from "../../utils/streakUtils";

export default function StreakStats({ streaks }) {
  // Statistics are recomputed from activeDates with the SAME shared helpers
  // the calendar uses, so the numbers can never disagree with the 🔥 icons.
  const currentStreak =
    streaks?.currentStreak ?? computeCurrentStreak(streaks?.activeDates ?? []);
  const longestStreak =
    streaks?.longestStreak ?? computeLongestStreak(streaks?.activeDates ?? []);
  const daysActive = streaks?.activeDates?.length ?? 0;

  return (
    <div className="grid grid-cols-3 gap-3 md:gap-4">
      {/* 1. Current Streak */}
      <div className="rounded-2xl bg-white/70 dark:bg-[#121424] border border-slate-200/60 dark:border-[#1F233E] p-4 md:p-5 flex flex-col items-center justify-center text-center shadow-xl transition-all duration-300 hover:border-indigo-500/40 dark:hover:border-[#2b3054]">
        <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-[#261E21] border border-orange-300/50 dark:border-orange-500/20 flex items-center justify-center text-orange-500 dark:text-orange-400 shrink-0">
          <Flame size={18} className="fill-orange-400/40 text-orange-500 dark:text-orange-400" />
        </div>
        <span className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mt-2.5 tracking-tight">
          {currentStreak}
        </span>
        <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mt-1">
          CURRENT STREAK
        </span>
      </div>

      {/* 2. Longest Streak */}
      <div className="rounded-2xl bg-white/70 dark:bg-[#121424] border border-slate-200/60 dark:border-[#1F233E] p-4 md:p-5 flex flex-col items-center justify-center text-center shadow-xl transition-all duration-300 hover:border-indigo-500/40 dark:hover:border-[#2b3054]">
        <div className="w-10 h-10 rounded-full bg-violet-50 dark:bg-[#221B35] border border-violet-300/50 dark:border-purple-500/20 flex items-center justify-center text-violet-600 dark:text-purple-400 shrink-0">
          <Trophy size={18} className="fill-violet-200/40 dark:fill-purple-400/20 text-violet-600 dark:text-purple-400" />
        </div>
        <span className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mt-2.5 tracking-tight">
          {longestStreak}
        </span>
        <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mt-1">
          LONGEST STREAK
        </span>
      </div>

      {/* 3. Days Active */}
      <div className="rounded-2xl bg-white/70 dark:bg-[#121424] border border-slate-200/60 dark:border-[#1F233E] p-4 md:p-5 flex flex-col items-center justify-center text-center shadow-xl transition-all duration-300 hover:border-indigo-500/40 dark:hover:border-[#2b3054]">
        <div className="w-10 h-10 rounded-full bg-violet-50 dark:bg-[#221B35] border border-violet-300/50 dark:border-purple-500/20 flex items-center justify-center text-violet-600 dark:text-purple-400 shrink-0">
          <Zap size={18} className="fill-violet-200/40 dark:fill-purple-400/20 text-violet-600 dark:text-purple-400" />
        </div>
        <span className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mt-2.5 tracking-tight">
          {daysActive}
        </span>
        <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mt-1">
          DAYS ACTIVE
        </span>
      </div>
    </div>
  );
}
