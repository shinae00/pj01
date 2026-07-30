import { useState } from "react";
import { ChevronIcon } from "../ChevronIcon";
import { figmaAssets } from "../../assets/figmaAssets";
import {
  cuttingPlanFactories,
  cuttingPlanMonths,
  cuttingPlanSites,
  cuttingPlanWeeks,
  getCuttingPlanWeekDateLabel,
} from "../../data/cuttingPlanWeekly";

function SelectField({
  value,
  width,
}: {
  value: string;
  width: string;
}) {
  return (
    <button
      type="button"
      className={`flex h-9 max-h-9 items-center gap-2 rounded-lg border border-[#dae0e6] bg-white py-2 pl-3 pr-2.5 ${width}`}
    >
      <span className="min-w-[52px] flex-1 truncate text-left text-[14px] font-medium text-[#24232e]">
        {value}
      </span>
      <ChevronIcon size={12} direction="down" />
    </button>
  );
}

export function CuttingPlanFilterBar() {
  const [factory] = useState(cuttingPlanFactories[0]);
  const [site] = useState(cuttingPlanSites[0]);
  const [month] = useState(cuttingPlanMonths[0]);
  const [week] = useState(cuttingPlanWeeks[0]);

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <SelectField value={`Factory ${factory}`} width="w-[200px]" />
        <SelectField value={site} width="w-[120px]" />
        <SelectField value={month} width="w-[100px]" />
        <div className="flex items-center gap-2">
          <SelectField value={week} width="w-[120px]" />
          <span className="whitespace-nowrap text-[14px] font-medium text-[#838c94]">
            {getCuttingPlanWeekDateLabel(month, week)}
          </span>
        </div>
      </div>

      <button
        type="button"
        className="inline-flex h-8 items-center justify-center gap-1 overflow-hidden rounded-md bg-[#5550ff] py-1.5 pl-2.5 pr-3 text-[14px] font-medium leading-[1.4] text-white"
      >
        <img alt="" className="size-4 shrink-0" src={figmaAssets.iconRefreshWhite} />
        Refresh Data
      </button>
    </div>
  );
}
