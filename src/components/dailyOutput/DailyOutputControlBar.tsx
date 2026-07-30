import {
  dailyOutputDate,
  dailyOutputReportDate,
  dailyOutputTotalStyles,
} from "../../data/dailyOutput";

export function DailyOutputControlBar() {
  return (
    <div className="flex h-9 items-center justify-between gap-4">
      <div className="flex items-baseline gap-1">
        <span className="text-[14px] text-[#69727a]">Total:</span>
        <span className="text-[15px] font-medium text-[#3a4148]">
          {dailyOutputTotalStyles}{" "}
          <span className="text-[14px] font-normal text-[#69727a]">Styles</span>
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="rounded-lg border border-[#e3e9ef] bg-white px-2.5 py-1.5">
          <span className="whitespace-nowrap text-[14px] font-medium text-black">
            Date Output : {dailyOutputDate}
          </span>
        </div>

        <div className="flex items-center overflow-hidden rounded-lg border border-[#e3e9ef]">
          <div className="border-r border-[#e3e9ef] bg-white px-3 py-1.5">
            <span className="whitespace-nowrap text-[14px] font-medium text-[#24232e]">
              Daily Reported
            </span>
          </div>
          <div className="flex items-center gap-2 bg-white px-3 py-1.5">
            <span className="whitespace-nowrap text-[14px] font-medium text-[#24232e]">
              {dailyOutputReportDate}
            </span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="text-[#69727a]">
              <rect x="2.5" y="3.5" width="11" height="10" rx="1" stroke="currentColor" strokeWidth="1.2" />
              <path d="M2.5 6.5H13.5M5.5 2V4.5M10.5 2V4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
          <button
            type="button"
            disabled
            className="flex items-center justify-center bg-[#f5f8fc] p-1.5 text-[#dae0e6]"
            aria-label="Clear date"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
              <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.2" />
              <path d="M7 7L13 13M13 7L7 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
