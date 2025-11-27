import Button from "@/components/Button";
import SkeletonList from "@/components/SkeletonList";
import StatusBadge from "@/components/StatusBadge";
import { donations } from "@/mock/donations";

const kpis = [
  { label: "Total Donations (week)", value: "182", delta: "+18%" },
  { label: "Meals Rescued", value: "22,410", delta: "+9%" },
  { label: "Avg. Pickup SLA", value: "78 min", delta: "-6 min" },
];

export default function DashboardPage() {
  const latestDonations = donations.slice(0, 3);
  const hasLatest = latestDonations.length > 0;

  return (
    <div className="space-y-8">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {kpis.map((kpi) => (
          <article
            key={kpi.label}
            className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              {kpi.label}
            </p>
            <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">
              {kpi.value}
            </p>
            <p className="text-sm text-emerald-600">{kpi.delta}</p>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Latest donations
            </h2>
            <p className="text-sm text-slate-500">
              Track recent transfers awaiting pickup confirmation.
            </p>
          </div>
          <Button href="/donations" as="a" variant="ghost">
            View all
          </Button>
        </div>
        <div
          className="mt-6 space-y-3"
          aria-busy={!hasLatest}
          aria-live="polite"
        >
          {hasLatest ? (
            latestDonations.map((donation) => (
              <div
                key={donation.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 px-4 py-3 text-sm dark:border-slate-800/60"
              >
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {donation.donor}
                  </p>
                  <p className="text-slate-500">
                    {donation.category} • {donation.quantityLbs} lbs
                  </p>
                </div>
                <StatusBadge
                  status={
                    donation.status === "claimed"
                      ? "delayed"
                      : donation.status === "in_transit"
                        ? "operational"
                        : "operational"
                  }
                />
              </div>
            ))
          ) : (
            <SkeletonList count={3} />
          )}
        </div>
      </section>
    </div>
  );
}

