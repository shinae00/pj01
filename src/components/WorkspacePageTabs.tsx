import { Link, useLocation } from "react-router-dom";
import { figmaAssets } from "../assets/figmaAssets";

export interface WorkspacePageTab {
  label: string;
  to: string;
  isActive: (pathname: string) => boolean;
}

/** Browser-style page tabs — labels match implemented screens. */
export const workspacePageTabs: WorkspacePageTab[] = [
  {
    label: "Material - IN",
    to: "/container-in",
    isActive: (pathname) =>
      pathname.startsWith("/container-in") ||
      pathname.startsWith("/list-view") ||
      pathname.startsWith("/shipment/"),
  },
  {
    label: "Material - OUT",
    to: "/material-out",
    isActive: (pathname) => pathname.startsWith("/material-out"),
  },
  {
    label: "Cutting Plan(Weekly)",
    to: "/cutting-plan/weekly",
    isActive: (pathname) => pathname.startsWith("/cutting-plan/weekly"),
  },
  {
    label: "Cutting Plan(Ratio)",
    to: "/cutting-plan/ratio",
    isActive: (pathname) => pathname.startsWith("/cutting-plan/ratio"),
  },
  {
    label: "Daily Output",
    to: "/cutting-plan/daily-output/item",
    isActive: (pathname) => pathname.startsWith("/cutting-plan/daily-output"),
  },
];

export function WorkspacePageTabs({ className = "px-5 pt-1" }: { className?: string }) {
  const { pathname } = useLocation();

  return (
    <div
      className={`flex h-8 items-end gap-1 overflow-x-auto overflow-y-hidden border-b border-[#e3e9ef] bg-white ${className}`}
    >
      {workspacePageTabs.map((tab) => {
        const isActive = tab.isActive(pathname);
        return (
          <Link
            key={tab.label}
            to={tab.to}
            className={`flex min-w-[96px] max-w-[200px] items-center gap-2 border border-b-0 px-3 py-1.5 ${
              isActive
                ? "relative z-[1] mb-[-1px] h-7 border-[#e3e9ef] bg-white"
                : "h-[27px] border-[#ebf1f7]"
            } rounded-t`}
          >
            {isActive && (
              <img alt="" className="size-1.5 shrink-0" src={figmaAssets.iconTabDot} />
            )}
            <span
              className={`truncate text-[12px] ${
                isActive ? "font-semibold text-[#24232e]" : "font-normal text-[#838c94]"
              }`}
            >
              {tab.label}
            </span>
            <img alt="" className="size-3 shrink-0" src={figmaAssets.iconCloseTab} />
          </Link>
        );
      })}
    </div>
  );
}
