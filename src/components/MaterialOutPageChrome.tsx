import { useState } from "react";
import { WorkspacePageTabs } from "./WorkspacePageTabs";

const fabricTabs = ["Fabric", "Trim"] as const;

export function MaterialOutPageChrome() {
  const [fabricTab, setFabricTab] = useState<(typeof fabricTabs)[number]>("Fabric");

  return (
    <header className="shrink-0 border-b border-[#e3e9ef] bg-white">
      <WorkspacePageTabs />

      <div className="flex h-14 items-center px-5 py-2.5">
        <div className="flex items-start gap-5">
          {fabricTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFabricTab(tab)}
              className={`text-[22px] font-bold leading-[1.4] ${
                tab === fabricTab ? "text-[#24232e]" : "text-[#c2cad1]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
