import { dailyOutputPerItemRows } from "../../data/dailyOutput";
import type { DailyOutputPartMetrics, DailyOutputPerItemRow } from "../../types/dailyOutput";

const thBase =
  "border-r border-[#ebf1f7] bg-[#f5f8fc] px-3 py-2 text-left text-[14px] font-bold text-[#24232e] align-middle";
const thGroup = `${thBase} bg-[#ebf1f7] text-center`;
const tdBase =
  "border-r border-b border-[#ebf1f7] bg-white px-3 py-2 text-[14px] font-medium text-[#24232e] align-middle";
const tdSubtotal =
  "border-r border-b border-[#ebf1f7] bg-[#f5f8fc] px-3 py-2 text-[14px] font-medium text-[#24232e] align-middle";
const tdTotal =
  "border-r border-b border-[#ebf1f7] bg-[#ebf1f7] px-3 py-2 text-[14px] font-medium text-[#24232e] align-middle";

function PartCells({
  part,
  variant = "data",
}: {
  part: DailyOutputPartMetrics;
  variant?: "data" | "subtotal" | "total";
}) {
  const cls =
    variant === "subtotal"
      ? `${tdSubtotal} text-center`
      : variant === "total"
        ? `${tdTotal} text-center`
        : `${tdBase} text-center`;
  return (
    <>
      <td className={cls}>{part.today}</td>
      <td className={cls}>{part.ttlCum}</td>
      <td className={`${cls} border-r-2 border-r-[#e3e9ef]`}>{part.bCed}</td>
    </>
  );
}

function SummaryCells({
  row,
  variant,
}: {
  row: DailyOutputPerItemRow;
  variant: "subtotal" | "total";
}) {
  const td = variant === "subtotal" ? tdSubtotal : tdTotal;
  const sepBg = variant === "subtotal" ? "bg-[#f5f8fc]" : "bg-[#ebf1f7]";

  return (
    <>
      <td className={td} />
      <td className={td} />
      <td className={td} />
      <td className={td} />
      <td className={td} />
      <td className={`${td} text-right`}>
        <span className="text-[15px] font-semibold">
          {variant === "subtotal" ? "Sub. TTL" : "Total"}
        </span>
      </td>
      <td className={`${td} border-r-2 border-r-[#e3e9ef]`}>{row.orderQty}</td>
      <td className={`border-b border-[#ebf1f7] ${sepBg} p-0`} />
      {row.body && row.lining && row.hood && row.pocketing && (
        <>
          <PartCells part={row.body} variant={variant} />
          <PartCells part={row.lining} variant={variant} />
          <PartCells part={row.hood} variant={variant} />
          <PartCells part={row.pocketing} variant={variant} />
        </>
      )}
      <td className={`border-b border-[#ebf1f7] ${sepBg} p-0`} />
      <td className={`${td} text-center`}>{row.lineNo}</td>
      <td className={`${td} text-center`}>{row.sewingToday}</td>
      <td className={`${td} text-center`}>{row.sewingTtlCum}</td>
      <td className={`${td} text-center`}>{row.sewingReturn}</td>
      <td
        className={`${td} border-r-0 text-center ${
          row.sewingBCedDanger ? "text-[#f65959]" : ""
        }`}
      >
        {row.sewingBCed}
      </td>
    </>
  );
}

function DataRow({ row }: { row: DailyOutputPerItemRow }) {
  const showGmt = row.showGmtInfo ?? false;

  return (
    <tr>
      <td className={tdBase}>{showGmt ? row.season : ""}</td>
      <td className={tdBase}>{showGmt ? row.brand : ""}</td>
      <td className={tdBase}>{showGmt ? row.style : ""}</td>
      <td className={tdBase}>{showGmt ? row.sopo : ""}</td>
      <td className={tdBase}>{showGmt ? row.color : ""}</td>
      <td className={tdBase}>{row.size}</td>
      <td className={`${tdBase} border-r-2 border-r-[#e3e9ef]`}>{row.orderQty}</td>
      <td className="border-b border-[#ebf1f7] bg-white p-0" />
      {row.body && row.lining && row.hood && row.pocketing && (
        <>
          <PartCells part={row.body} />
          <PartCells part={row.lining} />
          <PartCells part={row.hood} />
          <PartCells part={row.pocketing} />
        </>
      )}
      <td className="border-b border-[#ebf1f7] bg-white p-0" />
      <td className={`${tdBase} text-center`}>{row.lineNo}</td>
      <td className={`${tdBase} text-center`}>{row.sewingToday}</td>
      <td className={`${tdBase} text-center`}>{row.sewingTtlCum}</td>
      <td className={`${tdBase} text-center`}>{row.sewingReturn}</td>
      <td
        className={`${tdBase} border-r-0 text-center ${
          row.sewingBCedDanger ? "text-[#f65959]" : ""
        }`}
      >
        {row.sewingBCed}
      </td>
    </tr>
  );
}

