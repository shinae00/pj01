import { Outlet } from "react-router-dom";
import { DailyOutputPageChrome } from "../components/dailyOutput/DailyOutputPageChrome";
import { MonolisSidebar } from "../components/MonolisSidebar";

export function DailyOutputLayout() {
  return (
    <div className="flex min-h-screen bg-white font-['Pretendard',system-ui,sans-serif]">
      <MonolisSidebar />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <DailyOutputPageChrome />
        <Outlet />
      </div>
    </div>
  );
}
