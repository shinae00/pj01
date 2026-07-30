import { Outlet } from "react-router-dom";
import { MonolisSidebar } from "../components/MonolisSidebar";
import { OutsourcingPageChrome } from "../components/outsourcing/OutsourcingPageChrome";

export function OutsourcingLayout() {
  return (
    <div className="flex min-h-screen bg-white font-['Pretendard',system-ui,sans-serif]">
      <MonolisSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <OutsourcingPageChrome />
        <Outlet />
      </div>
    </div>
  );
}
