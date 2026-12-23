/**
 * AuraSection (Compact Total Aura Points Card)
 * ─────────────────────────────────────────────────────────────────────────────
 * Matches the reference design:
 *   • Heading: TOTAL AURA POINTS
 *   • Prominent points with cyan-to-purple gradient
 *   • Purple badge with lightning bolt beside the points
 *   • Subtitle: "Keep building your streak and earn more Aura!"
 *   • Compact card height with dark cosmic theme
 */

import React, { useEffect, useState } from "react";
import { Zap } from "lucide-react";

function AnimatedCount({ value }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!value || value <= 0) {
      setDisplay(0);
      return;
    }
    setDisplay(0);
    let frame;
    const duration = 1000;
    const startTime = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <>{display.toLocaleString()}</>;
}

export default function AuraSection({ aura }) {
  const totalAuraPoints = aura?.totalAuraPoints ?? 0;

  return (
    <div className="rounded-2xl bg-white/70 dark:bg-[#121424] border border-slate-200/60 dark:border-[#1F233E] p-6 shadow-xl relative overflow-hidden transition-all duration-300 hover:border-indigo-500/40 dark:hover:border-[#2b3054]">
      {/* Subtle background glow */}
      <div className="absolute -top-10 -right-10 w-36 h-36 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header label */}
      <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
        TOTAL AURA POINTS
      </p>

      {/* Points row */}
      <div className="flex items-center gap-3.5 mt-2.5">
        <span className="text-4xl md:text-5xl p-2 font-black italic tracking-tight bg-linear-to-r from-[#00F2FE] via-[#38BDF8] to-[#C084FC] bg-clip-text text-transparent select-none">
          <AnimatedCount value={totalAuraPoints} />
        </span>

        {/* Purple lightning badge beside points */}
        <div className="w-8 h-8 rounded-xl bg-violet-50 dark:bg-[#231A3D] border border-violet-300/50 dark:border-purple-500/25 flex items-center justify-center text-violet-600 dark:text-purple-400 shadow-sm shrink-0">
          <Zap
            size={15}
            className="fill-violet-300/40 dark:fill-purple-400/30 text-violet-600 dark:text-purple-400"
          />
        </div>
      </div>

      {/* Supporting text */}
      <p className="text-xs md:text-[13px] text-slate-500 dark:text-slate-400 font-medium mt-3 leading-relaxed">
        Keep building your streak and earn more Aura!
      </p>
    </div>
  );
}
