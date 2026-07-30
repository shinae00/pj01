import { useEffect, useState } from "react";
import { ChevronIcon } from "../ChevronIcon";
import {
  SUPPLIER_ITEM_OPTIONS,
  SUPPLIER_OPTIONS,
  parsingMappingRows,
} from "../../data/parsingData";
import type { ParsingMappingRow } from "../../types/shipmentDetail";

type ParsingStep = 1 | 2;

interface ParsingModalProps {
  open: boolean;
  onClose: () => void;
  onComplete: () => void;
}

function ModalSelect({
  value,
  options,
  placeholder = "Select",
  onChange,
}: {
  value: string;
  options: readonly string[];
  placeholder?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative w-full">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full appearance-none rounded border border-[#dae0e6] bg-white py-1 pl-2 pr-6 text-[14px] font-medium outline-none ${
          value ? "text-[#24232e]" : "text-[#c2cad1]"
        }`}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <ChevronIcon
        size={12}
        direction="down"
        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
      />
    </div>
  );
}

export function ParsingModal({ open, onClose, onComplete }: ParsingModalProps) {
  const [step, setStep] = useState<ParsingStep>(1);
  const [rows, setRows] = useState<ParsingMappingRow[]>(parsingMappingRows);

  useEffect(() => {
    if (!open) return;
    setStep(1);
    setRows(parsingMappingRows.map((row) => ({ ...row, system: "" })));
  }, [open]);

  if (!open) return null;

  const title = step === 1 ? "Mapping (Supplier )" : "Mapping (Supplier item#)";
  const options = step === 1 ? SUPPLIER_OPTIONS : SUPPLIER_ITEM_OPTIONS;

  const handleApply = () => {
    if (step === 1) {
      setStep(2);
      setRows((prev) => prev.map((row) => ({ ...row, system: "" })));
      return;
    }
    onComplete();
    onClose();
  };

  const updateRow = (id: string, system: string) => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, system } : row)));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="parsing-modal-title"
        className="w-full max-w-[457px] rounded-2xl bg-white p-6 shadow-[0px_0px_24px_2px_rgba(131,140,148,0.24)]"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 id="parsing-modal-title" className="text-[24px] font-bold text-[#24232e]">
            {title}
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

        <div className="overflow-hidden rounded-lg border border-[#e3e9ef]">
          <div className="grid grid-cols-3 bg-[#f5f8fc]">
            {["Document", "Supplier item#", "System"].map((label) => (
              <div
                key={label}
                className="border-r border-[#ebf1f7] px-3 py-2 text-[14px] font-bold text-[#24232e] last:border-r-0"
              >
                {label}
              </div>
            ))}
          </div>

          {rows.map((row) => (
            <div key={row.id} className="grid grid-cols-3 border-t border-[#ebf1f7]">
              <div className="border-r border-[#ebf1f7] px-3 py-2 text-[14px] font-medium text-[#24232e]">
                {row.document}
              </div>
              <div className="border-r border-[#ebf1f7] px-3 py-2 text-[14px] font-medium text-[#24232e]">
                {row.supplierItemNo}
              </div>
              <div className="p-1">
                <ModalSelect
                  value={row.system}
                  options={options}
                  onChange={(value) => updateRow(row.id, value)}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={handleApply}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#5550ff] py-2 pl-2.5 pr-3 text-[15px] font-medium text-white"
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
