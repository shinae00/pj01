import { useState } from "react";
import { outsourcingHistoryRows } from "../../data/outsourcingHistory";
import {
  OUTSOURCING_HISTORY_GRID_COLS,
  outsourcingHistoryColumnsByVariant,
  type OutsourcingHistoryRow,
  type OutsourcingHistoryVariant,
} from "../../types/outsourcingHistory";

function cellClass(align: "left" | "center" | "right") {
  const alignClass =
    align === "center" ? "justify-center text-center" : align === "right" ? "justify-end text-right" : "";
  return `flex h-9 min-h-9 min-w-0 items-center border-r border-[#ebf1f7] px-3 py-2 bg-white ${alignClass}`;
}

function headerCellClass(align: "left" | "center" | "right") {
  const alignClass =
    align === "center" ? "justify-center" : align === "right" ? "justify-end text-right" : "";
  return `flex h-9 min-h-9 min-w-0 items-center border-r border-[#ebf1f7] px-3 py-2 bg-[#f5f8fc] ${alignClass}`;
}

function formatQty(value: number) {
  return value.toLocaleString("en-US");
}

function HistoryRow({ row }: { row: OutsourcingHistoryRow }) {
  return (
    <div className="grid w-full" style={{ gridTemplateColumns: OUTSOURCING_HISTORY_GRID_COLS }}>
      <div className={cellClass("left")}>
        <span className="truncate text-[14px] font-medium text-[#24232e]">{row.task}</span>
      </div>
      <div className={cellClass("left")}>
        <span className="truncate text-[14px] font-medium text-[#24232e]">{row.type}</span>
      </div>
      <div className={cellClass("left")}>
        <span className="truncate text-[14px] font-medium text-[#24232e]">{row.supplier}</span>
      </div>
      <div className={cellClass("left")}>
        <span className="truncate text-[14px] font-medium text-[#24232e]">{row.dateTime}</span>
      </div>
      <div className={cellClass("left")}>
        <span className="truncate text-[14px] font-medium text-[#24232e]">{row.fabricSupplier}</span>
      </div>
      <div className={cellClass("left")}>
        <span className="truncate text-[14px] font-medium text-[#24232e]">{row.supplierItemNo}</span>
      </div>
      <div className={cellClass("left")}>
        <span className="truncate text-[14px] font-medium text-[#24232e]">{row.fabricColor}</span>
      </div>
      <div className={cellClass("right")}>
        <span className="text-[14px] font-medium text-[#24232e]">{formatQty(row.rollQty)}</span>
      </div>
      <div className={cellClass("right")}>
        <span className="text-[14px] font-medium text-[#24232e]">{formatQty(row.fabricQty)}</span>
      </div>
      <div className={cellClass("right")}>
        <button type="button" className="text-[14px] font-medium text-[#24232e]">
          [view]
        </button>
      </div>
      <div className={cellClass("left")}>
        <span className="truncate text-[14px] font-medium text-[#24232e]">{row.brand}</span>
      </div>
      <div className={cellClass("left")}>
        <span className="truncate text-[14px] font-medium text-[#24232e]">{row.linkedStyleNo}</span>
      </div>
    </div>
  );
}

function Pagination({ currentPage, totalPages }: { currentPage: number; totalPages: number }) {
  return (
    <div className="flex h-9 overflow-hidden rounded-lg border border-[#e3e9ef]">
      <button
        type="button"
        disabled
        className="flex size-9 items-center justify-center bg-white text-[#c2cad1]"
        aria-label="First page"
      >
        «
      </button>
      <div className="h-9 w-px bg-[#e3e9ef]" />
      <button
        type="button"
        disabled
        className="flex size-9 items-center justify-center bg-white text-[#c2cad1]"
        aria-label="Previous page"
      >
        ‹
      </button>
      {[...Array(totalPages)].map((_, i) => {
        const page = i + 1;
        const isSelected = page === currentPage;
        return (
          <div key={page} className="flex">
            <div className="h-9 w-px bg-[#e3e9ef]" />
            <button
              type="button"
              className={`flex size-9 items-center justify-center text-[14px] ${
                isSelected ? "bg-[#3a4148] font-medium text-white" : "bg-white text-[#3a4148]"
              }`}
            >
              {page}
            </button>
          </div>
        );
      })}
      <div className="h-9 w-px bg-[#e3e9ef]" />
      <button
        type="button"
        className="flex size-9 items-center justify-center bg-white text-[#3a4148]"
        aria-label="Next page"
      >
        ›
      </button>
      <div className="h-9 w-px bg-[#e3e9ef]" />
      <button
        type="button"
        className="flex size-9 items-center justify-center bg-white text-[#3a4148]"
        aria-label="Last page"
      >
        »
      </button>
    </div>
  );
}

export function OutsourcingHistoryTable({
  variant = "warehouse",
}: {
  variant?: OutsourcingHistoryVariant;
}) {
  const [currentPage] = useState(1);
  const columns = outsourcingHistoryColumnsByVariant[variant];

  return (
    <div className="flex flex-col gap-4">
      <div className="w-full overflow-x-auto rounded-lg border border-[#e3e9ef]">
        <div className="w-full min-w-[960px]">
          <div className="grid w-full" style={{ gridTemplateColumns: OUTSOURCING_HISTORY_GRID_COLS }}>
            {columns.map((col) => (
              <div key={col.key} className={headerCellClass(col.align)}>
                <span className="truncate text-[14px] font-bold text-[#24232e]">{col.label}</span>
              </div>
            ))}
          </div>
          {outsourcingHistoryRows.map((row) => (
            <HistoryRow key={row.id} row={row} />
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <Pagination currentPage={currentPage} totalPages={5} />
      </div>
    </div>
  );
}
