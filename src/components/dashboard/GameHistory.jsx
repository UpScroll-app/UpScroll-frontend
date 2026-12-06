/**
 * GameHistory
 * ─────────────────────────────────────────────────────────────────────────────
 * Matches the reference design:
 *   • Sits directly below Aura Points card in the left column
 *   • Displays recent 5 game entries:
 *       - Game icon with respective accent color
 *       - Game name
 *       - Level completed • Accuracy percentage (or score)
 *       - Aura Points earned in purple (+120 ⚡)
 *       - Date & time of completion
 *   • Bottom button: "View Full Game History" opening the paginated modal
 */

import React, { useState } from "react";
import {
  LayoutGrid,
  Target,
  Zap,
  Box,
  Brain,
  Search,
  Sparkles,
  SquarePen,
  BookOpen,
  PenLine,
  Activity,
  ArrowRight,
  History,
  X,
  Loader2,
  Clock,
  Star,
} from "lucide-react";
import { fetchAllHistory } from "../../services/dashboardApi";

// ─── Activity Meta ────────────────────────────────────────────────────────────

const ACTIVITY_META = {
  // Games from reference design
  memory_matrix: {
    icon: <LayoutGrid size={18} />,
    name: "Memory Matrix",
    color: "text-cyan-400 bg-cyan-500/10 border border-cyan-500/20",
  },
  pattern_pulse: {
    icon: <Activity size={18} />,
    name: "Pattern Pulse",
    color: "text-purple-400 bg-purple-500/10 border border-purple-500/20",
  },
  focus_target: {
    icon: <Target size={18} />,
    name: "Focus Target",
    color: "text-orange-400 bg-orange-500/10 border border-orange-500/20",
  },
  quick_reflex: {
    icon: <Zap size={18} className="fill-emerald-400/20" />,
    name: "Quick Reflex",
    color: "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20",
  },
  logic_blocks: {
    icon: <Box size={18} />,
    name: "Logic Blocks",
    color: "text-rose-400 bg-rose-500/10 border border-rose-500/20",
  },

  // Existing UpScroll activities
  word_search: {
    icon: <Search size={18} />,
    name: "Word Search",
    color: "text-cyan-400 bg-cyan-500/10 border border-cyan-500/20",
  },
  sudoku: {
    icon: <LayoutGrid size={18} />,
    name: "Sudoku",
    color: "text-blue-400 bg-blue-500/10 border border-blue-500/20",
  },
  flip_flop: {
    icon: <Brain size={18} />,
    name: "Flip Flop",
    color: "text-purple-400 bg-purple-500/10 border border-purple-500/20",
  },
  fact_station: {
    icon: <Sparkles size={18} />,
    name: "Fact Station",
    color: "text-indigo-400 bg-indigo-500/10 border border-indigo-500/20",
  },
  caption: {
    icon: <SquarePen size={18} />,
    name: "Caption Writing",
    color: "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20",
  },
  story: {
    icon: <BookOpen size={18} />,
    name: "Story Writing",
    color: "text-amber-400 bg-amber-500/10 border border-amber-500/20",
  },
  journal: {
    icon: <PenLine size={18} />,
    name: "Journaling",
    color: "text-purple-400 bg-purple-500/10 border border-purple-500/20",
  },
};

function getActivityMeta(type, customName) {
  if (type && ACTIVITY_META[type]) return ACTIVITY_META[type];

  // Try matching by name
  if (customName) {
    const key = customName.toLowerCase().replace(/\s+/g, "_");
    if (ACTIVITY_META[key]) return ACTIVITY_META[key];
  }

  return {
    icon: <Star size={18} />,
    name: customName || "Activity",
    color: "text-slate-400 bg-slate-800 border border-slate-700",
  };
}

// ─── Format helper ────────────────────────────────────────────────────────────

function formatDateTime(item) {
  if (item.completedText) return item.completedText;
  if (!item.completedAt) return "Recently";
  try {
    const d = new Date(item.completedAt);
    const now = new Date();
    const isToday = d.toDateString() === now.toDateString();

    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    const isYesterday = d.toDateString() === yesterday.toDateString();

    const timeStr = d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    if (isToday) return `Today, ${timeStr}`;
    if (isYesterday) return `Yesterday, ${timeStr}`;

    return `${d.toLocaleDateString("en-US", { month: "short", day: "numeric" })}, ${timeStr}`;
  } catch {
    return "Recently";
  }
}

// ─── Full Game History Modal ──────────────────────────────────────────────────

