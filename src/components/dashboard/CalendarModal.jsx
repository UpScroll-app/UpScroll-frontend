/**
 * CalendarModal
 * ─────────────────────────────────────────────────────────────────────────────
 * Modal wrapper around ActivityCalendar. Shows the full monthly streak
 * calendar with month navigation. Closes on backdrop click or Escape.
 *
 * Rendering/scrolling is handled by the shared <Modal> (portal to body,
 * full-viewport backdrop above the footer, body scroll lock, viewport-capped
 * panel with internal scrolling).
 */

import React from "react";
import { X } from "lucide-react";
import Modal from "../ui/Modal";
import ActivityCalendar from "./ActivityCalendar";

export default function CalendarModal({ open, onClose, calendar, streaks }) {
  return (
    <Modal open={open} onClose={onClose} maxWidth="max-w-md">
      <div className="flex flex-col max-h-[85dvh]">
        {/* Close button (kept above the scrollable calendar area) */}
        <div className="flex justify-end mb-2 shrink-0">
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-black/10 dark:bg-white/10 border border-black/10 dark:border-white/10 text-slate-500 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white hover:bg-black/20 dark:hover:bg-white/20 transition-all cursor-pointer"
            aria-label="Close calendar"
          >
            <X size={16} />
          </button>
        </div>

        {/* Calendar area scrolls internally if it exceeds the viewport */}
        <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar rounded-3xl">
          <ActivityCalendar calendar={calendar} streaks={streaks} />
        </div>
      </div>
    </Modal>
  );
}
