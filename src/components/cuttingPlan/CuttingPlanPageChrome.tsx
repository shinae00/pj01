import { WorkspacePageTabs } from "../WorkspacePageTabs";

export function CuttingPlanPageChrome() {
  return (
    <header className="shrink-0 border-b border-[#e3e9ef] bg-white">
      <WorkspacePageTabs />

      <div className="flex h-14 items-center px-5 py-2.5">
        <h1 className="text-[22px] font-bold leading-[1.4] text-[#24232e]">
          Spreading/Cutting Plan (Weekly)
        </h1>
      </div>
    </header>
  );
}
