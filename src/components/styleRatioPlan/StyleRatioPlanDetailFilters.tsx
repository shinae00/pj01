import { ChevronIcon } from "../ChevronIcon";

export function StyleRatioPlanDetailFilters({
  poFilter,
  gmtColorFilter,
}: {
  poFilter: string;
  gmtColorFilter: string;
}) {
  return (
    <div className="flex gap-3">
      <button
        type="button"
        className="flex h-9 w-[240px] max-w-[240px] items-center gap-2 rounded-lg border border-[#dae0e6] bg-white py-2 pl-3 pr-2.5"
      >
        <span className="min-w-[52px] flex-1 truncate text-left text-[14px] font-medium text-[#24232e]">
          {poFilter}
        </span>
        <ChevronIcon size={12} direction="down" />
      </button>
      <button
        type="button"
        className="flex h-9 w-[211px] max-w-[240px] items-center gap-2 rounded-lg border border-[#dae0e6] bg-white py-2 pl-3 pr-2.5"
      >
        <span className="min-w-[52px] flex-1 truncate text-left text-[14px] font-medium text-[#24232e]">
          {gmtColorFilter}
        </span>
        <ChevronIcon size={12} direction="down" />
      </button>
    </div>
  );
}
