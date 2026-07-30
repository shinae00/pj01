import { WorkspacePageTabs } from "../WorkspacePageTabs";
import { CuttingPlanRatioSubTabs } from "./CuttingPlanRatioSubTabs";

export function StyleRatioPlanPageChrome() {
  return (
    <header className="shrink-0 border-b border-[#e3e9ef] bg-white">
      <WorkspacePageTabs />
      <CuttingPlanRatioSubTabs />
    </header>
  );
}
