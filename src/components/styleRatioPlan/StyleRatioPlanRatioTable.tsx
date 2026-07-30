import type { RatioTableRow } from "../../types/styleRatioPlanDetail";
import {
  RATIO_SIZE_KEYS,
  RATIO_TABLE_COLS,
} from "../../types/styleRatioPlanDetail";

function formatQty(value: number | null | undefined) {
  if (value == null) return "";
  return value.toLocaleString("en-US");
}

function SepXS() {
  return <div className="h-9 w-0.5 shrink-0 bg-[#ebf1f7]" />;
}

function SepMWide() {
  return <div className="h-9 w-2 shrink-0 bg-[#ebf1f7]" />;
}

function RatioHeader() {
  return (
    <div className="grid bg-[#f5f8fc]" style={{ gridTemplateColumns: RATIO_TABLE_COLS }}>
      <div className="flex h-9 items-center border-r border-[#ebf1f7] px-3 py-2">
        <span className="truncate text-[14px] font-bold text-[#24232e]">GMT Color</span>
      </div>
      <SepMWide />
      <div className="flex h-9 items-center border-r border-[#ebf1f7] px-3 py-2">
        <span className="truncate text-[14px] font-bold text-[#24232e]">Type</span>
      </div>
      <SepXS />
      {["XS", "S", "M", "L", "XL", "2XL"].map((label, i) => (
        <div
          key={label}
          className={`flex h-9 items-center border-r border-[#ebf1f7] px-3 py-2 ${
            label === "M" ? "bg-gradient-to-br from-[#f7f8ff] to-[#f7fcfd]" : ""
          } ${i === 3 ? "w-[105px]" : ""}`}
        >
          <span className="truncate text-[14px] font-bold text-[#24232e]">{label}</span>
        </div>
      ))}
      <SepXS />
      <div className="flex h-9 items-center border-r border-[#ebf1f7] px-3 py-2">
        <span className="truncate text-[14px] font-bold text-[#24232e]">TTL</span>
      </div>
      <div className="flex h-9 items-center border-r border-[#ebf1f7] px-3 py-2">
        <span className="truncate text-[14px] font-bold text-[#24232e]">Remark</span>
      </div>
    </div>
  );
}

function RatioRowView({ row }: { row: RatioTableRow }) {
  const isYellow = row.kind === "total" || row.kind === "highlight";
  const isFooter = row.kind === "subtotal" || row.kind === "grandtotal";
  const bg = isYellow ? "bg-[#fffbe5]" : isFooter ? "bg-[#f5f8fc]" : "bg-white";
  const borderTop = isFooter ? "border-t border-[#e3e9ef]" : "";
  const footerLabel = row.kind === "grandtotal" ? "G.TTL" : "Sub.TTL";

  if (isFooter) {
    return (
      <div className={`grid ${bg}`} style={{ gridTemplateColumns: RATIO_TABLE_COLS }}>
        <div
          className={`col-span-3 flex h-9 items-center justify-end border-r border-[#ebf1f7] px-3 py-2 ${borderTop} ${bg}`}
        >
          <span className="text-[14px] font-bold text-[#24232e]">{footerLabel}</span>
        </div>
        <SepXS />
        {RATIO_SIZE_KEYS.map((key) => (
          <div
            key={key}
            className={`flex h-9 items-center justify-center border-r border-[#ebf1f7] px-3 py-2 ${borderTop} ${bg}`}
          >
            <span className="w-full text-right text-[14px] font-bold text-[#24232e]">
              {formatQty(row.sizes[key])}
            </span>
          </div>
        ))}
        <SepXS />
        <div
          className={`flex h-9 items-center justify-center border-r border-[#ebf1f7] px-3 py-2 ${borderTop} ${bg}`}
        >
          {row.ttl != null && (
            <span className="w-full text-right text-[14px] font-bold text-[#24232e]">
              {formatQty(row.ttl)}
            </span>
          )}
        </div>
        <div className={`h-9 border-r border-[#ebf1f7] ${borderTop} ${bg}`} />
      </div>
    );
  }

  return (
    <div className={`grid ${bg}`} style={{ gridTemplateColumns: RATIO_TABLE_COLS }}>
      <div
        className={`flex h-9 items-center border-r border-[#ebf1f7] px-3 py-2 ${bg}`}
      >
        {row.gmtColor && (
          <span className="truncate text-[14px] font-medium text-[#24232e]">
            {row.gmtColor}
          </span>
        )}
      </div>
      <SepMWide />
      <div className={`flex h-9 items-center border-r border-[#ebf1f7] px-3 py-2 ${bg}`}>
        <span className="truncate text-[14px] font-medium text-[#24232e]">{row.type}</span>
      </div>
      <SepXS />
      {RATIO_SIZE_KEYS.map((key) => (
        <div
          key={key}
          className={`flex h-9 items-center justify-center border-r border-[#ebf1f7] px-3 py-2 ${bg}`}
        >
          <span className="w-full text-right text-[14px] font-medium text-[#24232e]">
            {formatQty(row.sizes[key])}
          </span>
        </div>
      ))}
      <SepXS />
      <div className={`flex h-9 items-center justify-center border-r border-[#ebf1f7] px-3 py-2 ${bg}`}>
        {row.ttl != null && (
          <span className="w-full text-right text-[14px] font-bold text-[#24232e]">
            {formatQty(row.ttl)}
          </span>
        )}
      </div>
      <div className={`flex h-9 items-center border-r border-[#ebf1f7] px-3 py-2 ${bg}`}>
        {row.remark && (
          <span className="truncate text-[14px] font-medium text-[#24232e]">{row.remark}</span>
        )}
      </div>
    </div>
  );
}

export function StyleRatioPlanRatioTable({ rows }: { rows: RatioTableRow[] }) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-[#e3e9ef]">
      <div className="min-w-[1200px]">
        <RatioHeader />
        {rows.map((row, index) => (
          <RatioRowView key={`${row.kind}-${row.type}-${index}`} row={row} />
        ))}
      </div>
    </div>
  );
}
