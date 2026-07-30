import { ChevronIcon } from "../ChevronIcon";
import type { OutKanbanColumn } from "../../types/materialOut";
import { OutCard } from "./OutCard";

export function OutKanbanColumnView({ column }: { column: OutKanbanColumn }) {
  return (
    <section className="flex min-w-[280px] flex-1 flex-col gap-4">
      <header className="flex flex-col gap-2">
        <div className="h-[3px] w-full rounded-t-[1.5px]" style={{ backgroundColor: column.accent }} />
        <div className="flex flex-col gap-0.5 px-1">
          <div className="flex items-center gap-1.5">
            <span
              className="size-1.5 rounded-full"
              style={{ backgroundColor: column.accent }}
            />
            <h2 className="text-[13px] font-bold text-[#24232e]">{column.title}</h2>
            <span className="rounded-full bg-[#e3e9ef] px-1.5 py-px text-[11px] font-bold text-[#515961]">
              {column.count}
            </span>
          </div>
          <p className="text-[11px] text-[#838c94]">{column.subtitle}</p>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-3 overflow-y-auto pb-2">
        {column.cards.map((card) => (
          <OutCard key={card.id} card={card} />
        ))}
      </div>
    </section>
  );
}

export function OutFilterBar() {
  return (
    <div className="flex items-center justify-between">
      <button
        type="button"
        className="flex h-9 w-[240px] items-center gap-2 rounded-lg border border-[#dae0e6] bg-white py-2 pl-3 pr-2.5"
      >
        <span className="flex-1 truncate text-left text-[14px] font-medium text-[#24232e]">
          Requested by Shanghai
        </span>
        <ChevronIcon size={12} direction="down" />
      </button>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-md bg-[#5550ff] px-3 py-1.5 text-[14px] font-medium text-white"
        >
          Return
        </button>
        <div className="rounded-lg border border-[#e3e9ef] bg-white px-2.5 py-1.5">
          <p className="text-[13px] text-black">Date : 2026.07.18</p>
        </div>
      </div>
    </div>
  );
}

export function OutKanbanBoard({ columns }: { columns: OutKanbanColumn[] }) {
  return (
    <div className="flex flex-1 gap-6 overflow-x-auto pb-2">
      {columns.map((column) => (
        <OutKanbanColumnView key={column.id} column={column} />
      ))}
    </div>
  );
}
