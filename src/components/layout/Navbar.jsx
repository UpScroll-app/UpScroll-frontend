import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Sun, Moon, User } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

/** Returns up to 2 initials from a name string */
function getInitials(name) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  return parts.length >= 2
    ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    : name.slice(0, 2).toUpperCase();
}

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const location = useLocation();
  const navigate = useNavigate();
  const [authState, setAuthState] = useState({
    token: null,
    username: null,
    avatarUrl: null,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Re-read auth from localStorage on every route change so avatar updates propagate
  useEffect(() => {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");
    const avatarUrl = localStorage.getItem("avatarUrl");
    setAuthState({ token, username, avatarUrl });
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-16 transition-all duration-300 ease-in-out
      ${
        scrolled
          ? "py-4 bg-white/70 dark:bg-[#0B0D19]/70 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.02)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.15)] border-b border-slate-100 dark:border-zinc-900/55"
          : "py-6 bg-transparent"
      }`}
    >
      {/* ── Left: Logo + activity links ───────────────────────────────────────── */}
      <div className="flex gap-12 items-center">
        <Link
          to="/"
          className="font-extrabold text-xl md:text-2xl tracking-tighter uppercase italic bg-linear-to-r from-indigo-700 via-indigo-600 to-blue-500 dark:from-cyan-400 dark:via-blue-400 dark:to-indigo-400 bg-clip-text text-transparent shrink-0 hover:opacity-85 transition-opacity"
        >
          UpScroll
        </Link>

        <div className="hidden lg:flex gap-8">
          {[
            { name: "Memory & Logic", path: "/activities/logic" },
            { name: "Facts Station", path: "/activities/fact-station" },
            { name: "Creative Thinking", path: "/activities/creative" },
          ].map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className="relative group text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition duration-200"
            >
              <span>{item.name}</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 dark:bg-cyan-400 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>
      </div>

      {/* ── Right: Theme toggle + auth controls ───────────────────────────────── */}
      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-full text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-900/50 transition-colors duration-200 cursor-pointer"
          aria-label="Toggle theme"
        >
          {isDark ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        {authState.token ? (
          <Link
            to="/dashboard"
            aria-label="Go to your profile dashboard"
            title="My Dashboard"
            className="relative group shrink-0"
          >
            {authState.avatarUrl ? (
              <img
                src={authState.avatarUrl}
                alt={authState.username ?? "Profile"}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-400/40 dark:ring-cyan-400/40 hover:ring-indigo-500 dark:hover:ring-cyan-400 transition-all duration-200 shadow-md"
              />
            ) : (
              <div className="w-9 h-9 rounded-full flex items-center justify-center font-black text-sm text-white bg-linear-to-br from-indigo-500 via-violet-500 to-purple-600 dark:from-cyan-400 dark:via-indigo-500 dark:to-violet-600 ring-2 ring-indigo-400/40 dark:ring-cyan-400/40 hover:ring-indigo-500 dark:hover:ring-cyan-400 transition-all duration-200 shadow-md select-none">
                {getInitials(authState.username)}
              </div>
            )}
            {/* Subtle glow on hover */}
            <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 ring-2 ring-indigo-500/60 dark:ring-cyan-400/60" />
          </Link>
        ) : (
          <Link to="/login" className="hidden lg:block">
            <button className="px-6 py-2 border border-slate-700 dark:border-zinc-300 text-slate-700 dark:text-zinc-300 hover:bg-slate-900 hover:border-slate-900 hover:text-white dark:hover:bg-white dark:hover:border-white dark:hover:text-slate-950 font-bold text-xs rounded-full transition-all duration-300 shadow-sm cursor-pointer">
              Log in
            </button>
          </Link>
        )}

        {/* Hamburger — visible below lg breakpoint */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-zinc-900 dark:text-white cursor-pointer p-1"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* ── Mobile hamburger menu ─── */}
      <div
        className={`absolute top-full left-0 w-full bg-white/95 dark:bg-[#0B0D19]/95 backdrop-blur-xl border-t border-slate-100 dark:border-zinc-900
        flex flex-col gap-6 px-8 py-8 lg:hidden transition-all duration-300 shadow-xl
        ${
          isMenuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        {/* Activity links */}
        <Link
          to="/activities/logic"
          onClick={() => setIsMenuOpen(false)}
          className="text-base font-bold text-slate-800 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-cyan-400 transition"
        >
          Memory &amp; Logic
        </Link>
        <Link
          to="/activities/fact-station"
          onClick={() => setIsMenuOpen(false)}
          className="text-base font-bold text-slate-800 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-cyan-400 transition"
        >
          Facts Station
        </Link>
        <Link
          to="/activities/creative"
          onClick={() => setIsMenuOpen(false)}
          className="text-base font-bold text-slate-800 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-cyan-400 transition"
        >
          Creative Thinking
        </Link>

        {/* Auth section */}
        {authState.token ? (
          <div className="flex flex-col gap-4 border-t border-slate-100 dark:border-zinc-900 pt-4">
            <span className="text-sm font-bold text-slate-500 dark:text-zinc-400">
              Hi,{" "}
              <span className="text-indigo-600 dark:text-cyan-400 font-extrabold">
                {authState.username || "Explorer"}
              </span>
            </span>
            <Link
              to="/dashboard"
              onClick={() => setIsMenuOpen(false)}
              className="text-base font-bold text-slate-800 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-cyan-400 transition"
            >
              My Dashboard
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4 border-t border-slate-100 dark:border-zinc-900 pt-4">
            <Link
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              className="text-base font-bold text-slate-800 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-cyan-400 transition"
            >
              Login
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
