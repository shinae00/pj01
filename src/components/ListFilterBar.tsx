import { ChevronIcon } from "./ChevronIcon";
import { figmaAssets } from "../assets/figmaAssets";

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

export function ListFilterBar() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-start gap-3">
        <SelectField label="Port of Loading Shanghai" width="w-[240px]" />
        <SelectField label="Document No.  Container" width="w-[211px]" />
        <SelectField label="Select" width="w-[120px]" muted />
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="flex size-8 items-center justify-center rounded-md border border-[#e3e9ef] bg-white text-[#69727a]"
            aria-label="Search"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M10.5 10.5L13 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="h-8 w-px bg-[#e3e9ef]" />

        <div className="flex overflow-hidden rounded-lg border border-[#e3e9ef]">
          <button
            type="button"
            className="flex h-9 w-[120px] items-center gap-2 border-r border-[#e3e9ef] bg-white py-1.5 pl-3 pr-2.5"
          >
            <span className="flex-1 truncate text-left text-[14px] font-medium text-[#24232e]">ETD</span>
            <ChevronIcon size={12} direction="down" />
          </button>
          <div className="flex h-9 items-center gap-2 border-r border-[#e3e9ef] bg-white py-1.5 pl-3 pr-2.5">
            <span className="whitespace-nowrap text-[14px] font-medium text-[#24232e]">2025.09.01</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="shrink-0 text-[#69727a]">
              <rect x="2" y="3" width="12" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M2 6.5H14M5.5 1.5V4M10.5 1.5V4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="flex h-9 items-center gap-2 bg-white py-1.5 pl-3 pr-2.5">
            <span className="whitespace-nowrap text-[14px] font-medium text-[#24232e]">2025.09.30</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="shrink-0 text-[#69727a]">
              <rect x="2" y="3" width="12" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M2 6.5H14M5.5 1.5V4M10.5 1.5V4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
          <button
            type="button"
            className="flex items-center justify-center bg-[#f5f8fc] p-1.5"
            aria-label="Reset date range"
          >
            <img alt="" className="size-5" src={figmaAssets.iconRefresh} />
          </button>
        </div>
      </div>
    </div>
  );
}
