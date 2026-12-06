/**
 * Dashboard skeleton – matches the two-column dashboard layout
 */
import React from "react";

function SkeletonBlock({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-slate-200/70 dark:bg-slate-800/50 ${className}`}
    />
  );
}

export default function DashboardSkeleton() {
  return (
    <div className="space-y-5">
      {/* Top compact profile header skeleton */}
      <div className="rounded-2xl bg-white/70 dark:bg-[#121424] border border-slate-200/60 dark:border-[#1F233E] p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <SkeletonBlock className="w-10 h-10 rounded-full" />
          <div className="space-y-2">
            <SkeletonBlock className="h-4 w-32" />
            <SkeletonBlock className="h-3 w-48" />
          </div>
        </div>
        <SkeletonBlock className="h-7 w-20 rounded-full" />
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6 items-start">
        {/* Left Column */}
        <div className="space-y-5 md:space-y-6">
          {/* Aura Points Skeleton */}
          <div className="rounded-2xl bg-white/70 dark:bg-[#121424] border border-slate-200/60 dark:border-[#1F233E] p-6 space-y-3">
            <SkeletonBlock className="h-3.5 w-36" />
            <div className="flex items-center gap-3">
              <SkeletonBlock className="h-12 w-32" />
              <SkeletonBlock className="h-8 w-8 rounded-xl" />
            </div>
            <SkeletonBlock className="h-3.5 w-56" />
          </div>

          {/* Game History Skeleton */}
          <div className="rounded-2xl bg-white/70 dark:bg-[#121424] border border-slate-200/60 dark:border-[#1F233E] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <SkeletonBlock className="h-3.5 w-28" />
              <SkeletonBlock className="h-3.5 w-16" />
            </div>
            <div className="space-y-3 pt-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <SkeletonBlock className="w-10 h-10 rounded-xl" />
                    <div className="space-y-1.5">
                      <SkeletonBlock className="h-4 w-28" />
                      <SkeletonBlock className="h-3 w-36" />
                    </div>
                  </div>
                  <div className="space-y-1.5 text-right">
                    <SkeletonBlock className="h-4 w-12 ml-auto" />
                    <SkeletonBlock className="h-3 w-20" />
                  </div>
                </div>
              ))}
            </div>
            <SkeletonBlock className="h-10 w-full rounded-xl mt-4" />
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-5 md:space-y-6">
          {/* 3 Streak Stats Skeleton */}
          <div className="grid grid-cols-3 gap-3 md:gap-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl bg-white/70 dark:bg-[#121424] border border-slate-200/60 dark:border-[#1F233E] p-4 flex flex-col items-center justify-center space-y-2.5"
              >
                <SkeletonBlock className="w-10 h-10 rounded-full" />
                <SkeletonBlock className="h-7 w-10" />
                <SkeletonBlock className="h-2.5 w-16" />
              </div>
            ))}
          </div>

          {/* Recent 7 Days Skeleton */}
          <div className="rounded-2xl bg-white/70 dark:bg-[#121424] border border-slate-200/60 dark:border-[#1F233E] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <SkeletonBlock className="h-3.5 w-28" />
              <SkeletonBlock className="h-3.5 w-16" />
            </div>
            <div className="grid grid-cols-7 gap-2">
              {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <SkeletonBlock key={i} className="h-20 rounded-xl" />
              ))}
            </div>
            <div className="flex gap-4 pt-2">
              <SkeletonBlock className="h-3 w-20" />
              <SkeletonBlock className="h-3 w-16" />
            </div>
          </div>

          {/* Quote Card Skeleton */}
          <div className="rounded-2xl bg-white/70 dark:bg-[#121424] border border-slate-200/60 dark:border-[#1F233E] p-6 flex items-center gap-4 min-h-27.5">
            <SkeletonBlock className="w-12 h-12 rounded-full shrink-0" />
            <div className="space-y-2 flex-1">
              <SkeletonBlock className="h-4 w-52" />
              <SkeletonBlock className="h-3 w-36" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
