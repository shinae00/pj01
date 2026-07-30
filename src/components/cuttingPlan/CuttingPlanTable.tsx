import { Fragment, type ReactNode } from "react";
import {
  cuttingPlanDays,
  cuttingPlanWeeklyData,
} from "../../data/cuttingPlanWeekly";
import type { CuttingPlanDay } from "../../types/cuttingPlan";

/** group 88 | attribute 104 | 6 day cols | total — Figma 83:145580 */
const GRID_COLS = "88px 104px repeat(6, minmax(120px, 1fr)) minmax(120px, 1fr)";

function formatQty(qty: number) {
  return qty.toLocaleString("en-US");
}

function OutsourcingBadge() {
  return (
    <span className="shrink-0 rounded bg-[#ebf1f7] px-1.5 py-0.5 text-[12px] font-medium leading-[1.4] text-[#69727a]">
      Outsourcing
    </span>
  );
}

interface AttrRow {
  key: string;
  attribute: string;
  cells: Record<CuttingPlanDay, ReactNode>;
  totalCell?: ReactNode;
  align?: "left" | "right";
}

function GroupBlock({
  groupLabel,
  rows,
  groupVariant = "total",
}: {
  groupLabel: string;
  rows: AttrRow[];
  groupVariant?: "total" | "figs";
}) {
  const groupCellClass =
    groupVariant === "total"
      ? "bg-[#f5f8fc] text-[14px] font-bold text-[#24232e]"
      : "bg-white text-[14px] font-medium text-[#24232e]";

  return (
    <div className="grid" style={{ gridTemplateColumns: GRID_COLS }}>
      <div
        className={`flex items-center border-r border-[#ebf1f7] px-3 py-2 ${groupCellClass}`}
        style={{ gridRow: `span ${rows.length}` }}
      >
        {groupLabel}
      </div>

      {rows.map((row) => (
        <Fragment key={row.key}>
          <div className="flex h-9 min-h-9 items-center border-r border-[#ebf1f7] bg-[#f5f8fc] px-3 py-2 text-[14px] font-bold text-[#24232e]">
            {row.attribute}
          </div>
          {cuttingPlanDays.map((day) => (
            <div
              key={`${row.key}-${day}`}
              className={`flex h-9 min-h-9 items-center gap-2 border-r border-[#ebf1f7] bg-white px-3 py-2 text-[14px] font-medium text-[#24232e] ${
                row.align === "right" ? "justify-end text-right" : ""
              }`}
            >
              {row.cells[day]}
            </div>
          ))}
          <div
            className={`flex h-9 min-h-9 items-center border-r border-[#ebf1f7] bg-white px-3 py-2 text-[14px] font-medium text-[#24232e] ${
              row.align === "right" ? "justify-end text-right" : ""
            }`}
          >
            {row.totalCell}
          </div>
        </Fragment>
      ))}
    </div>
  );
}

function GroupSeparator({ height = 4 }: { height?: 4 | 6 }) {
  return <div className="w-full bg-[#ebf1f7]" style={{ height }} />;
}

function buildTotalRows(): AttrRow[] {
  const { totalByDay } = cuttingPlanWeeklyData;

  const brandCells = {} as Record<CuttingPlanDay, ReactNode>;
  const styleNoCells = {} as Record<CuttingPlanDay, ReactNode>;
  const gmtQtyCells = {} as Record<CuttingPlanDay, ReactNode>;

  let gmtQtySum = 0;

  for (const day of cuttingPlanDays) {
    const row = totalByDay[day];
    brandCells[day] = row.brand;
    styleNoCells[day] = row.styleNo;
    gmtQtyCells[day] = formatQty(row.gmtQty);
    gmtQtySum += row.gmtQty;
  }

  return [
    {
      key: "total-brand",
      attribute: "Brand",
      cells: brandCells,
      align: "right",
    },
    {
      key: "total-style",
      attribute: "Style No.",
      cells: styleNoCells,
      align: "right",
    },
    {
      key: "total-gmt",
      attribute: "GMT Qty",
      cells: gmtQtyCells,
      totalCell: formatQty(gmtQtySum),
      align: "right",
    },
  ];
}

function buildFigsRows(
  groupId: string,
  days: (typeof cuttingPlanWeeklyData.figsGroups)[number]["days"],
): AttrRow[] {
  const styleNoCells = {} as Record<CuttingPlanDay, ReactNode>;
  const colorCells = {} as Record<CuttingPlanDay, ReactNode>;
  const sizeCells = {} as Record<CuttingPlanDay, ReactNode>;
  const gmtQtyCells = {} as Record<CuttingPlanDay, ReactNode>;
  const lineNoCells = {} as Record<CuttingPlanDay, ReactNode>;

  let gmtQtySum = 0;

  for (const day of cuttingPlanDays) {
    const cell = days[day];
    styleNoCells[day] = (
      <>
        <span className="min-w-0 flex-1 truncate">{cell.styleNo}</span>
        {cell.outsourcing && <OutsourcingBadge />}
      </>
    );
    colorCells[day] = cell.color;
    sizeCells[day] = cell.size;
    gmtQtyCells[day] = formatQty(cell.gmtQty);
    lineNoCells[day] = cell.lineNo;
    gmtQtySum += cell.gmtQty;
  }

  return [
    { key: `${groupId}-style`, attribute: "Style No.", cells: styleNoCells },
    { key: `${groupId}-color`, attribute: "Color", cells: colorCells },
    { key: `${groupId}-size`, attribute: "Size", cells: sizeCells },
    {
      key: `${groupId}-gmt`,
      attribute: "GMT Qty",
      cells: gmtQtyCells,
      totalCell: formatQty(gmtQtySum),
      align: "right",
    },
    { key: `${groupId}-line`, attribute: "LINE No.", cells: lineNoCells },
  ];
}

export function CuttingPlanTable() {
  const totalRows = buildTotalRows();

  return (
    <div className="w-full overflow-x-auto rounded-lg border border-[#e3e9ef]">
      <div className="min-w-[1200px]">
        <div className="grid bg-[#f5f8fc]" style={{ gridTemplateColumns: GRID_COLS }}>
          <div className="h-7 min-h-7 border-r border-[#e3e9ef]" />
          <div className="h-7 min-h-7 border-r border-[#e3e9ef]" />
          {cuttingPlanDays.map((day) => (
            <div
              key={day}
              className="flex h-7 min-h-7 items-center justify-center border-r border-[#e3e9ef] px-4"
            >
              <span
                className={`w-full text-center text-[14px] font-medium ${
                  day === "Sat" ? "text-[#5550ff]" : "text-[#24232e]"
                }`}
              >
                {day}
              </span>
            </div>
          ))}
          <div className="flex h-7 min-h-7 items-center justify-center border-r border-[#e3e9ef] px-4">
            <span className="w-full text-center text-[14px] font-medium text-[#24232e]">Total</span>
          </div>
        </div>

        <GroupBlock groupLabel="Total" rows={totalRows} groupVariant="total" />
        <GroupSeparator height={6} />

        {cuttingPlanWeeklyData.figsGroups.map((group, index) => (
          <Fragment key={group.id}>
            {index > 0 && <GroupSeparator height={4} />}
            <GroupBlock
              groupLabel="FIGS"
              rows={buildFigsRows(group.id, group.days)}
              groupVariant="figs"
            />
          </Fragment>
        ))}
      </div>
    </div>
  );
}
