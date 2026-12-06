/**
 * Dashboard (Profile Dashboard)
 * ─────────────────────────────────────────────────────────────────────────────
 * Route: /dashboard
 *
 * Balanced two-column dashboard layout matching the reference design:
 *   • Left column:
 *       1. Aura Points card (Total Aura Points)
 *       2. Game History card (Recent 5 games, See All, Full History modal)
 *   • Right column:
 *       1. Streak statistics (Current Streak, Longest Streak, Days Active)
 *       2. Recent 7 Days (Horizontal 7-day activity tracker)
 *       3. Motivational quote card (Consistency today, excellence tomorrow)
 *   • Compact Profile Header at top with Edit Profile and Logout
 */

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, RefreshCw } from "lucide-react";

import { useDashboard } from "../hooks/useDashboard";
import ProfileHeader from "../components/dashboard/ProfileHeader";
import AuraSection from "../components/dashboard/AuraSection";
import GameHistory from "../components/dashboard/GameHistory";
import StreakStats from "../components/dashboard/StreakStats";
import Recent7Days from "../components/dashboard/Recent7Days";
import CalendarModal from "../components/dashboard/CalendarModal";
import QuoteCard from "../components/dashboard/QuoteCard";
import DashboardSkeleton from "../components/dashboard/DashboardSkeleton";

export default function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // Guard – redirect unauthenticated users
  useEffect(() => {
    if (!token) navigate("/login");
  }, [token, navigate]);

  const [calendarOpen, setCalendarOpen] = useState(false);

  const {
    profile,
    setProfile,
    aura,
    streaks,
    history,
    loading,
    error,
    refetch,
    calendar,
  } = useDashboard();

  // Logout handler: clear localStorage, go home
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("username");
    localStorage.removeItem("avatarUrl");
    navigate("/");
  };

  if (!token) return null;

  return (
    <div className="min-h-screen w-full pt-24 md:pt-28 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-transparent text-slate-800 dark:text-zinc-100 transition-colors duration-300">
      {/* Background ambient cosmic glows */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-indigo-600/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Loading state */}
        {loading && <DashboardSkeleton />}

        {/* Error state */}
        {!loading && error && (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
              <AlertTriangle size={24} className="text-rose-400" />
            </div>
            <div className="space-y-1">
              <p className="text-base font-black uppercase tracking-widest text-slate-800 dark:text-zinc-200">
                Something went wrong
              </p>
              <p className="text-sm text-slate-500 dark:text-zinc-400 max-w-xs">{error}</p>
            </div>
            <button
              onClick={refetch}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-linear-to-r from-purple-600 to-indigo-600 text-white font-black text-xs uppercase tracking-widest hover:opacity-90 transition-all cursor-pointer shadow-lg active:scale-[0.98]"
            >
              <RefreshCw size={14} />
              Try Again
            </button>
          </div>
        )}

        {/* Dashboard content */}
        {!loading && !error && (
          <div className="animate-fade-in space-y-5">
            {/* ── Compact Profile Header Bar ─────────────────────────────── */}
            <ProfileHeader
              profile={profile}
              onProfileUpdate={(updated) =>
                setProfile((prev) => ({ ...prev, ...updated }))
              }
              onLogout={handleLogout}
            />

            {/* ── Two-Column Balanced Dashboard Layout ───────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6 items-start">
              {/* Left Column */}
              <div className="flex flex-col gap-5 md:gap-6">
                {/* 1. Aura Points Card */}
                <AuraSection aura={aura} />

                {/* 2. Game History Card */}
                <GameHistory history={history} />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-5 md:gap-6">
                {/* 1. Streak Statistics (3 Cards in a Row) */}
                <StreakStats streaks={streaks} />

                {/* 2. Recent 7 Days Card */}
                <Recent7Days
                  streaks={streaks}
                  onSeeAll={() => setCalendarOpen(true)}
                />

                {/* 3. Motivational Quote Card */}
                <QuoteCard levelName={aura?.levelName || "Mind Surge"} />
              </div>
            </div>
          </div>
        )}

        {/* Monthly streak calendar modal (opened from Recent 7 Days "See All") */}
        <CalendarModal
          open={calendarOpen}
          onClose={() => setCalendarOpen(false)}
          // streaks={streaks}
          calendar={calendar}
        />
      </div>
    </div>
  );
}