function SubtotalRow({ row }: { row: DailyOutputPerItemRow }) {
  return (
    <tr>
      <SummaryCells row={row} variant="subtotal" />
    </tr>
  );
}

function TotalRow({ row }: { row: DailyOutputPerItemRow }) {
  return (
    <tr>
      <SummaryCells row={row} variant="total" />
    </tr>
  );
}

export function DailyOutputPerItemTable() {
  return (
    <div className="overflow-x-auto rounded-lg border border-[#e3e9ef]">
      <table className="min-w-[2345px] w-full table-fixed border-collapse">
        <colgroup>
          <col style={{ width: 76 }} />
          <col style={{ width: 96 }} />
          <col style={{ width: 114 }} />
          <col style={{ width: 101 }} />
          <col style={{ width: 87 }} />
          <col style={{ width: 88 }} />
          <col style={{ width: 88 }} />
          <col style={{ width: 8 }} />
          {Array.from({ length: 12 }).map((_, i) => (
            <col key={i} style={{ width: 104 }} />
          ))}
          <col style={{ width: 8 }} />
          <col style={{ width: 76 }} />
          <col style={{ width: 96 }} />
          <col style={{ width: 97 }} />
          <col style={{ width: 87 }} />
          <col style={{ width: 87 }} />
        </colgroup>

        <thead>
          <tr>
            <th colSpan={7} className={thGroup}>
              GMT Information
            </th>
            <th className="border-r border-[#ebf1f7] bg-[#f5f8fc] p-0" />
            <th colSpan={12} className={thGroup}>
              Daily Cutting Output
            </th>
            <th className="border-r border-[#ebf1f7] bg-[#f5f8fc] p-0" />
            <th colSpan={5} className={thGroup}>
              Cutting Out to Sewing
            </th>
          </tr>

          <tr>
            <th colSpan={7} className="border-r border-b border-[#ebf1f7] bg-[#f5f8fc] p-0" />
            <th className="border-r border-[#ebf1f7] bg-[#f5f8fc] p-0" />
            {(["Body", "Lining", "Hood", "Pocketing"] as const).map((part) => (
              <th key={part} colSpan={3} className={`${thGroup} border-b border-[#ebf1f7]`}>
                {part}
              </th>
            ))}
            <th className="border-r border-[#ebf1f7] bg-[#f5f8fc] p-0" />
            <th colSpan={5} className="border-r border-b border-[#ebf1f7] bg-[#f5f8fc] p-0" />
          </tr>

          <tr>
            {["Season", "Brand", "Style", "SOPO", "Color", "Size", "Order Qty"].map((col) => (
              <th key={col} className={`${thBase} border-b border-[#ebf1f7]`}>
                {col}
              </th>
            ))}
            <th className="border-r border-b border-[#ebf1f7] bg-[#f5f8fc] p-0" />

            {(["Body", "Lining", "Hood", "Pocketing"] as const).flatMap((part) =>
              ["Today", "TTL (CUM)", "B'CED"].map((sub, idx) => (
                <th
                  key={`${part}-${sub}`}
                  className={`${thBase} border-b border-[#ebf1f7] text-center ${
                    idx === 2 ? "border-r-2 border-r-[#e3e9ef]" : ""
                  }`}
                >
                  {sub}
                </th>
              )),
            )}

            <th className="border-r border-b border-[#ebf1f7] bg-[#f5f8fc] p-0" />

            {["Line#", "Today", "TTL(Cum)", "Return", "B'CED"].map((col) => (
              <th key={col} className={`${thBase} border-b border-[#ebf1f7] text-center last:border-r-0`}>
                {col}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {dailyOutputPerItemRows.map((row) =>
            row.kind === "total" ? (
              <TotalRow key={row.id} row={row} />
            ) : row.kind === "subtotal" ? (
              <SubtotalRow key={row.id} row={row} />
            ) : (
              <DataRow key={row.id} row={row} />
            ),
          )}
        </tbody>
      </table>
    </div>
  );
}
