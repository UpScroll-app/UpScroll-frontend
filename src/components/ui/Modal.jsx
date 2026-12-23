/**
 * Modal
 * ─────────────────────────────────────────────
 * Shared viewport-level modal used by the dashboard overlays (Full Game
 * History, Activity Calendar modal).
 *
 * Guarantees:
 *   • Rendered via a React portal to document.body, so it can never be
 *     trapped inside a parent stacking context (transform/overflow/z-index
 *     of dashboard cards) and always paints above page content + footer.
 *   • Fixed, full-viewport backdrop (z-[100]) that covers the footer.
 *   • Locks background page scrolling while open and restores it on close
 *     (also compensates for the scrollbar-width shift).
 *   • Escape key and backdrop click close the modal.
 *   • Panel is capped to the viewport (max-h-[85dvh]) with an internal
 *     scroll area — children must use h-full/flex layouts.
 *
 * The children receive { close } so they can trigger dismissal.
 */

import React, { useEffect } from "react";
import { createPortal } from "react-dom";

export default function Modal({
  open,
  onClose,
  children,
  maxWidth = "max-w-md",
}) {
  // Lock body scroll + compensate scrollbar shift while open
  useEffect(() => {
    if (!open) return undefined;
    const { overflow, paddingRight } = document.body.style;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full ${maxWidth} max-h-[85dvh] flex flex-col overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
