import { WorkspacePageTabs } from "../WorkspacePageTabs";
import { DailyOutputSubTabs } from "./DailyOutputSubTabs";

export function DailyOutputPageChrome() {
  return (
    <header className="shrink-0 border-b border-[#e3e9ef] bg-white">
      <WorkspacePageTabs />
      <DailyOutputSubTabs />
    </header>
  );
}
