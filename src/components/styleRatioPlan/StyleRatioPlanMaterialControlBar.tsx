export function StyleRatioPlanMaterialControlBar() {
  return (
    <div className="flex h-8 items-center">
      <div className="flex items-center gap-2">
        <div className="relative flex items-center rounded-full bg-[#eeedff] py-[5px] pl-[9.5px] pr-[27.5px]">
          <span className="text-[10px] font-medium text-[#5550ff]">Edit</span>
          <span className="absolute right-[-6px] top-1/2 size-7 -translate-y-1/2 rounded-full border border-[#e3e9ef] bg-white shadow-sm" />
        </div>
        <div className="mx-1 h-5 w-px bg-[#e3e9ef]" />
        <button
          type="button"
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
  );
}
