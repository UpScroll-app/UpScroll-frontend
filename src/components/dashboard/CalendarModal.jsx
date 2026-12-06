/**
 * CalendarModal
 * ─────────────────────────────────────────────────────────────────────────────
 * Modal wrapper around ActivityCalendar. Shows the full monthly streak
 * calendar with month navigation. Closes on backdrop click or Escape.
 */

import React, { useEffect } from "react";
import { X } from "lucide-react";
import ActivityCalendar from "./ActivityCalendar";

export default function CalendarModal({ open, onClose, calendar }) {
  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  // Lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Activity calendar"
    >
      <div className="w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <div className="flex justify-end mb-2">
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-black/10 dark:bg-white/10 border border-black/10 dark:border-white/10 text-slate-500 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white hover:bg-black/20 dark:hover:bg-white/20 transition-all cursor-pointer"
            aria-label="Close calendar"
          >
            <X size={16} />
          </button>
        </div>

        <ActivityCalendar calendar={calendar} />
      </div>
    </div>
  );
}
