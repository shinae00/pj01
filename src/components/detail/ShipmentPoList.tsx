import { useState } from "react";
import type { PoListGroup, ShipmentPoListData } from "../../types/shipmentDetail";

/** Figma 158:72565 column widths */
const GRID_COLS = "128px 172px 144px minmax(160px, 1fr) 89px 177px 166px 166px";

function formatQty(n: number) {
  return n.toLocaleString("en-US");
}

function cellBase(className = "") {
  return `flex h-9 items-center border-r border-[#ebf1f7] px-3 py-2 last:border-r-0 ${className}`;
}

function PoGroupRows({
  group,
  parsed,
  selectedRowId,
  onRowSelect,
}: {
  group: PoListGroup;
  parsed: boolean;
  selectedRowId: string | null;
  onRowSelect: (id: string) => void;
}) {
  return (
    <>
      {group.rows.map((row, index) => {
        const selected = selectedRowId === row.id;
        const rowBg = selected ? "bg-[#f6f6ff]" : "bg-white";

        return (
          <div
            key={row.id}
            role="row"
            tabIndex={0}
            onClick={() => onRowSelect(row.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") onRowSelect(row.id);
            }}
            className={`grid cursor-pointer ${
              selected
                ? "rounded border-[1.5px] border-[#5550ff]"
                : "border-b border-[#ebf1f7] last:border-b-0"
            }`}
            style={{ gridTemplateColumns: GRID_COLS }}
          >
            <div className={cellBase(rowBg)}>
              {index === 0 && (
                <span className="truncate text-[14px] font-medium text-[#24232e]">{row.supplier}</span>
              )}
            </div>
            <div className={cellBase(rowBg)}>
              {row.supplierItemNo && (
                <span className="truncate text-[14px] font-medium text-[#24232e]">{row.supplierItemNo}</span>
              )}
            </div>
            <div className={cellBase(rowBg)}>
              {row.fabricColor && (
                <span className="truncate text-[14px] font-medium text-[#24232e]">{row.fabricColor}</span>
              )}
            </div>
            <div className={cellBase(rowBg)}>
              <span className="truncate text-[14px] font-medium text-[#24232e]">{row.mpoNo}</span>
            </div>
            <div className={`${cellBase(`justify-center ${rowBg}`)}`}>
              {(row.showConnect || row.connected) && (
                <span
                  className={`rounded px-1.5 py-0.5 text-[13px] font-medium ${
                    parsed && row.connected
                      ? selected
                        ? "border border-[#5550ff] bg-[#eeedff] text-[#5550ff]"
                        : "text-[#5550ff]"
                      : "bg-[#ebf1f7] text-[#69727a]"
                  }`}
                >
                  {parsed && row.connected ? "Connected" : "Connect"}
                </span>
              )}
            </div>
            <div className={cellBase(rowBg)}>
              <span className="truncate text-[14px] font-medium text-[#24232e]">{row.styleNo}</span>
            </div>
            <div className={`${cellBase(`justify-end ${rowBg}`)}`}>
              <span className="text-[14px] font-medium text-[#24232e]">{formatQty(row.shippedQty)}</span>
            </div>
            <div
              className={`${cellBase(`justify-end ${selected ? rowBg : "bg-[#fffbe5]"}`)}`}
            >
              {parsed && row.inFtyQty != null && (
                <span className="text-[14px] font-medium text-[#24232e]">{formatQty(row.inFtyQty)}</span>
              )}
            </div>
          </div>
        );
      })}

      <div className="grid" style={{ gridTemplateColumns: GRID_COLS }}>
        <div
          className={`${cellBase("justify-end border-t border-[#e3e9ef] bg-[#f5f8fc]")}`}
          style={{ gridColumn: "1 / 7" }}
        >
          <span className="text-[14px] font-bold text-[#24232e]">Sub.TTL</span>
        </div>
        <div
          className={`${cellBase("justify-end border-t border-[#e3e9ef] bg-[#f5f8fc]")}`}
          style={{ gridColumn: "7" }}
        >
          <span className="text-[14px] font-bold text-[#24232e]">{formatQty(group.subtotal)}</span>
        </div>
        <div
          className={`${cellBase("border-t border-[#e3e9ef] bg-[#fff7cc]")}`}
          style={{ gridColumn: "8" }}
        />
      </div>
    </>
  );
}

