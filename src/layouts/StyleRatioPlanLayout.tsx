import { Outlet, useMatch } from "react-router-dom";
import { StyleRatioPlanPageChrome } from "../components/styleRatioPlan/StyleRatioPlanPageChrome";
import { MonolisSidebar } from "../components/MonolisSidebar";

export function StyleRatioPlanLayout() {
  const isDetail = Boolean(useMatch("/cutting-plan/ratio/:id"));

  return (
    <div className="flex min-h-screen bg-white font-['Pretendard',system-ui,sans-serif]">
      <MonolisSidebar />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {!isDetail && <StyleRatioPlanPageChrome />}
        <Outlet />
      </div>
    </div>
  );
}
