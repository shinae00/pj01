import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { figmaAssets } from "../assets/figmaAssets";
import { listViewRows } from "../data/listViewRows";
import { listViewColumns } from "../types/listView";
import type { InWhStatus, ListViewRow } from "../types/listView";

/** Figma min widths + flex columns to fill container */
const GRID_COLS =
  "120px minmax(160px, 1.4fr) minmax(120px, 1fr) minmax(200px, 1.6fr) minmax(120px, 1fr) 108px 108px 108px 80px 116px 160px";

const COL_ALIGN: Record<string, "left" | "center" | "right"> = {
  shipMode: "left",
  shipmentTitle: "left",
  blNo: "left",
  containerNo: "left",
  sealNo: "left",
  portDep: "left",
  portArr: "left",
  etd: "center",
  cbm: "right",
  inWh: "center",
  qr: "left",
};

function cellBase(selected: boolean, align: "left" | "center" | "right" = "left") {
  const alignClass =
    align === "center" ? "justify-center" : align === "right" ? "justify-end text-right" : "";
  return `flex h-9 min-h-9 items-center border-r border-[#ebf1f7] px-3 py-2 ${
    selected ? "bg-[#eeedff]" : "bg-white"
  } ${alignClass}`;
}

function InWhBadge({ status }: { status: InWhStatus }) {
  if (status === "ok") {
    return (
      <span className="rounded bg-[#e9f8f0] px-1.5 py-0.5 text-[12px] font-medium text-[#1eba66]">
        OK
      </span>
    );
  }
  return (
    <span className="rounded bg-[#ebf1f7] px-1.5 py-0.5 text-[12px] font-medium text-[#69727a]">
      Not yet
    </span>
  );
}

function DplDownloadButton() {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-1 rounded-md bg-[#f5f8fc] py-1.5 pl-1.5 pr-2 text-[12px] font-medium text-[#2a2a2a]"
    >
      <img alt="" className="size-3" src={figmaAssets.iconDownload} />
      DPL Download
    </button>
  );
}

function renderCell(row: ListViewRow, key: (typeof listViewColumns)[number]["key"]) {
  switch (key) {
    case "shipMode":
      return <span className="truncate text-[14px] font-medium text-[#24232e]">{row.shipMode}</span>;
    case "blNo":
      return row.blNo ? (
        <span className="truncate text-[14px] font-medium text-[#24232e]">{row.blNo}</span>
      ) : null;
    case "containerNo":
      return row.containerNo ? (
        <span className="truncate text-[14px] font-medium text-[#24232e]">{row.containerNo}</span>
      ) : null;
    case "sealNo":
      return row.sealNo ? (
        <span className="truncate text-[14px] font-medium text-[#24232e]">{row.sealNo}</span>
      ) : null;
    case "portDep":
      return <span className="truncate text-[14px] font-medium text-[#24232e]">{row.portDep}</span>;
    case "portArr":
      return <span className="truncate text-[14px] font-medium text-[#24232e]">{row.portArr}</span>;
    case "etd":
      return <span className="truncate text-[14px] font-medium text-[#24232e]">{row.etd}</span>;
    case "cbm":
      return <span className="text-[14px] font-medium text-[#24232e]">{row.cbm}</span>;
    case "inWh":
      return <InWhBadge status={row.inWh} />;
    case "qr":
      return row.qrEnabled ? <DplDownloadButton /> : null;
    default:
      return null;
  }
}

function TableRow({
  row,
  selected,
  onSelect,
  onTitleClick,
}: {
  row: ListViewRow;
  selected: boolean;
  onSelect: () => void;
  onTitleClick: () => void;
}) {
  return (
    <div
      role="row"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onSelect();
      }}
      className="grid w-full cursor-pointer border-b border-[#ebf1f7] last:border-b-0"
      style={{ gridTemplateColumns: GRID_COLS }}
    >
      {listViewColumns.map((col) => {
        const align = COL_ALIGN[col.key] ?? "left";

        if (col.key === "shipmentTitle") {
          return (
            <div key={col.key} className={cellBase(selected, align)}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onTitleClick();
                }}
                className="truncate text-left text-[14px] font-medium text-[#24232e] underline hover:text-[#5550ff]"
              >
                {row.shipmentTitle}
              </button>
            </div>
          );
        }

        return (
          <div key={col.key} className={cellBase(selected, align)}>
            {renderCell(row, col.key)}
          </div>
        );
      })}
    </div>
  );
}

function Pagination({ currentPage, totalPages }: { currentPage: number; totalPages: number }) {
  return (
    <div className="flex h-9 overflow-hidden rounded-lg border border-[#e3e9ef]">
      {[...Array(totalPages)].map((_, i) => {
        const page = i + 1;
        const isSelected = page === currentPage;
        return (
          <div key={page} className="flex">
            {i > 0 && <div className="h-9 w-px bg-[#e3e9ef]" />}
            <button
              type="button"
              className={`flex size-9 items-center justify-center text-[14px] ${
                isSelected ? "bg-[#3a4148] text-white" : "bg-white text-[#3a4148]"
              }`}
            >
              {page}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function ShipmentTable() {
  const [selectedId, setSelectedId] = useState(listViewRows.find((r) => r.selected)?.id ?? "1");
  const [currentPage] = useState(1);
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-4">
      <div className="w-full overflow-x-auto rounded-lg border border-[#e3e9ef]">
        <div className="min-w-[1100px]">
          <div className="grid w-full bg-[#f5f8fc]" style={{ gridTemplateColumns: GRID_COLS }}>
            {listViewColumns.map((col) => (
              <div
                key={col.key}
                className="flex h-9 min-h-9 items-center border-r border-[#ebf1f7] px-3 py-2"
              >
                <span className="truncate text-[14px] font-bold text-[#24232e]">{col.label}</span>
              </div>
            ))}
          </div>

          {listViewRows.map((row) => (
            <TableRow
              key={row.id}
              row={row}
              selected={row.id === selectedId}
              onSelect={() => setSelectedId(row.id)}
              onTitleClick={() =>
                navigate(`/shipment/${row.id}`, { state: { from: "/list-view" } })
              }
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
