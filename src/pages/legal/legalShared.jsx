import React from "react";

/** Section wrapper + heading used by both legal pages */
export function LegalSection({ title, children }) {
  return (
    <section className="space-y-3">
      <h2 className="text-sm md:text-base font-black uppercase tracking-widest text-slate-900 dark:text-white">
        {title}
      </h2>
      <div className="space-y-3 text-sm md:text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400 [&_strong]:text-slate-800 dark:[&_strong]:text-zinc-200">
        {children}
      </div>
    </section>
  );
}

/** Bullet list item */
export function LegalListItem({ children }) {
  return (
    <li className="flex gap-3">
      <span className="mt-[0.55rem] w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-cyan-400 shrink-0" />
      <span>{children}</span>
    </li>
  );
}

/** Page shell shared by both legal pages */
export default function LegalPageLayout({
  title,
  subtitle,
  lastUpdated,
  children,
}) {
  return (
    <div className="min-h-screen bg-transparent text-slate-800 dark:text-zinc-100 pt-28 md:pt-32 pb-16 transition-colors duration-300">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="space-y-3 mb-10">
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-indigo-600 dark:text-cyan-400">
            Legal
          </p>
          <h1 className="text-3xl md:text-4xl font-black italic tracking-tighter uppercase text-slate-900 dark:text-white">
            {title}
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-zinc-400 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {lastUpdated && (
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-zinc-500">
                Last updated: {lastUpdated}
              </span>
            )}
          </div>
        </header>

        {/* Sections */}
        <div className="rounded-3xl bg-white/60 dark:bg-zinc-900/40 backdrop-blur-xl border border-slate-200/60 dark:border-zinc-800/60 shadow-lg p-6 md:p-10 space-y-9">
          {children}
        </div>
      </article>
    </div>
  );
}
