import {
  formatSummaryQty,
  getDailyOutputTableSummary,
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

export function DailyOutputTableSummaryBand() {
  const summary = getDailyOutputTableSummary();

  return (
    <section className="flex flex-col gap-3 rounded-xl border border-[#e3e9ef] bg-[#fafcff] p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-2">
          <h2 className="text-[14px] font-semibold text-[#24232e]">Daily Output Summary</h2>
          <span className="text-[12px] text-[#838c94]">{summary.date}</span>
        </div>
        <span className="rounded bg-[#eeedff] px-2 py-0.5 text-[11px] font-medium text-[#5550ff]">
          per Table
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        <KpiCard
          label="Total GMT Qty"
          value={formatSummaryQty(summary.totalGmtQty)}
          hint="pcs · all tables"
          valueClassName="text-[#5550ff]"
        />
        <KpiCard
          label="Fabric Used (YD)"
          value={formatSummaryQty(summary.fabricUsedYd)}
          hint="Marker fabric consumption"
        />
        <KpiCard
          label="Avg Cut Time"
          value={`${summary.avgCutTimeMin} M`}
          hint="Minutes per job"
        />
        <KpiCard
          label="Active Tables"
          value={`${summary.activeTables}`}
          hint={`${summary.jobCount} jobs`}
        />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[12px] font-medium text-[#69727a]">GMT Qty by table</p>
          <p className="text-[12px] text-[#838c94]">
            Total {formatSummaryQty(summary.totalGmtQty)} pcs
          </p>
        </div>

        <div className="flex flex-col gap-2">
          {summary.tableBars.map((table) => (
            <div key={table.tableNo} className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12px] font-medium text-[#24232e]">
                  Table no. {table.tableNo}
                  <span className="ml-1.5 font-normal text-[#838c94]">
                    {table.jobCount} jobs
                  </span>
                </p>
                <p className="text-[12px] font-medium text-[#24232e]">
                  {formatSummaryQty(table.gmtQty)} pcs
                </p>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#ebf1f7]">
                <div
                  className="h-full rounded-full bg-[#5550ff] transition-[width]"
                  style={{ width: `${Math.min(100, Math.max(0, table.sharePct))}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
