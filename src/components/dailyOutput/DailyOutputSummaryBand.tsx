import {
  formatSummaryGap,
  formatSummaryQty,
  getDailyOutputItemSummary,
} from "../../data/dailyOutputSummary";

function KpiCard({
  label,
  value,
  hint,
  valueClassName = "text-[#24232e]",
}: {
  label: string;
  value: string;
  hint?: string;
  valueClassName?: string;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1 rounded-lg border border-[#e3e9ef] bg-white px-4 py-3">
      <p className="truncate text-[12px] font-medium leading-[1.4] text-[#838c94]">{label}</p>
      <p className={`truncate text-[22px] font-semibold leading-none tracking-tight ${valueClassName}`}>
        {value}
      </p>
      {hint && (
        <p className="truncate text-[11px] leading-[1.4] text-[#838c94]">{hint}</p>
      )}
    </div>
  );
}

export function DailyOutputSummaryBand() {
  const summary = getDailyOutputItemSummary();
  const sewingGapTone =
    summary.sewingGap < 0
      ? "text-[#f65959]"
      : summary.sewingGap > 0
        ? "text-[#5550ff]"
        : "text-[#24232e]";

  return (
    <section className="flex flex-col gap-3 rounded-xl border border-[#e3e9ef] bg-[#fafcff] p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-2">
          <h2 className="text-[14px] font-semibold text-[#24232e]">Daily Output Summary</h2>
          <span className="text-[12px] text-[#838c94]">{summary.date}</span>
        </div>
        <span className="rounded bg-[#eeedff] px-2 py-0.5 text-[11px] font-medium text-[#5550ff]">
          per Item
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        <KpiCard
          label="Today Cut (pcs)"
          value={formatSummaryQty(summary.todayCut)}
          hint="Body + Lining + Hood + Pocketing"
        />
        <KpiCard
          label="Cum vs Order"
          value={`${summary.progressPct}%`}
          hint={`${formatSummaryQty(summary.ttlCum)} / ${formatSummaryQty(summary.orderQty)} Body`}
          valueClassName="text-[#5550ff]"
        />
        <KpiCard
          label="B'ced Remain"
          value={formatSummaryQty(summary.bCedRemain)}
          hint="All parts balance"
          valueClassName={summary.bCedRemain > 0 ? "text-[#e08a2c]" : "text-[#24232e]"}
        />
        <KpiCard
          label="Sewing − Cut Today"
          value={formatSummaryGap(summary.sewingGap)}
          hint="Negative = sewing behind cut"
          valueClassName={sewingGapTone}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[12px] font-medium text-[#69727a]">
            Overall cut progress (Body TTL Cum / Order)
          </p>
          <p className="text-[12px] text-[#838c94]">
            {formatSummaryQty(summary.ttlCum)} / {formatSummaryQty(summary.orderQty)}
          </p>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#ebf1f7]">
          <div
            className="h-full rounded-full bg-[#5550ff] transition-[width]"
            style={{ width: `${Math.min(100, Math.max(0, summary.progressPct))}%` }}
          />
        </div>
      </div>
    </section>
  );
}