function ViewAllModal({ onClose }) {
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = async (p) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchAllHistory(p, 15);
      setData(res);
      setPage(p);
    } catch {
      setError("Could not load history.");
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    load(1);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <div
        className="w-full max-w-2xl max-h-[85vh] flex flex-col bg-white/90 dark:bg-[#121424] rounded-3xl border border-slate-200/70 dark:border-[#1F233E] shadow-2xl overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200/70 dark:border-[#1F233E]">
          <div className="flex items-center gap-2.5">
            <History size={18} className="text-violet-600 dark:text-purple-400" />
            <h3 className="text-base font-black uppercase italic tracking-tight text-slate-900 dark:text-white">
              Full Game History
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3 custom-scrollbar">
          {loading && (
            <div className="flex justify-center items-center py-16">
              <Loader2 size={24} className="animate-spin text-violet-600 dark:text-purple-400" />
            </div>
          )}
          {error && (
            <p className="text-center text-sm text-rose-500 dark:text-rose-400 py-12 font-semibold">
              {error}
            </p>
          )}
          {data &&
            !loading &&
            (data.activities.length === 0 ? (
              <div className="text-center py-16 space-y-2">
                <History size={32} className="mx-auto text-slate-400 dark:text-slate-600 mb-2" />
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                  No activities yet
                </p>
              </div>
            ) : (
              data.activities.map((item) => {
                const meta = getActivityMeta(item.activityType, item.gameName);
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-[#161829]/70 border border-slate-200/70 dark:border-white/4 hover:border-violet-400/40 dark:hover:border-purple-500/20 transition-all"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${meta.color}`}
                      >
                        {meta.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                          {item.gameName || meta.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {item.level ? `Level ${item.level}` : "Completed"}
                          {item.accuracy != null &&
                            ` • ${item.accuracy}% Accuracy`}
                          {item.score != null &&
                            !item.accuracy &&
                            ` • Score: ${item.score}`}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="flex items-center gap-1 justify-end text-sm font-black text-violet-600 dark:text-purple-400">
                        <span>+{item.auraEarned ?? 0}</span>
                        <Zap
                          size={13}
                          className="fill-violet-400 dark:fill-purple-400 text-violet-600 dark:text-purple-400"
                        />
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-500 mt-0.5">
                        {formatDateTime(item)}
                      </p>
                    </div>
                  </div>
                );
              })
            ))}
        </div>

        {/* Pagination */}
        {data && data.totalPages > 1 && (
          <div className="flex items-center justify-between p-4 border-t border-slate-200/70 dark:border-[#1F233E]">
            <button
              onClick={() => load(page - 1)}
              disabled={page <= 1 || loading}
              className="px-4 py-2 text-xs font-black uppercase tracking-widest rounded-full border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              ← Prev
            </button>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Page {page} of {data.totalPages}
            </span>
            <button
              onClick={() => load(page + 1)}
              disabled={page >= data.totalPages || loading}
              className="px-4 py-2 text-xs font-black uppercase tracking-widest rounded-full border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function GameHistory({ history }) {
  const [modalOpen, setModalOpen] = useState(false);
  const activities = (history?.activities ?? []).slice(0, 5);

  return (
    <>
      <div
        data-game-history
        className="rounded-2xl bg-white/70 dark:bg-[#121424] border border-slate-200/60 dark:border-[#1F233E] p-5 md:p-6 shadow-xl relative overflow-hidden transition-all duration-300 hover:border-indigo-500/40 dark:hover:border-[#2b3054] scroll-mt-24"
      >
        {/* Header row */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            GAME HISTORY
          </h3>
        </div>

        {/* Entries list */}
        {activities.length === 0 ? (
          <div className="py-10 text-center space-y-2">
            <History size={28} className="mx-auto text-slate-400 dark:text-slate-600 mb-1" />
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              No games played yet
            </p>
            <p className="text-[11px] text-slate-400 dark:text-slate-500">
              Play Memory & Logic games to earn Aura Points!
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {activities.map((item) => {
              const meta = getActivityMeta(item.activityType, item.gameName);

              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between group transition-colors"
                >
                  {/* Left: Icon & Game Info */}
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${meta.color}`}
                    >
                      {meta.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors">
                        {item.gameName || meta.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">
                        {item.level ? `Level ${item.level}` : "Completed"}
                        {item.accuracy != null
                          ? ` • ${item.accuracy}% Accuracy`
                          : item.score != null
                            ? ` • ${item.score} pts`
                            : ""}
                      </p>
                    </div>
                  </div>

                  {/* Right: Points earned & Timestamp */}
                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-1 justify-end text-sm font-black text-violet-600 dark:text-purple-400">
                      <span>+{item.auraEarned ?? 0}</span>
                      <Zap
                        size={13}
                        className="fill-violet-400 dark:fill-purple-400 text-violet-600 dark:text-purple-400"
                      />
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-500 mt-0.5 font-medium">
                      {formatDateTime(item)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Button */}
        <button
          onClick={() => setModalOpen(true)}
          className="w-full mt-5 py-3 rounded-xl bg-slate-100 dark:bg-[#181B30] hover:bg-slate-200 dark:hover:bg-[#222744] border border-slate-200/70 dark:border-white/4 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-bold uppercase tracking-wider transition-all duration-200 text-center cursor-pointer shadow-sm active:scale-[0.99]"
        >
          View Full Game History
        </button>
      </div>

      {/* Modal */}
      {modalOpen && <ViewAllModal onClose={() => setModalOpen(false)} />}
    </>
  );
}