interface ShipmentPoListProps {
  data: ShipmentPoListData;
  parsed?: boolean;
  onParsingClick?: () => void;
}

export function ShipmentPoList({ data, parsed = false, onParsingClick }: ShipmentPoListProps) {
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);

  return (
    <section className="min-w-0 flex-1">
      <h2 className="border-b border-[#e3e9ef] pb-2.5 text-[16px] font-bold text-[#24232e]">
        Shipment PO List
      </h2>

      <button
        type="button"
        onClick={onParsingClick}
        className="mt-4 rounded-md bg-[#5550ff] px-3 py-1.5 text-[14px] font-medium text-white"
      >
        Parshing
      </button>

      <div className="mt-4 overflow-x-auto rounded-lg border border-[#e3e9ef]">
        <div className="min-w-[1100px]">
          <div className="grid" style={{ gridTemplateColumns: GRID_COLS }}>
            <div className={`${cellBase("bg-[#f5f8fc]")}`}>
              <span className="truncate text-[14px] font-bold text-[#24232e]">Supplier</span>
            </div>
            <div className={`${cellBase("bg-[#f5f8fc]")}`}>
              <span className="truncate text-[14px] font-bold text-[#24232e]">Supplier Item #</span>
            </div>
            <div className={`${cellBase("bg-[#f5f8fc]")}`}>
              <span className="truncate text-[14px] font-bold text-[#24232e]">Fabric Color</span>
            </div>
            <div className={`${cellBase("bg-[#f5f8fc]")}`}>
              <span className="truncate text-[14px] font-bold text-[#24232e]">MPO No.</span>
            </div>
            <div className={`${cellBase("bg-[#f5f8fc]")}`} style={{ gridColumn: "5 / 7" }}>
              <span className="truncate text-[14px] font-bold text-[#24232e]">Style No.</span>
            </div>
            <div className={`${cellBase("bg-[#f5f8fc]")}`} style={{ gridColumn: "7" }}>
              <span className="truncate text-[14px] font-bold text-[#24232e]">Shipped Q&apos;ty</span>
            </div>
            <div
              className={`${cellBase("justify-between bg-[#fff3b2]")}`}
              style={{ gridColumn: "8" }}
            >
              <span className="truncate text-[14px] font-bold text-[#24232e]">In-F&apos;ty Q&apos;ty</span>
              <button type="button" className="shrink-0 text-[12px] font-medium text-[#5550ff]">
                Auto fill
              </button>
            </div>
          </div>

          {data.groups.map((group) => (
            <PoGroupRows
              key={group.supplier}
              group={group}
              parsed={parsed}
              selectedRowId={selectedRowId}
              onRowSelect={setSelectedRowId}
            />
          ))}

          <div className="grid" style={{ gridTemplateColumns: GRID_COLS }}>
            <div
              className={`${cellBase("justify-end border-t border-[#e3e9ef] bg-[#ebf1f7]")}`}
              style={{ gridColumn: "1 / 7" }}
            >
              <span className="text-[14px] font-bold text-[#24232e]">Total</span>
            </div>
            <div
              className={`${cellBase("justify-end border-t border-[#e3e9ef] bg-[#ebf1f7]")}`}
              style={{ gridColumn: "7" }}
            >
              <span className="text-[14px] font-bold text-[#24232e]">{formatQty(data.total)}</span>
            </div>
            <div
              className={`${cellBase("border-t border-[#e3e9ef] bg-[#fff3b2]")}`}
              style={{ gridColumn: "8" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
