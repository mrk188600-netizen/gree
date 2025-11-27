import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * Vertical navigation that collapses into a pill row on small screens.
 */
export default function Sidebar({
  items = [],
  title = "Command Center",
  className,
}) {
  if (!items.length) return null;

  return (
    <aside
      className={cn(
        "w-full max-w-full rounded-3xl border border-slate-200/70 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70 lg:w-64",
        className,
      )}
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
        {title}
      </p>
      <nav className="flex flex-wrap gap-2 lg:flex-col">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex flex-1 items-center justify-between rounded-2xl border border-transparent bg-slate-50 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-emerald-200 hover:bg-white hover:text-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200 dark:bg-slate-800/70 dark:text-slate-300"
          >
            <span>{item.label}</span>
            {item.count && (
              <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-500 group-hover:bg-emerald-50 group-hover:text-emerald-600">
                {item.count}
              </span>
            )}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

