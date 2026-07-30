import { Link, useLocation } from "react-router-dom";
import { WorkspacePageTabs } from "./WorkspacePageTabs";

export function PageChrome() {
  const location = useLocation();
  const isListView = location.pathname === "/list-view";

  return (
    <header className="shrink-0 border-b border-[#e3e9ef] bg-white">
      <WorkspacePageTabs className="px-0" />

      <div className="flex h-14 items-center border-b border-[#e3e9ef] px-5 py-2.5">
        <div className="flex items-start gap-5">
          <Link
            to="/container-in"
            className={`text-[22px] font-bold leading-[1.4] ${
              isListView ? "text-[#c2cad1]" : "text-[#24232e]"
            }`}
          >
            Container IN
          </Link>
          <Link
            to="/list-view"
            className={`text-[22px] font-bold leading-[1.4] ${
              isListView ? "text-[#24232e]" : "text-[#c2cad1]"
            }`}
          >
            List View
          </Link>
        </div>
      </div>
    </header>
  );
}
