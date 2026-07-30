import { useState } from "react";

const tabs = ["Fabric", "Trim"] as const;

export function FabricTrimTabs() {
  const [active, setActive] = useState<(typeof tabs)[number]>("Fabric");

  return (
    <div className="border-b border-[#e3e9ef] px-6">
      <div className="flex gap-5">
        {tabs.map((tab) => {
          const isActive = tab === active;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActive(tab)}
              className="flex flex-col gap-3 pt-1"
            >
              <span
                className={`text-[16px] ${
                  isActive ? "font-bold text-[#24232e]" : "font-normal text-[#c2cad1]"
                }`}
              >
                {tab}
              </span>
              {isActive && <span className="h-0.5 w-full bg-[#24232e]" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
