import { styleRatioPlanTotalCount } from "../../data/styleRatioPlan";

export function StyleRatioPlanControlBar() {
  return (
    <div className="flex h-8 items-center justify-between">
      <div className="flex items-baseline gap-1">
        <span className="text-[14px] text-[#69727a]">Total:</span>
        <span className="text-[15px] font-medium text-[#3a4148]">
          {styleRatioPlanTotalCount.toLocaleString()}
        </span>
      </div>

      <button
        type="button"
        className="flex size-8 items-center justify-center rounded-md p-1.5"
        aria-label="Search"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden className="text-[#69727a]">
          <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.2" />
          <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
