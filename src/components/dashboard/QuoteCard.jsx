/**
 * QuoteCard
 * ─────────────────────────────────────────────────────────────────────────────
 * Motivational quote card matching the reference screenshot:
 *   • Left: Purple circular badge with quote symbol
 *   • Center: "Consistency today, excellence tomorrow."
 *             "Keep your mind in a Mind Surge."
 *   • Right: Low-poly purple mountain illustration with flag at summit
 */

import React from "react";
import { Quote } from "lucide-react";

export default function QuoteCard({ levelName = "Mind Surge" }) {
  return (
    <div className="rounded-2xl bg-white/70 dark:bg-[#121424] border border-slate-200/60 dark:border-[#1F233E] p-5 md:p-6 shadow-xl relative overflow-hidden flex items-center justify-between min-h-[110px] transition-all duration-300 hover:border-indigo-500/40 dark:hover:border-[#2b3054]">
      {/* Background radial glow */}
      <div className="absolute right-0 bottom-0 w-56 h-36 bg-purple-700/10 rounded-full blur-3xl pointer-events-none" />

      {/* Quote badge & Text */}
      <div className="flex items-center gap-4 relative z-10 max-w-[72%]">
        {/* Circular purple badge */}
        <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-[#7E22CE] via-[#6B21A8] to-[#4C1D95] flex items-center justify-center text-white shadow-lg shadow-purple-950/50 shrink-0">
          <Quote size={18} className="fill-white text-white rotate-180" />
        </div>

        {/* Text */}
        <div className="space-y-1">
          <p className="text-sm md:text-[15px] font-bold text-slate-900 dark:text-white tracking-tight leading-snug">
            Consistency today, excellence tomorrow.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Keep your mind in a {levelName || "Mind Surge"}.
          </p>
        </div>
      </div>

      {/* Mountain illustration with summit flag */}
      <div className="absolute right-0 bottom-0 h-full w-44 md:w-56 pointer-events-none select-none flex items-end justify-end">
        <svg
          viewBox="0 0 180 110"
          className="h-full w-auto max-h-[110px] opacity-90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="mtnPeak" x1="120" y1="20" x2="120" y2="110" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A855F7" />
              <stop offset="0.6" stopColor="#6D28D9" />
              <stop offset="1" stopColor="#3B0764" />
            </linearGradient>
            <linearGradient id="mtnFacet1" x1="120" y1="20" x2="90" y2="110" gradientUnits="userSpaceOnUse">
              <stop stopColor="#C084FC" />
              <stop offset="1" stopColor="#581C87" />
            </linearGradient>
            <linearGradient id="mtnFacet2" x1="120" y1="20" x2="160" y2="110" gradientUnits="userSpaceOnUse">
              <stop stopColor="#7E22CE" />
              <stop offset="1" stopColor="#2E1065" />
            </linearGradient>
            <linearGradient id="mtnShadow" x1="70" y1="50" x2="110" y2="110" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3B0764" />
              <stop offset="1" stopColor="#1E1035" />
            </linearGradient>
            <filter id="summitGlow" x="100" y="5" width="40" height="40" filterUnits="userSpaceOnUse">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background sub-peaks */}
          <polygon points="60,110 90,65 115,110" fill="#2E1065" opacity="0.6" />
          <polygon points="125,110 150,55 175,110" fill="#3B0764" opacity="0.7" />

          {/* Main mountain facets */}
          <polygon points="120,20 65,110 120,110" fill="url(#mtnFacet1)" />
          <polygon points="120,20 120,110 175,110" fill="url(#mtnFacet2)" />
          {/* Ridge detail */}
          <polygon points="120,20 100,55 120,80 135,50" fill="#E9D5FF" opacity="0.3" />
          <polygon points="120,20 110,60 85,110" fill="url(#mtnShadow)" opacity="0.5" />
          <polygon points="120,20 130,55 160,110" fill="#4C1D95" opacity="0.8" />

          {/* Glow at peak */}
          <circle cx="120" cy="20" r="4" fill="#C084FC" filter="url(#summitGlow)" opacity="0.8" />

          {/* Flagpole at summit */}
          <line x1="120" y1="20" x2="120" y2="7" stroke="#E9D5FF" strokeWidth="1.5" strokeLinecap="round" />

          {/* Triangular waving flag */}
          <polygon points="120,7 132,11 120,15" fill="#C084FC" />
        </svg>
      </div>
    </div>
  );
}
