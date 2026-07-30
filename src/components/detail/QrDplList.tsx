import { qrDplRows } from "../../data/parsingData";

const GRID_COLS =
  "196px 254px 48px minmax(160px, 1fr) minmax(80px, 1fr) minmax(80px, 1fr) minmax(80px, 1fr) 206px";

function cellBase(className = "") {
  return `flex h-9 items-center border-r border-[#ebf1f7] px-3 py-2 ${className}`;
}

export function QrDplList() {
  return (
    <section className="min-w-0 flex-1">
      <div className="flex h-10 items-center justify-between">
        <h2 className="text-[16px] font-bold text-[#24232e]">QR DPL</h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex size-8 items-center justify-center rounded-md text-[#69727a]"
            aria-label="Search"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
              <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M13 13L16 16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            className="rounded-md bg-[#5550ff] px-3 py-1.5 text-[14px] font-medium text-white"
          >
            +ADD
          </button>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto rounded-lg border border-[#e3e9ef]">
        <div className="min-w-[900px]">
          <div className="grid w-full" style={{ gridTemplateColumns: GRID_COLS }}>
            <div className={`${cellBase("bg-[#f5f8fc]")}`}>
              <span className="text-[14px] font-bold text-[#24232e]">Supplier</span>
            </div>
            <div className={`${cellBase("bg-[#f5f8fc]")}`}>
              <span className="text-[14px] font-bold text-[#24232e]">Supplier Item #</span>
            </div>
            <div className={`${cellBase("justify-center bg-[#f5f8fc]")}`} />
            <div className={`${cellBase("justify-between bg-[#f5f8fc]")}`}>
              <span className="text-[14px] font-bold text-[#24232e]">Fabric Color</span>
              <button type="button" className="text-[12px] font-medium text-[#5550ff]">
                Change
              </button>
            </div>
            <div className={`${cellBase("bg-[#f5f8fc]")}`}>
              <span className="text-[14px] font-bold text-[#24232e]">Lot No.</span>
            </div>
            <div className={`${cellBase("bg-[#f5f8fc]")}`}>
              <span className="text-[14px] font-bold text-[#24232e]">Roll No.</span>
            </div>
            <div className={`${cellBase("bg-[#f5f8fc]")}`}>
              <span className="text-[14px] font-bold text-[#24232e]">Qty.</span>
            </div>
            <div className={`${cellBase("bg-[#f5f8fc]")}`}>
              <span className="text-[14px] font-bold text-[#24232e]">QR</span>
            </div>
          </div>

          {qrDplRows.map((row) => (
            <div
              key={row.id}
              className="grid w-full border-t border-[#ebf1f7]"
              style={{ gridTemplateColumns: GRID_COLS }}
            >
              <div className={cellBase("bg-white")}>
                <span className="truncate text-[14px] font-medium text-[#24232e]">{row.supplier}</span>
              </div>
              <div className={cellBase("bg-white")}>
                <span className="truncate text-[14px] font-medium text-[#24232e]">
                  {row.supplierItemNo}
                </span>
              </div>
              <div className={`${cellBase("justify-center bg-white")}`}>
                <span className="size-4 rounded border border-[#838c94]" />
              </div>
              <div className={cellBase("bg-white")}>
                <span className="truncate text-[14px] font-medium text-[#24232e]">{row.fabricColor}</span>
              </div>
              <div className={`${cellBase("justify-end bg-white")}`}>
                <span className="text-[14px] font-medium text-[#24232e]">{row.lotNo}</span>
              </div>
              <div className={`${cellBase("justify-end bg-white")}`}>
                <span className="text-[14px] font-medium text-[#24232e]">{row.rollNo}</span>
              </div>
              <div className={`${cellBase("justify-end bg-white")}`}>
                <span className="text-[14px] font-medium text-[#24232e]">{row.qty}</span>
              </div>
              <div className={cellBase("bg-white")}>
                <span className="truncate text-[14px] font-medium text-[#24232e]">{row.qr}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
