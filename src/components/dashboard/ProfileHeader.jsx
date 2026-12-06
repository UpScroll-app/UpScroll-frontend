/**
 * ProfileHeader
 * ─────────────────────────────────────────────────────────────────────────────
 * Sleek, compact top profile bar for the dashboard:
 *   • Displays avatar, display name, email, join date
 *   • "Edit Profile" modal for updating name & uploading avatar
 *   • "Logout" button
 *   • Minimal vertical footprint so the dashboard layout fits naturally
 */

import React, { useState, useRef } from "react";
import {
  User,
  Camera,
  Edit2,
  X,
  Check,
  Loader2,
  Mail,
  Calendar,
  LogOut,
} from "lucide-react";
import { updateProfile, uploadAvatar } from "../../services/dashboardApi";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatDate(isoString) {
  if (!isoString) return "Member since –";
  try {
    return new Date(isoString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "Member since –";
  }
}

function getInitials(name) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  return parts.length >= 2
    ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    : name.slice(0, 2).toUpperCase();
}

// ─── Avatar ──────────────────────────────────────────────────────────────────

function Avatar({ src, name, size = "md", onClick }) {
  const sizeMap = {
    lg: "w-20 h-20 text-2xl",
    md: "w-10 h-10 text-sm",
    sm: "w-8 h-8 text-xs",
  };
  const cls = sizeMap[size] ?? sizeMap.md;

  return (
    <div
      className={`relative shrink-0 ${onClick ? "cursor-pointer group" : ""}`}
      onClick={onClick}
    >
      {src ? (
        <img
          src={src}
          alt={name ?? "Avatar"}
          className={`${cls} rounded-full object-cover ring-2 ring-purple-500/30 shadow-md transition-all`}
        />
      ) : (
        <div
          className={`${cls} rounded-full flex items-center justify-center font-black text-white bg-linear-to-br from-[#00F2FE] via-[#818CF8] to-[#C084FC] ring-2 ring-purple-500/30 shadow-md select-none`}
        >
          {getInitials(name)}
        </div>
      )}
      {onClick && (
        <div className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Camera size={14} className="text-white" />
        </div>
      )}
    </div>
  );
}

// ─── Edit Modal ───────────────────────────────────────────────────────────────

function EditProfileModal({ profile, onClose, onSaved }) {
  const [username, setUsername] = useState(profile?.username ?? "");
  const [avatarPreview, setAvatarPreview] = useState(
    profile?.avatarUrl ?? null,
  );
  const [avatarFile, setAvatarFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef();

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleSave = async () => {
    if (username.trim().length < 2) {
      setError("Name must be at least 2 characters.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      let newAvatarUrl = profile?.avatarUrl ?? null;

      if (avatarFile) {
        try {
          const res = await uploadAvatar(avatarFile);
          newAvatarUrl = res.avatarUrl;
          localStorage.setItem("avatarUrl", newAvatarUrl);
        } catch {
          // Keep existing if upload endpoint fails
        }
      }

      let saved;
      try {
        saved = await updateProfile({ username: username.trim() });
      } catch {
        saved = {
          ...profile,
          username: username.trim(),
          avatarUrl: newAvatarUrl,
        };
      }

      localStorage.setItem("username", username.trim());
      onSaved({ ...saved, avatarUrl: newAvatarUrl, username: username.trim() });
      onClose();
    } catch {
      setError("Could not save changes. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <div
        className="w-full max-w-md bg-white/80 dark:bg-[#121424] rounded-3xl border border-slate-200/70 dark:border-[#1F233E] shadow-2xl p-7 relative animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <h3 className="text-lg font-black uppercase italic tracking-tight text-slate-900 dark:text-white mb-6">
          Edit Profile
        </h3>

        {/* Avatar */}
        <div className="flex flex-col items-center gap-2.5 mb-6">
          <Avatar
            src={avatarPreview}
            name={username}
            size="lg"
            onClick={() => fileRef.current?.click()}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="text-xs font-bold text-indigo-600 dark:text-cyan-400 hover:underline cursor-pointer"
            aria-hidden="false"
          >
            Change photo
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {/* Username */}
        <div className="space-y-1.5 mb-6">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Display Name
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            maxLength={40}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#1F233E] focus:border-indigo-500 dark:focus:border-cyan-400 bg-white dark:bg-[#161829] text-slate-900 dark:text-white outline-none font-medium text-sm transition-all"
          />
        </div>

        {error && (
          <p className="text-xs text-rose-400 mb-4 font-semibold">{error}</p>
        )}

        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full flex items-center justify-center gap-2 py-3 bg-linear-to-r from-indigo-600 via-purple-600 to-cyan-500 text-white font-black text-xs uppercase tracking-widest rounded-full hover:opacity-90 transition-all cursor-pointer disabled:opacity-50"
        >
          {saving ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              Saving…
            </>
          ) : (
            <>
              <Check size={15} />
              Save Changes
            </>
          )}
        </button>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ProfileHeader({ profile, onProfileUpdate, onLogout }) {
  const [editOpen, setEditOpen] = useState(false);

  if (!profile) return null;

  return (
    <>
      <div className="rounded-2xl bg-white/70 dark:bg-[#121424]/80 border border-slate-200/60 dark:border-[#1F233E] backdrop-blur-md px-5 py-3.5 mb-6 flex flex-wrap items-center justify-between gap-4 shadow-lg transition-all">
        {/* Left: Avatar + Details */}
        <div className="flex items-center gap-3.5 min-w-0">
          <Avatar
            src={profile.avatarUrl}
            name={profile.username}
            size="md"
            onClick={() => setEditOpen(true)}
          />

          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
                {profile.username || "Explorer"}
              </span>
              <button
                onClick={() => setEditOpen(true)}
                className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors cursor-pointer"
                title="Edit Profile"
              >
                <Edit2 size={11} />
                <span>Edit</span>
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {profile.email && (
                <span className="truncate max-w-50 text-slate-500 dark:text-slate-400">
                  {profile.email}
                </span>
              )}
              {profile.joinedAt && (
                <span className="text-slate-400 dark:text-slate-500 hidden sm:inline">
                  • Joined {formatDate(profile.joinedAt)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Logout button */}
        {onLogout && (
          <button
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-red-500/30 text-red-400 hover:bg-red-500/15 text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer"
            aria-label="Logout"
          >
            <LogOut size={12} />
            <span>Logout</span>
          </button>
        )}
      </div>

      {editOpen && (
        <EditProfileModal
          profile={profile}
          onClose={() => setEditOpen(false)}
          onSaved={onProfileUpdate}
        />
      )}
    </>
  );
}
