/**
 * Required endpoints:
 *   GET  /api/users/profile          → { username, email, avatarUrl, joinedAt }
 *   PUT  /api/users/profile          → updated profile object
 *   POST /api/users/avatar           → multipart/form-data, returns { avatarUrl }
 *   GET  /api/dashboard/aura         → { totalAuraPoints }
 *   GET  /api/dashboard/streaks      → { currentStreak, longestStreak, activeDates: string[] (YYYY-MM-DD) }
 *   GET  /api/dashboard/history      → { activities: Activity[], total: number }
 *   GET  /api/dashboard/history/all  → paginated full history
 *
 * Activity shape:
 *   { id, activityType, gameName, score, durationSeconds, auraEarned, completedAt }
 */

const BASE =
  import.meta.env.VITE_API_BASE_URL || "https://brain-backend-3.onrender.com";

/** Build Authorization header from localStorage token */
function authHeader() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: token } : {};
}

/** Shared fetch helper – returns parsed JSON or throws */
async function apiFetch(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...authHeader(),
      ...(options.headers || {}),
    },
  });
  if (!res.ok) {
    const err = new Error(`API ${res.status}: ${path}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

// ─── Profile ─────────────────────────────────────────────────────────────────

/**
 * Fetch the logged-in user's profile.
 * Falls back to localStorage values so the UI always has *something* to show.
 */
export async function fetchProfile() {
  try {
    return await apiFetch("/api/users/profile");
  } catch {
    // Graceful fallback – use data stored during login/signup
    return {
      username: localStorage.getItem("username") || "Explorer",
      email: localStorage.getItem("email") || null,
      avatarUrl: localStorage.getItem("avatarUrl") || null,
      joinedAt: localStorage.getItem("joinedAt") || null,
      _isFallback: true,
    };
  }
}

/**
 * Update the user's profile details (username / display name).
 * @param {object} data  e.g. { username }
 */
export async function updateProfile(data) {
  return apiFetch("/api/users/profile", {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

/**
 * Upload a new avatar image.
 * @param {File} file
 */
export async function uploadAvatar(file) {
  const formData = new FormData();
  formData.append("avatar", file);

  const res = await fetch(`${BASE}/api/users/avatar`, {
    method: "POST",
    headers: authHeader(),
    body: formData,
  });
  if (!res.ok) throw new Error(`Avatar upload failed: ${res.status}`);
  return res.json(); // expects { avatarUrl }
}

// ─── Aura / XP ───────────────────────────────────────────────────────────────

/**
 * Fetch Aura Points and level information.
 * Returns a structured empty object when the backend is unavailable.
 */
export async function fetchAura() {
  try {
    return await apiFetch("/api/dashboard/aura");
  } catch {
    return {
      totalAuraPoints: 0,
      _isFallback: true,
    };
  }
}

// ─── Streaks & Activity Calendar ─────────────────────────────────────────────

/**
 * Fetch streak statistics and active dates for a given month.
 * @param {number} year
 * @param {number} month  1-indexed
 */
export async function fetchStreaks(year, month) {
  try {
    const data = await apiFetch(
      `/api/dashboard/streaks?year=${year}&month=${month}`,
    );
    // ── TEMPORARY DEBUG LOGGING (remove after verifying fire icons) ───────
    console.log("[fetchStreaks DEBUG] raw /api/dashboard/streaks response:", data);
    return data;
  } catch {
    return {
      currentStreak: 0,
      longestStreak: 0,
      activeDates: [], // Array of "YYYY-MM-DD" strings
      _isFallback: true,
    };
  }
}

// ─── Game History ─────────────────────────────────────────────────────────────

/**
 * Fetch recent game history (last N activities).
 * @param {number} limit  number of records to fetch (default 10)
 */
export async function fetchRecentHistory(limit = 10) {
  try {
    return await apiFetch(`/api/dashboard/history?limit=${limit}`);
  } catch {
    return {
      activities: [],
      total: 0,
      _isFallback: true,
    };
  }
}

/**
 * Fetch the complete game history (paginated).
 * @param {number} page   1-indexed page number
 * @param {number} limit  page size
 */
export async function fetchAllHistory(page = 1, limit = 20) {
  try {
    return await apiFetch(
      `/api/dashboard/history/all?page=${page}&limit=${limit}`,
    );
  } catch {
    return {
      activities: [],
      total: 0,
      page,
      totalPages: 0,
      _isFallback: true,
    };
  }
}
