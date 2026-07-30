import { Outlet } from "react-router-dom";
import { MonolisSidebar } from "../components/MonolisSidebar";
import { OutsourcingCutPageChrome } from "../components/outsourcing/OutsourcingCutPageChrome";

export function OutsourcingCutLayout() {
  return (
    <div className="flex min-h-screen bg-white font-['Pretendard',system-ui,sans-serif]">
      <MonolisSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <OutsourcingCutPageChrome />
        <Outlet />
      </div>
    </div>
  );
}
