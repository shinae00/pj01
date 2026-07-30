import { TABLE_ALLOCATION_COLUMNS, tableAllocationGroups } from "../../data/tableAllocation";
import type { TableAllocationCell } from "../../types/tableAllocation";

function AllocationCell({
  cell,
  onAddClick,
}: {
  cell: TableAllocationCell;
  onAddClick: () => void;
}) {
  if (cell.type === "empty") {
    return <div className="min-h-9 border-r border-[#ebf1f7] bg-white px-3 py-2" />;
  }

  if (cell.type === "add") {
    return (
      <div className="flex min-h-9 items-center justify-end border-r border-[#ebf1f7] bg-white px-3 py-2">
        <button
          type="button"
          onClick={onAddClick}
          className="rounded bg-[#ebf1f7] px-1.5 py-0.5 text-[12px] font-medium text-[#69727a]"
        >
          + Add
        </button>
      </div>
    );
  }

  if (cell.type === "style") {
    return (
      <div className="flex min-h-9 items-center gap-2 border-r border-[#ebf1f7] bg-white px-3 py-2">
        <span className="min-w-0 flex-1 truncate text-[14px] font-medium text-[#24232e]">
          {cell.text}
        </span>
        {cell.editable && (
          <span className="shrink-0 rounded bg-[#ebf1f7] px-1.5 py-0.5 text-[12px] font-medium text-[#69727a]">
            Edit
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="flex min-h-9 items-center border-r border-[#ebf1f7] bg-white px-3 py-2">
      <span className="truncate text-[14px] font-medium text-[#24232e]">{cell.text}</span>
    </div>
  );
}

interface TableAllocationGridProps {
  onAddClick: () => void;
}

export function TableAllocationGrid({ onAddClick }: TableAllocationGridProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-[#e3e9ef]">
      <div
        className="grid border-b border-[#ebf1f7]"
        style={{ gridTemplateColumns: "100px repeat(6, minmax(0, 1fr))" }}
      >
        <div className="flex min-h-[51px] items-center border-r border-[#ebf1f7] bg-[#f5f8fc] px-3 py-2">
          <span className="text-[14px] font-bold text-[#24232e]">Table / SEQ</span>
        </div>
        {TABLE_ALLOCATION_COLUMNS.map((col) => (
          <div
            key={col}
            className="flex min-h-[51px] items-center border-r border-[#ebf1f7] bg-[#f5f8fc] px-3 py-2 last:border-r-0"
          >
            <span className="text-[14px] font-bold text-[#24232e]">{col}</span>
          </div>
        ))}
      </div>

      <div className="h-1.5 bg-[#f5f8fc]" />

      {tableAllocationGroups.map((group, groupIndex) => (
        <div key={group.seq}>
          <div
            className="grid"
            style={{ gridTemplateColumns: "100px repeat(6, minmax(0, 1fr))" }}
          >
            <div className="row-span-3 flex items-start border-r border-[#ebf1f7] bg-white px-3 py-2">
              <span className="text-[14px] font-medium text-[#24232e]">{group.seq}</span>
            </div>
            {group.rows.map((row, rowIndex) =>
              row.map((cell, colIndex) => (
                <AllocationCell
                  key={`${group.seq}-${rowIndex}-${colIndex}`}
                  cell={cell}
                  onAddClick={onAddClick}
                />
              )),
            )}
          </div>
          {groupIndex < tableAllocationGroups.length - 1 && <div className="h-1 bg-[#f5f8fc]" />}
        </div>
      ))}
    </div>
  );
}
