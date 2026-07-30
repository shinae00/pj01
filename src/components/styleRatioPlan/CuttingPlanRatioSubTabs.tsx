import { NavLink } from "react-router-dom";

const subTabs = [
  { label: "Style Ratio Plan", to: "/cutting-plan/ratio" },
  { label: "Table Allocation", to: "/cutting-plan/ratio/allocation" },
] as const;

export function CuttingPlanRatioSubTabs() {
  return (
    <div className="flex h-[56px] shrink-0 items-center border-b border-[#e3e9ef] bg-white px-5 py-2.5">
      <div className="flex items-start gap-5">
        {subTabs.map(({ label, to }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/cutting-plan/ratio"}
            className={({ isActive }) =>
              `text-[22px] font-bold leading-[1.4] ${
                isActive ? "text-[#24232e]" : "text-[#cdcdcd]"
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
