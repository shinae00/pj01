import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { styleRatioPlanRows } from "../../data/styleRatioPlan";
import { styleRatioPlanColumns } from "../../types/styleRatioPlan";
import type { StyleRatioPlanRow } from "../../types/styleRatioPlan";

const GRID_COLS = `40px ${styleRatioPlanColumns.map((col) => col.width).join(" ")}`;

function Checkbox({ checked = false }: { checked?: boolean }) {
  return (
    <div
      className={`flex size-4 shrink-0 items-center justify-center rounded border ${
        checked ? "border-[#5550ff] bg-[#dddcff]" : "border-[#838c94] bg-white"
      }`}
    >
      {checked && (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
          <path
            d="M2 5L4.5 7.5L8 3"
            stroke="#5550FF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}

function TableRow({ row, onClick }: { row: StyleRatioPlanRow; onClick: () => void }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className="grid cursor-pointer border-b border-[#ebf1f7] hover:bg-[#fafcff]"
      style={{ gridTemplateColumns: GRID_COLS }}
    >
      <div
        className="flex h-9 min-h-9 items-center justify-center border-r border-[#ebf1f7] px-3 py-2"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <Checkbox />
      </div>
      {styleRatioPlanColumns.map((col) => (
        <div
          key={col.key}
          className="flex h-9 min-h-9 items-center border-r border-[#ebf1f7] px-3 py-2"
        >
          <span className="truncate text-[14px] font-medium text-[#24232e]">
            {row[col.key] || ""}
          </span>
        </div>
      ))}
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

export function StyleRatioPlanTable() {
  const navigate = useNavigate();
  const [currentPage] = useState(1);

  return (
    <div className="flex flex-col gap-4">
      <div className="w-full overflow-x-auto rounded-lg border border-[#e3e9ef]">
        <div className="min-w-[1100px]">
          <div className="grid bg-[#f5f8fc]" style={{ gridTemplateColumns: GRID_COLS }}>
            <div className="flex h-9 min-h-9 items-center justify-center border-r border-[#ebf1f7] px-3 py-2.5">
              <Checkbox />
            </div>
            {styleRatioPlanColumns.map((col) => (
              <div
                key={col.key}
                className="flex h-9 min-h-9 items-center border-r border-[#ebf1f7] px-3 py-2"
              >
                <span className="truncate text-[14px] font-bold text-[#24232e]">{col.label}</span>
              </div>
            ))}
          </div>

          {styleRatioPlanRows.map((row) => (
            <TableRow
              key={row.id}
              row={row}
              onClick={() => navigate(`/cutting-plan/ratio/${row.id}`)}
            />
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <Pagination currentPage={currentPage} totalPages={5} />
      </div>
    </div>
  );
}
