/**
 * ScrollToTop
 * ─────────────────────────────────────────────────────────────────────────────
 * Scrolls the window to the top whenever the route path changes, so pages
 * opened via navbar/footer/in-app links always start at the top.
 *
 * Notes:
 *   • Fires only on path *changes* — it does not run on the initial mount,
 *     so a manual refresh mid-page keeps the browser's natural position.
 *   • Popstate (browser back/forward) also changes location, which is
 *     standard SPA behaviour; no history manipulation is done here.
 *   • Single source of truth for scroll restoration — mount once in App.jsx.
 */

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
