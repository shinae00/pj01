import { useEffect, useState } from "react";
import { ChevronIcon } from "../ChevronIcon";
import {
  ASSIGN_BRAND_OPTIONS,
  ASSIGN_PART_OPTIONS,
  ASSIGN_STYLE_OPTIONS,
  assignItemRows,
} from "../../data/tableAllocation";
import type { AssignItemRow } from "../../types/tableAllocation";

interface AssignModalProps {
  open: boolean;
  onClose: () => void;
  onApply: (selectedIds: string[]) => void;
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <label className="text-[14px] text-[#515961]">
        {label}
        <span className="text-[12px] font-bold text-[#f65959]">*</span>
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full appearance-none rounded-lg border border-[#dae0e6] bg-white px-3 py-2 pr-8 text-[14px] font-medium outline-none ${
            value ? "text-[#24232e]" : "text-[#c2cad1]"
          }`}
        >
          <option value="">Select</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <ChevronIcon
          size={12}
          direction="down"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
        />
      </div>
    </div>
  );
}

const SIZE_KEYS = ["xs", "s", "m", "l", "xl", "xxl", "ttl"] as const;
const SIZE_LABELS = ["XS", "S", "M", "L", "XL", "XXL", "TTL"] as const;
const SUPPLIER_COL_WIDTH = "w-[136px]";
const PO_COL_WIDTH = "w-[168px]";
const SIZE_COL_WIDTH = "w-[48px]";

const LAYER_QTY_HEADERS = [
  { title: "Layer Q'ty", subtitle: "(Style ratio)" },
  { title: "Layer Q'ty", subtitle: "(Accum.)" },
  { title: "Layer Q'ty", subtitle: "(Remain)" },
  { title: "Layer Q'ty", subtitle: "(Allocation)" },
] as const;

function LayerQtyHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <span className="block whitespace-normal leading-[1.4]">
      {title}
      <br />
      {subtitle}
    </span>
  );
}

export function AssignModal({ open, onClose, onApply }: AssignModalProps) {
  const [brand, setBrand] = useState("");
  const [styleNo, setStyleNo] = useState("");
  const [part, setPart] = useState("");
  const [rows, setRows] = useState<AssignItemRow[]>(assignItemRows);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showSelected, setShowSelected] = useState(false);

  useEffect(() => {
    if (!open) return;
    setBrand("");
    setStyleNo("");
    setPart("");
    setRows(assignItemRows.map((row) => ({ ...row })));
    setSelectedIds(new Set());
    setShowSelected(false);
  }, [open]);

  if (!open) return null;

  const visibleRows = showSelected ? rows.filter((row) => selectedIds.has(row.id)) : rows;
  const allVisibleSelected =
    visibleRows.length > 0 && visibleRows.every((row) => selectedIds.has(row.id));

  const toggleAll = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allVisibleSelected) {
        visibleRows.forEach((row) => next.delete(row.id));
      } else {
        visibleRows.forEach((row) => next.add(row.id));
      }
      return next;
    });
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const updateLayerQty = (id: string, value: string) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, layerQtyEditable: value } : row)),
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="assign-modal-title"
        className="flex max-h-[calc(100vh-48px)] w-[1412px] max-w-[calc(100vw-48px)] flex-col rounded-2xl bg-white p-6 shadow-[0px_0px_24px_2px_rgba(131,140,148,0.24)]"
      >
        <div className="mb-6 flex shrink-0 items-center justify-between">
          <h2 id="assign-modal-title" className="text-[24px] font-bold text-[#24232e]">
            Assign items
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex size-6 items-center justify-center rounded-full text-[#69727a]"
            aria-label="Close"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
              <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.2" />
              <path d="M7 7L13 13M13 7L7 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-4">
          <div className="flex shrink-0 items-end gap-6 rounded-lg border border-[#e3e9ef] bg-[#fafcff] px-4 py-3">
            <FilterSelect label="Brand" value={brand} options={ASSIGN_BRAND_OPTIONS} onChange={setBrand} />
            <FilterSelect
              label="Style no."
              value={styleNo}
              options={ASSIGN_STYLE_OPTIONS}
              onChange={setStyleNo}
            />
            <FilterSelect label="Part" value={part} options={ASSIGN_PART_OPTIONS} onChange={setPart} />
            <button
              type="button"
              disabled
              className="flex shrink-0 items-center gap-1.5 rounded-md bg-[#f5f8fc] px-3 py-2 text-[15px] font-medium text-[#dae0e6]"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M2.5 4.5H6L7 6H13.5V12.5H2.5V4.5Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path d="M6 2.5H10L11.5 4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              Reset
            </button>
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-3">
            <div className="flex shrink-0 items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-[14px] text-[#69727a]">
                  Supplier item:{" "}
                  <span className="text-[15px] font-medium text-[#3a4148]">99,999</span>
                </span>
                <span className="h-4 w-px bg-[#dae0e6]" />
                <span className="text-[14px] text-[#69727a]">
                  Style: <span className="text-[15px] font-medium text-[#3a4148]">9,999</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="rounded-md p-1.5"
                  aria-label="Search"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden className="text-[#69727a]">
                    <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.2" />
                    <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                </button>
                <div className="flex items-center overflow-hidden rounded-lg border border-[#e3e9ef]">
                  <div className="border-r border-[#e3e9ef] bg-white px-3 py-1.5">
                    <span className="whitespace-nowrap text-[14px] font-medium text-[#24232e]">
                      Loading Date
                    </span>
                  </div>
                  <div className="flex items-center gap-2 border-r border-[#e3e9ef] bg-white px-3 py-1.5">
                    <span className="whitespace-nowrap text-[14px] font-medium text-[#24232e]">
                      2026.02.12
                    </span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="text-[#69727a]">
                      <rect x="2.5" y="3.5" width="11" height="10" rx="1" stroke="currentColor" strokeWidth="1.2" />
                      <path d="M2.5 6.5H13.5M5.5 2V4.5M10.5 2V4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div className="flex items-center gap-2 bg-white px-3 py-1.5">
                    <span className="whitespace-nowrap text-[14px] font-medium text-[#24232e]">
                      2026.02.26
                    </span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="text-[#69727a]">
                      <rect x="2.5" y="3.5" width="11" height="10" rx="1" stroke="currentColor" strokeWidth="1.2" />
                      <path d="M2.5 6.5H13.5M5.5 2V4.5M10.5 2V4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  </div>
                  <button
                    type="button"
                    className="border-l border-[#e3e9ef] bg-[#f5f8fc] p-1.5 text-[#69727a]"
                    aria-label="Clear date range"
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.2" />
                      <path d="M7 7L13 13M13 7L7 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
                <span className="mx-1 h-5 w-px bg-[#e3e9ef]" />
                <label className="flex cursor-pointer items-center gap-2">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={showSelected}
                    onClick={() => setShowSelected((prev) => !prev)}
                    className={`relative h-2.5 w-5 rounded-full transition-colors ${
                      showSelected ? "bg-[#5550ff]" : "bg-[#c2cad1]"
                    }`}
                  >
                    <span
                      className={`absolute top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-white transition-all ${
                        showSelected ? "left-[calc(100%-8px)]" : "left-0.5"
                      }`}
                    />
                  </button>
                  <span className={`text-[14px] ${showSelected ? "text-[#515961]" : "text-[#c2cad1]"}`}>
                    Show selected
                  </span>
                </label>
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden rounded-lg border border-[#e3e9ef]">
              <table className="w-full table-fixed border-collapse text-left">
                <colgroup>
                  <col className="w-10" />
                  <col className={SUPPLIER_COL_WIDTH} />
                  <col className={PO_COL_WIDTH} />
                  <col className="w-[82px]" />
                  {SIZE_LABELS.map((label) => (
                    <col key={label} className={SIZE_COL_WIDTH} />
                  ))}
                  <col className="w-[88px]" />
                  {LAYER_QTY_HEADERS.map((header) => (
                    <col key={header.subtitle} className="w-[106px]" />
                  ))}
                  <col className="w-[89px]" />
                </colgroup>
                <thead className="sticky top-0 z-10 bg-[#f5f8fc]">
                  <tr>
                    <th className="border-r border-[#ebf1f7] px-3 py-3">
                      <input
                        type="checkbox"
                        checked={allVisibleSelected}
                        onChange={toggleAll}
                        className="size-4 rounded border-[#838c94]"
                        aria-label="Select all"
                      />
                    </th>
                    <th className="whitespace-nowrap border-r border-[#ebf1f7] px-3 py-3 text-[14px] font-bold text-[#24232e]">
                      Supplier Item #
                    </th>
                    <th className="whitespace-nowrap border-r border-[#ebf1f7] px-3 py-3 text-[14px] font-bold text-[#24232e]">
                      PO No.
                    </th>
                    <th className="border-r border-[#ebf1f7] px-3 py-3 text-[14px] font-bold text-[#24232e]">
                      Fabric Color
                    </th>
                    {SIZE_LABELS.map((label) => (
                      <th
                        key={label}
                        className="border-r border-[#ebf1f7] px-2 py-3 text-center text-[14px] font-bold text-[#24232e]"
                      >
                        {label}
                      </th>
                    ))}
                    <th className="border-r border-[#ebf1f7] px-3 py-3 text-[14px] font-bold text-[#24232e]">
                      <>
                        Marker
                        <br />
                        Length (YD)
                      </>
                    </th>
                    {LAYER_QTY_HEADERS.map((header) => (
                      <th
                        key={header.subtitle}
                        className="border-r border-[#ebf1f7] px-3 py-3 text-[14px] font-bold text-[#24232e]"
                      >
                        <LayerQtyHeader title={header.title} subtitle={header.subtitle} />
                      </th>
                    ))}
                    <th className="px-3 py-3 text-[14px] font-bold text-[#24232e]">Link</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleRows.map((row) => (
                    <tr key={row.id} className="border-t border-[#ebf1f7] bg-white">
                      <td className="border-r border-[#ebf1f7] px-3 py-2 text-center">
                        <input
                          type="checkbox"
                          checked={selectedIds.has(row.id)}
                          onChange={() => toggleRow(row.id)}
                          className="size-4 rounded border-[#838c94]"
                          aria-label={`Select ${row.supplierItem}`}
                        />
                      </td>
                      <td className="whitespace-nowrap border-r border-[#ebf1f7] px-3 py-2 text-[14px] font-medium text-[#24232e]">
                        {row.supplierItem}
                      </td>
                      <td className="whitespace-nowrap border-r border-[#ebf1f7] px-3 py-2 text-[14px] font-medium text-[#24232e]">
                        {row.poNo}
                      </td>
                      <td className="whitespace-nowrap border-r border-[#ebf1f7] px-3 py-2 text-[14px] font-medium text-[#24232e]">
                        {row.fabricColor}
                      </td>
                      {SIZE_KEYS.map((key) => (
                        <td
                          key={key}
                          className="whitespace-nowrap border-r border-[#ebf1f7] px-2 py-2 text-center text-[14px] font-medium text-[#24232e]"
                        >
                          {row.sizes[key]}
                        </td>
                      ))}
                      <td className="whitespace-nowrap border-r border-[#ebf1f7] px-3 py-2 text-right text-[14px] font-medium text-[#24232e]">
                        {row.markerLength}
                      </td>
                      {row.layerQty.map((qty, index) => (
                        <td
                          key={index}
                          className="border-r border-[#ebf1f7] px-3 py-2 text-right text-[14px] font-medium text-[#24232e]"
                        >
                          {qty}
                        </td>
                      ))}
                      <td className="border-r border-[#ebf1f7] p-1">
                        <input
                          type="text"
                          placeholder="0"
                          value={row.layerQtyEditable ?? ""}
                          onChange={(e) => updateLayerQty(row.id, e.target.value)}
                          className="w-full rounded border border-[#dae0e6] px-2 py-1 text-right text-[14px] font-medium text-[#24232e] placeholder:text-[#c2cad1] outline-none"
                        />
                      </td>
                      <td className="px-3 py-2 text-center">
                        <span className="inline-flex rounded bg-[#eeedff] px-1.5 py-0.5 text-[13px] font-medium text-[#5550ff]">
                          Link →
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="mt-6 flex shrink-0 justify-end">
          <button
            type="button"
            onClick={() => {
              onApply([...selectedIds]);
              onClose();
            }}
            className="flex items-center gap-1.5 rounded-md bg-[#5550ff] px-3 py-2 text-[15px] font-medium text-white"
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
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}
