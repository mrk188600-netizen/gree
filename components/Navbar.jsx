import Button from "@/components/Button";
import StatusBadge from "@/components/StatusBadge";

/**
 * Responsive top navigation bar with branding and quick actions.
 */
export default function Navbar({
  title,
  subtitle,
  actions,
  status = "operational",
}) {
  return (
    <header className="sticky top-0 z-20 w-full bg-black/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-emerald-500">
            GreenChain
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
              {title}
            </h1>
            <StatusBadge status={status} />
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-300">
            {subtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {actions ? (
            actions
          ) : (
            <>
              <Button size="sm" variant="ghost">
                View Insights
              </Button>
              <Button size="sm">New Donation</Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

