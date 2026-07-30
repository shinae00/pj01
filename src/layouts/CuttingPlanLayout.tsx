import { Outlet } from "react-router-dom";
import { CuttingPlanPageChrome } from "../components/cuttingPlan/CuttingPlanPageChrome";
import { MonolisSidebar } from "../components/MonolisSidebar";

export function CuttingPlanLayout() {
  return (
    <div className="flex min-h-screen bg-white font-['Pretendard',system-ui,sans-serif]">
      <MonolisSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <CuttingPlanPageChrome />
        <Outlet />
      </div>
    </div>
  );
}
