import { ChevronIcon } from "./ChevronIcon";
import { ShipmentCard } from "./ShipmentCard";
import type { KanbanColumnData } from "../types/shipment";

export function KanbanColumn({ column }: { column: KanbanColumnData }) {
  return (
    <section className="flex min-w-[262px] flex-1 flex-col gap-3">
      <header className="flex flex-col gap-2 pb-3">
        <div
          className="h-[3px] w-full rounded-t-[1.5px]"
          style={{ backgroundColor: column.accent }}
        />
        <div className="flex flex-col gap-1 pt-1">
          <div className="flex items-center gap-2">
            <h2 className="text-[14px] font-bold text-[#1e2229]">{column.title}</h2>
            <span className="text-[12px] font-medium text-[#8f9aa5]">{column.count}</span>
          </div>
          <p className="text-[11px] text-[#8f9aa5]">{column.subtitle}</p>
        </div>
      </header>

      <div className="flex flex-col gap-3">
        {column.cards.map((card) => (
          <ShipmentCard key={card.id} card={card} />
        ))}
      </div>
    </section>
  );
}

export function KanbanBoard({ columns }: { columns: KanbanColumnData[] }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {columns.map((column) => (
        <KanbanColumn key={column.id} column={column} />
      ))}
    </div>
  );
}

export function FilterBar() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-start gap-3">
        <SelectField label="Port of Loading Shanghai" width="w-[240px]" />
        <SelectField label={"Document No.  Container"} width="w-[211px]" />
        <SelectField label="Select" width="w-[120px]" muted />
      </div>
      <div className="rounded-lg border border-[#e3e9ef] bg-white px-2.5 py-1.5">
        <p className="text-[13px] text-black">ETA : 2026.07.13~2026.07.18</p>
      </div>
    </div>
  );
}

function SelectField({
  label,
  width,
  muted = false,
}: {
  label: string;
  width: string;
  muted?: boolean;
}) {
  return (
    <button
      type="button"
      className={`flex h-9 max-h-9 items-center gap-2 rounded-lg border border-[#dae0e6] bg-white py-2 pl-3 pr-2.5 ${width}`}
    >
      <span
        className={`min-w-[52px] flex-1 truncate text-left text-[14px] font-medium ${
          muted ? "text-[#838c94]" : "text-[#24232e]"
        }`}
      >
        {label}
      </span>
      <ChevronIcon size={12} direction="down" />
    </button>
  );
}
