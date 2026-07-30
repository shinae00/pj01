interface TableAllocationControlBarProps {
  onAddClick: () => void;
}

export function TableAllocationControlBar({ onAddClick }: TableAllocationControlBarProps) {
  return (
    <div className="flex h-8 items-center justify-between gap-4">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <button
          type="button"
          className="shrink-0 rounded-md bg-[#5550ff] px-3 py-1.5 text-[14px] font-medium text-white"
        >
          Complete
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onAddClick}
            className="flex items-center gap-1 rounded-md border border-[#e3e9ef] bg-[#f5f8fc] py-1.5 pl-2.5 pr-3 text-[14px] font-medium text-[#5550ff]"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M8 3V13M3 8H13" stroke="#5550FF" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Add
          </button>
          <button
            type="button"
            disabled
            className="flex items-center gap-1 rounded-md bg-[#f5f8fc] py-1.5 pl-2.5 pr-3 text-[14px] font-medium text-[#dae0e6]"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M3 8H13" stroke="#DAE0E6" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Delete
          </button>
        </div>
      </div>

      <div className="flex shrink-0 items-center">
        <div className="flex items-center overflow-hidden rounded-lg border border-[#e3e9ef]">
          <div className="border-r border-[#e3e9ef] bg-white px-3 py-1.5">
            <span className="whitespace-nowrap text-[14px] font-medium text-[#24232e]">Cut Date</span>
          </div>
          <div className="flex items-center gap-2 border-r border-[#e3e9ef] bg-white px-3 py-1.5">
            <span className="whitespace-nowrap text-[14px] font-medium text-[#24232e]">
              2025.09.01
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
