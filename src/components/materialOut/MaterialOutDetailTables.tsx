import { useState, type ReactNode } from "react";
import { figmaAssets } from "../../assets/figmaAssets";
import type { GarmentRow, MaterialRow } from "../../types/materialOut";

function formatQty(n: number) {
  return n.toLocaleString("en-US");
}

function formatAqty(n: number) {
  if (Number.isInteger(n)) return String(n);
  return n.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

function Checkbox({ checked }: { checked?: boolean }) {
  if (checked) {
    return (
      <div className="flex size-4 shrink-0 items-center justify-center rounded border border-[#5550ff] bg-[#dddcff]">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
          <path
            d="M2 5L4.5 7.5L8 3"
            stroke="#5550ff"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }
  return <div className="size-4 shrink-0 rounded border border-[#838c94] bg-white" />;
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex h-10 items-center border-b border-[#e3e9ef]">
      <h2 className="text-[16px] font-bold text-[#24232e]">{title}</h2>
    </div>
  );
}

function StatTotal({
  label,
  value,
  unit,
}: {
  label: string;
  value: string | number;
  unit?: string;
}) {
  return (
    <div className="flex items-baseline gap-1 whitespace-nowrap">
      <span className="text-[14px] text-[#69727a]">{label}</span>
      <span className="text-[15px] font-medium text-[#3a4148]">{value}</span>
      {unit && <span className="text-[13px] text-[#69727a]">{unit}</span>}
    </div>
  );
}

function TableFilterButtons() {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        className="flex size-8 items-center justify-center rounded-md p-1.5 hover:bg-[#f5f8fc]"
        aria-label="Search"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
          <circle cx="9" cy="9" r="5.5" stroke="#69727a" strokeWidth="1.2" />
          <path d="M13.5 13.5L17 17" stroke="#69727a" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </button>
      <button
        type="button"
        className="flex size-8 items-center justify-center rounded-md p-1.5 hover:bg-[#f5f8fc]"
        aria-label="Expand"
      >
        <img alt="" className="size-5" src={figmaAssets.iconCollapse} />
      </button>
    </div>
  );
}

function SiteInfoBar({ site, plannedCutDate }: { site: string; plannedCutDate: string }) {
  return (
    <div className="flex h-9 w-full items-center rounded-lg border border-[#e3e9ef] bg-white px-2.5 py-1.5">
      <p className="whitespace-pre text-[13px] text-black">{`Site : ${site}  l  Planned Cut Date : ${plannedCutDate}`}</p>
    </div>
  );
}

/**
 * Content-based widths — longest values:
 * Garment: "Plastic standard tag pin (25mm)", "FPO-GRN-001", "10,030"
 * Only Description flexes; other cols sized to typical cell content.
 */
const GARMENT_COLS =
  "40px 64px 96px 112px 120px minmax(160px, 2fr) 88px 84px";

/**
 * Content-based widths — longest values:
 * Material: "A9-23FX-LM8", "Cotton 90% Poly 10", "Jefftex"
 * Supplier + Description share leftover space; numeric/action cols stay tight.
 */
const MATERIAL_COLS =
  "40px minmax(84px, 1fr) 118px minmax(136px, 1.5fr) 70px 76px 76px 76px 78px 90px";

/** Figma 236:83369 — 747px + 24px gap + flex right (~861px in 1632px content) */
const DETAIL_TABLE_LAYOUT = "747fr 861fr";

function headerCell(className = "") {
  return `flex h-14 min-w-0 items-center border-r border-[#ebf1f7] bg-[#f5f8fc] px-3 py-2 last:border-r-0 ${className}`;
}

function bodyCell(className = "") {
  return `flex h-9 min-w-0 items-center border-r border-[#ebf1f7] px-3 py-2 last:border-r-0 ${className}`;
}

function TableScrollArea({
  height,
  columns,
  header,
  children,
  scrollable = true,
}: {
  height?: number;
  columns: string;
  header: ReactNode;
  children: ReactNode;
  scrollable?: boolean;
}) {
  if (!scrollable) {
    return (
      <div className="w-full overflow-hidden rounded-lg border border-[#e3e9ef]">
        <div className="grid w-full border-b border-[#ebf1f7]" style={{ gridTemplateColumns: columns }}>
          {header}
        </div>
        {children}
      </div>
    );
  }

  return (
    <div
      className="w-full overflow-hidden rounded-lg border border-[#e3e9ef]"
      style={{ height }}
    >
      <div className="h-full overflow-x-hidden overflow-y-auto">
        <div
          className="sticky top-0 z-10 grid w-full border-b border-[#ebf1f7]"
          style={{ gridTemplateColumns: columns }}
        >
          {header}
        </div>
        {children}
      </div>
    </div>
  );
}

function GarmentInformationTable({
  rows,
  selectedId,
  onSelect,
}: {
  rows: GarmentRow[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const header = (
    <>
      <div className={`${headerCell()} justify-center`}>
        <Checkbox />
      </div>
      {["Season", "Brand", "Style No.", "PO No.", "Description", "Color", "Qty"].map((label) => (
        <div key={label} className={headerCell(label === "Qty" ? "justify-end" : "")}>
          <span className="truncate text-[14px] font-bold text-[#24232e]">{label}</span>
        </div>
      ))}
    </>
  );

  return (
    <TableScrollArea columns={GARMENT_COLS} header={header} scrollable={false}>
      {rows.map((row) => {
        const selected = selectedId === row.id;
        const bg = row.warning ? "bg-[#fffbe5]" : selected ? "bg-[#f6f6ff]" : "bg-white";

        return (
          <div
            key={row.id}
            role="row"
            tabIndex={0}
            onClick={() => onSelect(row.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") onSelect(row.id);
            }}
            className={`grid w-full cursor-pointer ${
              selected
                ? "rounded border-[1.5px] border-[#5550ff]"
                : "border-b border-[#ebf1f7] last:border-b-0"
            }`}
            style={{ gridTemplateColumns: GARMENT_COLS }}
          >
            <div className={`${bodyCell(`${bg} justify-center`)}`}>
              <Checkbox checked={row.checked} />
            </div>
            <div className={bodyCell(bg)}>
              <span className="truncate text-[14px] font-medium text-[#24232e]">{row.season}</span>
            </div>
            <div className={bodyCell(bg)}>
              <span className="truncate text-[14px] font-medium text-[#24232e]">{row.brand}</span>
            </div>
            <div className={bodyCell(bg)}>
              <span className="truncate text-[14px] font-medium text-[#24232e]">{row.styleNo}</span>
            </div>
            <div className={bodyCell(bg)}>
              <span className="truncate text-[14px] font-medium text-[#24232e]">{row.poNo}</span>
            </div>
            <div className={bodyCell(bg)}>
              <span className="truncate text-[14px] font-medium text-[#24232e]">{row.description}</span>
            </div>
            <div className={bodyCell(bg)}>
              <span className="truncate text-[14px] font-medium text-[#24232e]">{row.color}</span>
            </div>
            <div className={`${bodyCell(`${bg} justify-end`)}`}>
              <span className="text-[14px] font-medium text-[#24232e]">{formatQty(row.qty)}</span>
            </div>
          </div>
        );
      })}
    </TableScrollArea>
  );
}

function MaterialInformationTable({ rows }: { rows: MaterialRow[] }) {
  const header = (
    <>
      <div className={`${headerCell()} justify-center`}>
        <Checkbox />
      </div>
      {[
        "Supplier",
        "Supplier Item #",
        "Description",
        "Part",
        "Color",
        " R Q'TY ",
        " A Q'TY ",
        "QR",
        "Ready",
      ].map((label) => (
        <div
          key={label}
          className={headerCell(
            label.includes("Q'TY") || label === "QR" || label === "Ready" ? "justify-center" : "",
          )}
        >
          <span className="truncate text-[14px] font-bold text-[#24232e]">{label}</span>
        </div>
      ))}
    </>
  );

  return (
    <TableScrollArea columns={MATERIAL_COLS} header={header} scrollable={false}>
      {rows.map((row) => (
        <div
          key={row.id}
          className="grid w-full border-b border-[#ebf1f7] last:border-b-0"
          style={{ gridTemplateColumns: MATERIAL_COLS }}
        >
          <div className={`${bodyCell("justify-center bg-white")}`}>
            <Checkbox checked={row.checked} />
          </div>
          <div className={bodyCell("bg-white")}>
            <span className="truncate text-[14px] font-medium text-[#24232e]">{row.supplier}</span>
          </div>
          <div className={bodyCell("bg-white")}>
            <span className="truncate text-[14px] font-medium text-[#24232e]">
              {row.supplierItemNo}
            </span>
          </div>
          <div className={bodyCell("bg-white")}>
            <span className="truncate text-[14px] font-medium text-[#24232e]">{row.description}</span>
          </div>
          <div className={bodyCell("bg-white")}>
            <span className="truncate text-[14px] font-medium text-[#24232e]">{row.part}</span>
          </div>
          <div className={bodyCell("bg-white")}>
            <span className="truncate text-[14px] font-medium text-[#24232e]">{row.color}</span>
          </div>
          <div className={`${bodyCell("justify-center bg-white")}`}>
            <span className="text-[14px] font-medium text-[#24232e]">{row.rqty}</span>
          </div>
          <div className={`${bodyCell("justify-center bg-white")}`}>
            <span className="text-[14px] font-medium text-[#24232e]">{formatAqty(row.aqty)}</span>
          </div>
          <div className={`${bodyCell("justify-center bg-white")}`}>
            <span className="w-[76px] rounded bg-[#eeedff] px-1.5 py-0.5 text-center text-[13px] font-medium text-[#5550ff]">
              View
            </span>
          </div>
          <div className={`${bodyCell("justify-center bg-white")}`}>
            <span className="truncate text-[14px] font-medium text-[#24232e]">
              {row.ready === "ready" ? "Ready" : "[Click]"}
            </span>
          </div>
        </div>
      ))}
    </TableScrollArea>
  );
}

export function MaterialOutDetailContent({
  site,
  plannedCutDate,
  garments,
  materials,
  styleCount = 62,
  buyerPoCount = 124,
  materialItemCount = 3192,
}: {
  site: string;
  plannedCutDate: string;
  garments: GarmentRow[];
  materials: MaterialRow[];
  styleCount?: number;
  buyerPoCount?: number;
  materialItemCount?: number;
}) {
  const defaultSelected = garments.find((g) => g.highlighted)?.id ?? garments[0]?.id ?? null;
  const [selectedGarmentId, setSelectedGarmentId] = useState<string | null>(defaultSelected);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <main className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden px-6 pb-[52px] pt-6">
        <SiteInfoBar site={site} plannedCutDate={plannedCutDate} />

        <div
          className="grid min-h-0 flex-1 gap-6"
          style={{ gridTemplateColumns: DETAIL_TABLE_LAYOUT }}
        >
          <div className="flex min-w-0 flex-col gap-[15px]">
            <SectionHeader title="Garment Information" />
            <div className="flex w-full items-center justify-between">
              <div className="flex items-center gap-2.5">
                <StatTotal label="Total:" value={styleCount} unit="styles" />
                <StatTotal label="Buyer PO:" value={buyerPoCount} />
              </div>
              <TableFilterButtons />
            </div>
            <GarmentInformationTable
              rows={garments}
              selectedId={selectedGarmentId}
              onSelect={setSelectedGarmentId}
            />
          </div>

          <div className="flex min-w-0 flex-col gap-4">
            <SectionHeader title="Material Information" />
            <div className="flex w-full items-center justify-between">
              <StatTotal label="Total:" value={formatQty(materialItemCount)} unit="items" />
              <TableFilterButtons />
            </div>
            <MaterialInformationTable rows={materials} />
          </div>
        </div>
      </main>

      <footer className="flex h-[52px] shrink-0 items-center border-t border-[#e3e9ef] bg-white px-4 py-2 shadow-[0px_-8px_12px_rgba(161,170,178,0.15)]">
        <div className="flex flex-1 items-center justify-end gap-3">
          <p className="text-[13px] text-[#838c94]">
            The button will be enabled once all POs are received
          </p>
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-md bg-[#5550ff] pb-2 pl-2.5 pr-3 pt-[7px] text-[15px] font-medium text-white"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path
                d="M3 8.5L6.5 12L13 4"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Complete
          </button>
        </div>
      </footer>
    </div>
  );
}
